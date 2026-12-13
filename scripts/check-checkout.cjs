// Отдельный свежий отчёт; старые browser-checks/Lighthouse не перезаписываются.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');

(async () => {
  const base = process.env.BASE_URL || 'http://127.0.0.1:8765';
  const output = process.env.CHECKOUT_REPORT_DIR || 'reports/checkout';
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
    headless: true, args: ['--no-sandbox']
  });
  const report = {
    startedAt: new Date().toISOString(), browser: browser.version(), base,
    sourceSha256: Object.fromEntries(['src/main.jsx', 'src/data.js', 'css/style.css', 'css/responsive.css'].map(file =>
      [file, crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')])),
    checks: [], errors: [], passed: false
  };
  let page;
  const watchRequests = context => context.on('request', request => {
    if (request.method() !== 'GET') report.errors.push(`${request.method()} ${request.url()}`);
  });
  const check = async (name, fn) => {
    await fn();
    report.checks.push({ name, passed: true });
    console.log(`PASS ${name}`);
  };
  const openCart = async () => {
    await page.locator('.cart-open').click();
    await page.locator('.cart-dialog').waitFor({ state: 'visible' });
  };
  const stored = () => page.evaluate(() => JSON.parse(localStorage.getItem('shopproject-cart-v1')));
  const fillValid = async () => {
    await page.locator('#order-name').fill('Студент');
    await page.locator('#order-email').fill('student@example.com');
    await page.locator('#order-phone').fill('+7 (900) 000-00-00');
    const topic = page.locator('#order-topic');
    if (await topic.count()) await topic.selectOption('product');
    await page.locator('[name="agreement"]').check();
  };
  const submit = () => page.locator('#order-form button[type="submit"]').click();
  const onlyDialog = async (selector) => {
    assert.equal(await page.locator('dialog[open]').count(), 1);
    assert.equal(await page.locator(`${selector}[open]`).count(), 1);
  };
  const focusCart = () => page.waitForFunction(() => document.activeElement === document.querySelector('.cart-open'));
  const checkout = async () => {
    await page.getByRole('button', { name: 'Оформить заказ', exact: true }).click();
    await onlyDialog('#order-dialog');
    assert.equal(await page.locator('#order-name').evaluate(e => e === document.activeElement), true);
  };
  const fits = async () => {
    const box = await page.locator('#order-dialog').boundingBox();
    const dimensions = await page.evaluate(() => ({
      width: innerWidth, height: innerHeight, doc: document.documentElement.scrollWidth,
      overflow: document.getElementById('order-dialog').scrollWidth > document.getElementById('order-dialog').clientWidth
    }));
    assert(box.x >= 0 && box.y >= 0 && box.x + box.width <= dimensions.width + 1);
    assert(box.y + box.height <= dimensions.height + 1);
    assert(!dimensions.overflow);
    assert(dimensions.doc <= dimensions.width);
  };
  try {
    for (const width of [360, 430, 768, 1024, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 }, isMobile: width < 640, hasTouch: width < 640
      });
      watchRequests(context);
      page = await context.newPage();
      page.on('pageerror', e => report.errors.push(e.message));
      page.on('console', message => { if (message.type() === 'error') report.errors.push(message.text()); });
      page.on('response', response => { if (response.status() >= 400) report.errors.push(`${response.status()} ${response.url()}`); });
      await page.addInitScript(() => {
        window.maxOpenDialogs = 0;
        new MutationObserver(() => {
          window.maxOpenDialogs = Math.max(window.maxOpenDialogs, document.querySelectorAll('dialog[open]').length);
        }).observe(document, { subtree: true, attributes: true, attributeFilter: ['open'] });
      });
      await page.goto(`${base}/catalog.html`);
      await check(`${width}: пустая корзина`, async () => {
        await openCart();
        assert(await page.getByRole('button', { name: 'Оформить заказ', exact: true }).isDisabled());
        assert.match(await page.locator('.cart__list').innerText(), /Корзина пуста/);
        await page.keyboard.press('Escape');
        await focusCart();
      });
      await check(`${width}: несколько товаров, скидка, количество и перезагрузка`, async () => {
        assert(await page.locator('[data-cart-add="headphones"]').isDisabled());
        for (const id of ['lamp', 'organizer', 'organizer']) await page.locator(`[data-cart-add="${id}"]`).click();
        await openCart();
        assert.equal((await page.locator('.cart__total').innerText()).replace(/\s/g, '').replace(/,00/g, ''), 'Итого:4470₽');
        await page.locator('[data-cart-control="lamp-plus"]').click();
        assert.equal((await page.locator('.cart__total').innerText()).replace(/\s/g, '').replace(/,00/g, ''), 'Итого:6960₽');
        await page.locator('[data-cart-control="lamp-minus"]').click();
        await page.keyboard.press('Escape');
        await page.reload();
        assert.deepEqual(await stored(), { lamp: 1, organizer: 2 });
        await openCart();
        await checkout();
        const summary = (await page.locator('#order-summary').innerText()).replace(/\s/g, '').replace(/,00/g, '');
        assert(summary.includes('Лампа«Фокус»—1шт.×2490₽=2490₽'));
        assert(summary.includes('Органайзер«Порядок»—2шт.×990₽=1980₽'));
        assert(summary.includes('Итого:4470₽'));
        assert((await page.locator('#selected-product').inputValue()).includes('Итого:'));
        await fits();
        await page.screenshot({ path: path.join(output, `checkout-${width}.png`) });
      });
      await check(`${width}: Tab остаётся в форме; закрытие и Escape сохраняют корзину`, async () => {
        for (let n = 0; n < 16; n++) {
          await page.keyboard.press('Tab');
          assert(await page.evaluate(() => document.getElementById('order-dialog').contains(document.activeElement)));
        }
        await page.locator('#order-name').focus();
        await page.keyboard.press('Shift+Tab');
        assert.equal(await page.locator('#order-form button[type="submit"]').evaluate(e => e === document.activeElement), true);
        await page.getByRole('button', { name: 'Закрыть', exact: true }).click();
        await focusCart();
        assert.deepEqual(await stored(), { lamp: 1, organizer: 2 });
        await openCart();
        await checkout();
        await page.keyboard.press('Escape');
        await focusCart();
        await page.reload();
        assert.deepEqual(await stored(), { lamp: 1, organizer: 2 });
        await openCart();
        await checkout();
      });
      await check(`${width}: невалидная заявка сохраняет корзину`, async () => {
        await submit();
        await onlyDialog('#order-dialog');
        assert.equal(await page.locator('#order-name').getAttribute('aria-invalid'), 'true');
        assert.deepEqual(await stored(), { lamp: 1, organizer: 2 });
        await fillValid();
        await page.locator('#order-email').fill('ошибка');
        await submit();
        assert.equal(await page.locator('#order-email').getAttribute('aria-invalid'), 'true');
        await page.locator('#order-email').fill('student@example.com');
        await page.locator('[name="agreement"]').uncheck();
        await submit();
        await onlyDialog('#order-dialog');
        assert.deepEqual(await stored(), { lamp: 1, organizer: 2 });
      });
      await check(`${width}: валидная заявка очищает корзину и хранилище`, async () => {
        await fillValid();
        await submit();
        await page.locator('#order-dialog').waitFor({ state: 'hidden' });
        await focusCart();
        assert.deepEqual(await stored(), {});
        assert.match(await page.locator('#success-message').innerText(), /Учебный заказ оформлен.*Данные не отправлялись/);
        assert(await page.locator('#success-message').isVisible());
        await page.reload();
        assert.deepEqual(await stored(), {});
        await openCart();
        assert(await page.getByRole('button', { name: 'Оформить заказ', exact: true }).isDisabled());
        await page.getByRole('button', { name: 'Закрыть корзину', exact: true }).click();
      });
      await check(`${width}: отдельный заказ товара независим от корзины`, async () => {
        await page.goto(`${base}/product-mug.html`);
        await page.locator('[data-cart-add="mug"]').click();
        await openCart();
        await checkout();
        await page.keyboard.press('Escape');
        await focusCart();
        await page.getByRole('button', { name: 'Заказать', exact: true }).click();
        await onlyDialog('#order-dialog');
        assert(await page.locator('#order-summary').isHidden());
        assert.equal(await page.locator('#selected-product').inputValue(), 'Термокружка «Ритм»');
        await fillValid();
        await submit();
        await page.locator('#order-dialog').waitFor({ state: 'hidden' });
        await page.waitForFunction(() => document.activeElement?.textContent === 'Заказать');
        assert.deepEqual(await stored(), { mug: 1 });
        await openCart();
        await checkout();
        assert.match(await page.locator('#order-summary').innerText(), /Термокружка/);
        assert(!await page.locator('#order-summary').innerText().then(s => s.includes('Органайзер')));
        await page.keyboard.press('Escape');
      });
      assert.equal(await page.evaluate(() => window.maxOpenDialogs), 1);
      await context.close();
    }
    const context = await browser.newContext();
    watchRequests(context);
    page = await context.newPage();
    page.on('pageerror', e => report.errors.push(e.message));
    page.on('response', r => { if (r.status() >= 400) report.errors.push(`${r.status()} ${r.url()}`); });
    await check('Все 9 страниц: корзина открывает заявку, отмена сохраняет товары', async () => {
      for (const file of fs.readdirSync('.').filter(file => file.endsWith('.html'))) {
        await page.goto(`${base}/${file}`);
        await page.evaluate(() => localStorage.setItem('shopproject-cart-v1', JSON.stringify({ organizer: 2 })));
        await page.reload();
        await openCart();
        await checkout();
        await fits();
        await page.keyboard.press('Escape');
        await focusCart();
        assert.deepEqual(await stored(), { organizer: 2 });
      }
    });
    await check('Главная: общая React-форма, телефон, переключение на отдельный товар', async () => {
      await page.goto(`${base}/index.html`);
      await openCart();
      await checkout();
      assert.equal(await page.locator('#order-topic').inputValue(), 'product');
      await fillValid();
      await page.locator('#order-phone').fill('123');
      await submit();
      assert.equal(await page.locator('#order-phone').getAttribute('aria-invalid'), 'true');
      assert.deepEqual(await stored(), { organizer: 2 });
      await page.keyboard.press('Escape');
      await focusCart();
      const single = page.getByRole('button', { name: 'Заказать', exact: true }).first();
      await single.click();
      assert(await page.locator('#order-summary').isHidden());
      assert.equal(await page.locator('#order-name').inputValue(), '');
      assert.equal(await page.locator('[aria-invalid]').count(), 0);
      assert.match(await page.locator('#selected-product').inputValue(), /Лампа|Подставка|Термокружка/);
      await fillValid();
      await submit();
      await page.locator('#order-dialog').waitFor({ state: 'hidden' });
      assert.deepEqual(await stored(), { organizer: 2 });
      await openCart();
      await checkout();
      await fillValid();
      await submit();
      await page.locator('#order-dialog').waitFor({ state: 'hidden' });
      assert.deepEqual(await stored(), {});
    });
    await check('Перезагрузка открытой заявки не оформляет заказ', async () => {
      await page.goto(`${base}/catalog.html`);
      await page.locator('[data-cart-add="lamp"]').click();
      await openCart();
      await checkout();
      await fillValid();
      await page.reload();
      assert.equal(await page.locator('dialog[open]').count(), 0);
      assert.deepEqual(await stored(), { lamp: 1 });
      await openCart();
      await checkout();
      assert.equal(await page.locator('#order-name').inputValue(), '');
      await page.keyboard.press('Escape');
    });
    await check('Большой заказ: 5 разных товаров, 99 штук, итог и мобильная прокрутка', async () => {
      await page.evaluate(() => localStorage.setItem('shopproject-cart-v1', JSON.stringify({ lamp: 99, stand: 99, organizer: 99, mug: 99, backpack: 99 })));
      await page.reload();
      await page.setViewportSize({ width: 360, height: 640 });
      await openCart();
      await checkout();
      await fits();
      assert.equal(await page.locator('#order-summary li').count(), 5);
      assert.equal((await page.locator('#order-summary .cart__total').innerText()).replace(/\s/g, '').replace(/,00/g, ''), 'Итого:1004850₽');
      await page.getByRole('button', { name: 'Закрыть', exact: true }).click();
      await focusCart();
      assert.equal((await stored()).organizer, 99);
    });
    await context.close();
    const limited = await browser.newContext();
    await limited.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Denied', 'SecurityError'); } });
    });
    watchRequests(limited);
    page = await limited.newPage();
    await check('Запрещённое хранилище: оформление и очистка в памяти', async () => {
      await page.goto(`${base}/catalog.html`);
      await page.locator('[data-cart-add="organizer"]').click();
      await openCart();
      await checkout();
      await page.keyboard.press('Escape');
      await focusCart();
      assert.equal(await page.locator('.cart-open').innerText(), 'Корзина (1)');
      await openCart();
      await checkout();
      await fillValid();
      await submit();
      await page.locator('#order-dialog').waitFor({ state: 'hidden' });
      assert.equal(await page.locator('.cart-open').innerText(), 'Корзина (0)');
    });
    await limited.close();
    assert.deepEqual(report.errors, []);
    report.passed = true;
  } catch (error) {
    report.failure = error.stack;
    if (page && !page.isClosed()) await page.screenshot({ path: path.join(output, 'failure.png') }).catch(() => {});
    process.exitCode = 1;
    console.error(error);
  } finally {
    report.finishedAt = new Date().toISOString();
    fs.writeFileSync(path.join(output, 'checks.json'), JSON.stringify(report, null, 2));
    await browser.close();
  }
})();
