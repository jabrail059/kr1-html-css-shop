const orderButtons = document.querySelectorAll('[data-product]');
let orderDialog = document.getElementById('order-dialog');

// На остальных страницах общий шаблон нужен и для оформления корзины.
if (!orderDialog) {
  orderDialog = document.createElement('dialog');
  orderDialog.className = 'order-dialog';
  orderDialog.id = 'order-dialog';
  orderDialog.setAttribute('aria-labelledby', 'order-dialog-title');
  orderDialog.innerHTML = `
    <h2 class="order-dialog__title" id="order-dialog-title">Оформление заявки</h2>
    <p class="order-dialog__product">Товар: <strong id="order-dialog-product"></strong></p>
    <form class="order-form" id="order-form" action="#" method="post" novalidate>
      <input id="selected-product" name="selected-product" type="hidden">
      <div class="order-form__field">
        <label class="order-form__label" for="order-name">Имя</label>
        <input class="order-form__input" id="order-name" name="name" type="text" minlength="2" autocomplete="given-name" required>
      </div>
      <div class="order-form__field">
        <label class="order-form__label" for="order-email">E-mail</label>
        <input class="order-form__input" id="order-email" name="email" type="email" autocomplete="email" required>
      </div>
      <div class="order-form__field">
        <label class="order-form__label" for="order-phone">Телефон</label>
        <input class="order-form__input" id="order-phone" name="phone" type="tel" autocomplete="tel" required>
      </div>
      <div class="order-form__field">
        <label class="order-form__label" for="order-comment">Комментарий</label>
        <textarea class="order-form__textarea" id="order-comment" name="comment" rows="3"></textarea>
      </div>
      <div class="order-form__field">
        <label class="order-form__label">
          <input class="order-form__checkbox" name="agreement" type="checkbox" required>
          Я согласен на обработку данных
        </label>
      </div>
      <div class="order-form__actions">
        <button class="button button--secondary" type="button" id="close-order-dialog">Закрыть</button>
        <button class="button button--primary" type="submit">Отправить заявку</button>
      </div>
    </form>`;
  document.body.append(orderDialog);

  const successMessage = document.createElement('p');
  successMessage.className = 'success-message';
  successMessage.id = 'success-message';
  successMessage.setAttribute('role', 'status');
  successMessage.textContent = 'Заявка заполнена.';
  successMessage.hidden = true;
  (document.querySelector('.product-detail') || document.querySelector('main')).after(successMessage);
}

if (orderDialog) {
  const orderForm = document.getElementById('order-form');
  const selectedProductInput = document.getElementById('selected-product');
  const selectedProductName = document.getElementById('order-dialog-product');
  const successMessage = document.getElementById('success-message');
  const productLine = selectedProductName.closest('.order-dialog__product');
  const title = document.getElementById('order-dialog-title');
  const summary = document.createElement('section');
  summary.id = 'order-summary';
  summary.setAttribute('aria-labelledby', 'order-summary-title');
  summary.hidden = true;
  orderForm.before(summary);
  let activeOrder = null;

  function resetForm() {
    orderForm.reset();
    orderForm.querySelectorAll('[aria-invalid]').forEach(element => element.removeAttribute('aria-invalid'));
    selectedProductInput.value = '';
  }

  // Корзина передаёт снимок товаров и обработчик только успешного оформления.
  window.shopOrder = {
    open({ productName = '', items = [], onSuccess = null, returnFocus = document.activeElement } = {}) {
      if (document.querySelector('dialog[open]')) return false;
      resetForm();
      const fromCart = items.length > 0;
      activeOrder = { fromCart, onSuccess, returnFocus };
      summary.replaceChildren();
      summary.hidden = !fromCart;
      productLine.hidden = fromCart;
      title.textContent = fromCart ? 'Оформление заказа' : 'Оформление заявки';
      selectedProductName.textContent = productName;
      selectedProductInput.value = productName;
      if (fromCart) {
        const heading = document.createElement('h3');
        heading.id = 'order-summary-title';
        heading.textContent = 'Товары из корзины';
        const list = document.createElement('ul');
        list.className = 'cart__list';
        let totalCents = 0;
        const lines = items.map(({ title, quantity, unitPrice }) => {
          const subtotalCents = Math.round(unitPrice * 100) * quantity;
          totalCents += subtotalCents;
          const line = `${title} — ${quantity} шт. × ${formatPrice(unitPrice)} = ${formatPrice(subtotalCents / 100)}`;
          const row = document.createElement('li');
          row.className = 'cart__item';
          row.textContent = line;
          list.append(row);
          return line;
        });
        const total = document.createElement('p');
        total.className = 'cart__total';
        total.textContent = `Итого: ${formatPrice(totalCents / 100)}`;
        const hint = document.createElement('p');
        hint.className = 'order-dialog__product';
        hint.textContent = 'Цены указаны с учётом скидок. Это учебное оформление без отправки данных на сервер.';
        summary.append(heading, list, total, hint);
        selectedProductInput.value = [...lines, total.textContent].join('\n');
        const topic = orderForm.elements.namedItem('topic');
        if (topic) topic.value = 'product';
      }
      successMessage.hidden = true;
      orderDialog.showModal();
      document.getElementById('order-name').focus({ preventScroll: true });
      orderDialog.scrollTop = 0;
      return true;
    }
  };

  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      window.shopOrder.open({ productName: button.dataset.product, returnFocus: button });
    });
  });

  document.getElementById('close-order-dialog').addEventListener('click', () => {
    orderDialog.close();
  });

  orderDialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = Array.from(orderForm.querySelectorAll('input, select, textarea, button'))
      .filter(element => !element.disabled && element.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // Работает и для кнопки закрытия, и для нативного Escape.
  orderDialog.addEventListener('close', () => {
    if (orderDialog.open) return;
    const returnFocus = activeOrder?.returnFocus;
    activeOrder = null;
    resetForm();
    summary.hidden = true;
    summary.replaceChildren();
    productLine.hidden = false;
    title.textContent = 'Оформление заявки';
    if (returnFocus?.isConnected && !document.querySelector('dialog[open]')) {
      returnFocus.focus({ preventScroll: true });
    }
  });

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!orderDialog.open || !activeOrder) return;
    const formElements = Array.from(orderForm.elements);

    formElements.forEach((element) => {
      if (element.willValidate) element.removeAttribute('aria-invalid');
    });

    if (!orderForm.checkValidity()) {
      formElements.forEach((element) => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true');
        }
      });
      orderForm.reportValidity();
      return;
    }

    if (activeOrder.fromCart) activeOrder.onSuccess?.();
    successMessage.textContent = activeOrder.fromCart
      ? 'Учебный заказ оформлен. Корзина очищена. Данные не отправлялись на сервер.'
      : 'Заявка заполнена. Данные не отправлялись на сервер.';
    resetForm();
    orderDialog.close();
    successMessage.hidden = false;
    successMessage.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
  });
}
