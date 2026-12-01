// Run with a local HTTP server. Install Playwright separately; see README.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args:['--no-sandbox']});
  const base = process.env.BASE_URL || 'http://127.0.0.1:8765';
  const report = { date: new Date().toISOString(), browser: browser.version(), base, layouts: [], functional: [], console: [], errors: [] };
  const pages = fs.readdirSync('.').filter(file=>file.endsWith('.html'));
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on('pageerror', e => report.errors.push(e.message));
  page.on('console', m => { if(m.type()==='error') report.errors.push(m.text()); else if(report.console.length<30) report.console.push({type:m.type(),text:m.text()}); });
  page.on('response', r => {if(r.status()>=400) report.errors.push(`${r.status()} ${r.url()}`);});
  try {
    for (const width of [360,430,768,1024,1440]) {
      await page.setViewportSize({width,height:900});
      for(const file of pages) {
        await page.goto(`${base}/${file}`);
        await page.evaluate(async () => {
          document.querySelectorAll('img').forEach(img=>img.loading='eager');
          await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));
        });
        const layout = await page.evaluate(() => ({
          viewport: innerWidth, document: document.documentElement.scrollWidth,
          brokenImages: [...document.images].filter(img=>!img.naturalWidth || !img.alt).map(img=>img.src),
          images: [...document.images].map(img=>({src:img.currentSrc,width:Math.round(img.getBoundingClientRect().width)})),
          table: [...document.querySelectorAll('.table-wrapper')].map(e=>({width:e.clientWidth,scrollWidth:e.scrollWidth})),
          responsiveCSS: !!document.querySelector('link[href="css/responsive.css"]')
        }));
        report.layouts.push({file,width,...layout});
        assert(layout.document<=width, `${file} overflows at ${width}: ${layout.document}`);
        assert.equal(layout.brokenImages.length,0);
        assert(layout.responsiveCSS);
        if(file==='catalog.html') await page.screenshot({path:`reports/screenshots/catalog-${width}.png`,fullPage:true});
        if(file==='product-lamp.html') {
          await page.getByRole('button',{name:'Заказать',exact:true}).click();
          const box = await page.locator('#order-dialog').boundingBox();
          assert(box.x>=0 && box.x+box.width<=width);
          const over = await page.locator('#order-dialog').evaluate(e=>e.scrollWidth>e.clientWidth);
          assert(!over, `form overflow ${width}`);
          await page.screenshot({path:`reports/screenshots/form-${width}.png`});
          await page.keyboard.press('Escape');
          assert(!await page.locator('#order-dialog').isVisible());
        }
      }
    }
    const test=async(name,fn)=>{await fn();report.functional.push({name,passed:true});};
    await page.goto(`${base}/catalog.html`);
    const cards=page.locator('#catalog-results .product-card');
    await test('Поиск: регистр, пробелы, пустой результат и сброс',async()=>{
      await page.locator('#catalog-search').fill('  ЛАМПА  '); assert.equal(await cards.count(),1);
      await page.locator('#catalog-search').fill('несуществующий'); assert.equal(await cards.count(),0);
      await page.getByRole('button',{name:'Сбросить',exact:true}).click();assert.equal(await cards.count(),6);
    });
    await test('Категории и совместная работа поиска, фильтра, сортировки',async()=>{
      await page.locator('#catalog-category').selectOption('travel');assert.equal(await cards.count(),2);
      await page.locator('#catalog-search').fill('ритм');assert.equal(await cards.count(),1);
      await page.locator('#catalog-sort').selectOption('desc');assert.equal(await cards.first().getAttribute('data-product-id'),'mug');
      await page.getByRole('button',{name:'Сбросить',exact:true}).click();
    });
    await test('Сортировка цен по всему каталогу с учётом скидки',async()=>{
      await page.locator('#catalog-sort').selectOption('asc');assert.equal(await cards.first().getAttribute('data-product-id'),'organizer');
      assert.equal(await cards.last().getAttribute('data-product-id'),'headphones');
      await page.locator('#catalog-sort').selectOption('desc');assert.equal(await cards.first().getAttribute('data-product-id'),'headphones');
    });
    await test('Корзина: скидка, сумма, количество, удаление, переходы и перезагрузка',async()=>{
      assert(await page.locator('[data-cart-add="headphones"]').isDisabled());
      await page.locator('[data-cart-add="lamp"]').click();await page.locator('[data-cart-add="organizer"]').click();
      await page.getByRole('button',{name:'Корзина (2)',exact:true}).click();
      const total=()=>page.locator('.cart__total').innerText();
      assert.match((await total()).replace(/\s/g,''),/3480/);
      await page.locator('[data-cart-control="lamp-plus"]').click();assert.match((await total()).replace(/\s/g,''),/5970/);
      await page.locator('[data-cart-control="lamp-minus"]').click();
      await page.locator('[data-cart-control="organizer-remove"]').click();assert.match((await total()).replace(/\s/g,''),/2490/);
      await page.keyboard.press('Escape');await page.goto(`${base}/product-mug.html`);await page.reload();
      assert(await page.getByRole('button',{name:'Корзина (1)',exact:true}).isVisible());
      await page.locator('[data-cart-add="mug"]').click();await page.getByRole('button',{name:'Корзина (2)',exact:true}).click();
      await page.getByRole('button',{name:'Очистить корзину',exact:true}).click();assert.match((await total()).replace(/\s/g,''),/Итого:0/);
      await page.keyboard.press('Escape');
    });
    await test('Существующая форма: отклонение пустых полей и успешная заявка',async()=>{
      await page.getByRole('button',{name:'Заказать',exact:true}).click();
      await page.getByRole('button',{name:'Отправить заявку',exact:true}).click();assert(await page.locator('#order-name').getAttribute('aria-invalid')==='true');
      await page.locator('#order-name').fill('Джабраил');await page.locator('#order-email').fill('student@example.com');await page.locator('#order-phone').fill('+7 (900) 000-00-00');
      await page.locator('[name="agreement"]').check();await page.getByRole('button',{name:'Отправить заявку',exact:true}).click();
      assert(await page.locator('#success-message').isVisible());
      await page.goto(`${base}/index.html`);
      await page.locator('[data-product]').first().click();
      await page.locator('#order-name').fill('Джабраил');await page.locator('#order-email').fill('student@example.com');await page.locator('#order-phone').fill('+7 (900) 000-00-00');
      await page.locator('#order-date').fill('2026-12-10'); await page.locator('#order-topic').selectOption({index:1});
      await page.locator('[name="agreement"]').check();await page.getByRole('button',{name:'Отправить заявку',exact:true}).click();assert(await page.locator('#success-message').isVisible());
    });
    await test('ПР15: функции цены, скидки, статуса и описания',async()=>{
      const values=await page.evaluate(()=>[calculateDiscount(1290,300/1290*100),calculateFinalPrice(1290,300/1290*100),getProductStatus(products[5]),createProductSummary(products[0])]);
      assert.equal(values[0],300);assert.equal(values[1],990);assert.equal(values[2],'Нет в наличии');assert.match(values[3],/Фокус/);
    });
    await test('Фильтры и корзина на всех пяти ширинах, клавиатура и повреждённое хранилище',async()=>{
      for (const width of [360,430,768,1024,1440]) {
        await page.setViewportSize({width,height:900});await page.goto(`${base}/catalog.html`);
        await page.locator('#catalog-category').selectOption('travel');assert.equal(await cards.count(),2);
        await page.locator('[data-cart-add="mug"]').click();
        await page.locator('.cart-open').focus();await page.keyboard.press('Enter');assert(await page.locator('.cart-dialog').isVisible());
        await page.keyboard.press('Tab');assert(await page.evaluate(()=>document.querySelector('.cart-dialog').contains(document.activeElement)));
        await page.getByRole('button',{name:'Очистить корзину',exact:true}).click();await page.keyboard.press('Escape');
      }
      await page.evaluate(()=>localStorage.setItem('shopproject-cart-v1','{invalid'));await page.reload();assert.match(await page.locator('.cart-open').innerText(),/0/);
      await page.evaluate(()=>localStorage.setItem('shopproject-cart-v1',JSON.stringify({headphones:5,lamp:-2,mug:10000,stand:'4'})));await page.reload();assert.match(await page.locator('.cart-open').innerText(),/99/);
    });
    assert.equal(report.errors.length,0,JSON.stringify(report.errors));
    report.passed=true;
  } catch(e) {report.passed=false;report.failure=e.stack;process.exitCode=1;}
  fs.writeFileSync('reports/browser-checks.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({passed:report.passed,layouts:report.layouts.length,functional:report.functional,errors:report.errors,failure:report.failure},null,2));
  await browser.close();
})();
