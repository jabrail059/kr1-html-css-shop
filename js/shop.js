(() => {
  const price = product => calculateFinalPrice(product.price, product.discountPercent);
  const byId = id => products.find(product => product.id === id);
  const storageKey = 'shopproject-cart-v1';
  let cart = {};
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
      products.forEach(product => {
        const quantity = stored[product.id];
        if (product.isAvailable && Number.isInteger(quantity) && quantity > 0) cart[product.id] = Math.min(quantity, 99);
      });
    }
  } catch { /* Корзина работает и при недоступном localStorage. */ }
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const button = (text, action) => {
    const element = make('button', 'button button--secondary', text);
    element.type = 'button';
    element.addEventListener('click', action);
    return element;
  };
  const open = button('Корзина', () => {
    if (!document.querySelector('dialog[open]')) dialog.showModal();
  });
  open.classList.add('cart-open');
  document.querySelector('.site-header__inner').append(open);
  const dialog = make('dialog', 'cart-dialog');
  dialog.setAttribute('aria-labelledby', 'cart-title');
  const heading = make('h2', '', 'Корзина');
  heading.id = 'cart-title';
  const list = make('ul', 'cart__list');
  const total = make('p', 'cart__total');
  total.setAttribute('role', 'status');
  const notice = make('p', 'cart__notice');
  notice.setAttribute('role', 'status');
  document.querySelector('main').append(notice);
  const clear = button('Очистить корзину', () => { cart = {}; update(); });
  const checkout = button('Оформить заказ', () => {
    const items = Object.entries(cart).map(([id, quantity]) => ({
      title: byId(id).title, quantity, unitPrice: price(byId(id))
    }));
    if (!items.length || !window.shopOrder) return;
    // Сначала закрываем корзину: два модальных dialog не должны перекрываться.
    dialog.close();
    window.shopOrder.open({
      items, returnFocus: open,
      onSuccess: () => { cart = {}; update(); }
    });
  });
  checkout.classList.replace('button--secondary', 'button--primary');
  const actions = make('div', 'cart__actions');
  actions.append(checkout, clear, button('Закрыть корзину', () => dialog.close()));
  dialog.append(heading, list, total, actions);
  document.body.append(dialog);
  function update() {
    const previousFocus = document.activeElement?.dataset.cartControl;
    list.replaceChildren();
    let sum = 0;
    let count = 0;
    Object.entries(cart).forEach(([id, quantity]) => {
      const product = byId(id);
      count += quantity;
      sum += Math.round(price(product) * 100) * quantity;
      const row = make('li', 'cart__item');
      row.append(make('span', 'cart__name', `${product.title} — ${formatPrice(price(product))}`));
      const minus = button('−', () => { if (--cart[id] === 0) delete cart[id]; update(); });
      minus.setAttribute('aria-label', `Уменьшить количество: ${product.title}`);
      minus.dataset.cartControl = `${id}-minus`;
      const plus = button('+', () => { cart[id] = Math.min(99, cart[id] + 1); update(); });
      plus.disabled = quantity >= 99;
      plus.setAttribute('aria-label', `Увеличить количество: ${product.title}`);
      plus.dataset.cartControl = `${id}-plus`;
      const remove = button('Удалить', () => { delete cart[id]; update(); });
      remove.setAttribute('aria-label', `Удалить: ${product.title}`);
      remove.dataset.cartControl = `${id}-remove`;
      const quantityControls = make('div', 'cart__quantity');
      quantityControls.append(minus, make('span', '', `${quantity} шт.`), plus);
      row.append(quantityControls, remove);
      list.append(row);
    });
    if (!count) list.append(make('li', '', 'Корзина пуста. Добавьте товар из каталога.'));
    total.textContent = `Итого: ${formatPrice(sum / 100)}`;
    open.textContent = `Корзина (${count})`;
    clear.disabled = count === 0;
    checkout.disabled = count === 0;
    if (previousFocus) (Array.from(list.querySelectorAll('button')).find(b => b.dataset.cartControl === previousFocus) || dialog.querySelector('button:not(:disabled)')).focus();
    try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch {
      notice.textContent = 'Корзина сохранится только до обновления страницы: хранилище браузера недоступно.';
    }
  }
  function addButton(product) {
    const add = button('В корзину', () => {
      cart[product.id] = Math.min(99, (cart[product.id] || 0) + 1);
      update();
      notice.textContent = `${product.title} добавлен в корзину.`;
    });
    add.dataset.cartAdd = product.id;
    add.disabled = !product.isAvailable;
    add.setAttribute('aria-label', `В корзину: ${product.title}`);
    return add;
  }
  document.querySelectorAll('.product-card').forEach(card => {
    const href = card.querySelector('a[href^="product-"]')?.getAttribute('href');
    const product = byId(href?.replace('product-', '').replace('.html', ''));
    if (product) { card.dataset.productId = product.id; card.append(addButton(product)); }
  });
  const detail = byId(location.pathname.split('/').pop()?.replace('product-', '').replace('.html', ''));
  if (detail) document.querySelector('.product-detail__actions')?.append(addButton(detail));
  update();

  const catalog = document.querySelector('.catalog-products');
  if (!catalog) return;
  const controls = make('form', 'catalog-controls');
  controls.setAttribute('role', 'search');
  controls.setAttribute('aria-label', 'Поиск и фильтры каталога');
  controls.addEventListener('submit', event => event.preventDefault());
  function field(text, element, id) {
    const label = make('label', '', text);
    label.htmlFor = id; element.id = id;
    label.append(element); controls.append(label);
    return element;
  }
  const search = field('Поиск по названию', document.createElement('input'), 'catalog-search');
  search.type = 'search'; search.name = 'search';
  function selectField(text, id, options) {
    const select = document.createElement('select');
    options.forEach(([value, name]) => { const option = make('option', '', name); option.value = value; select.append(option); });
    return field(text, select, id);
  }
  const category = selectField('Категория', 'catalog-category', [['all', 'Все категории'], ['desk', 'Для рабочего стола'], ['travel', 'В дорогу'], ['audio', 'Аудио']]);
  const sort = selectField('Сортировка', 'catalog-sort', [['default', 'По умолчанию'], ['asc', 'Сначала дешевле'], ['desc', 'Сначала дороже']]);
  const reset = button('Сбросить', () => { controls.reset(); render(); });
  controls.append(reset);
  const status = make('p', '', ''); status.setAttribute('role', 'status');
  const results = make('div', 'products-grid'); results.id = 'catalog-results';
  const cards = new Map(Array.from(catalog.querySelectorAll('.product-card')).map(card => [card.dataset.productId, card]));
  catalog.querySelector('.catalog-products__title').after(controls, status, results);
  // Исходные группы сохраняются без JavaScript; интерактивный каталог сортируется целиком.
  catalog.querySelectorAll('.catalog-products__group').forEach(group => group.hidden = true);
  function render() {
    const query = search.value.trim().toLocaleLowerCase('ru');
    const found = products.filter(product => product.title.toLocaleLowerCase('ru').includes(query) && (category.value === 'all' || product.category === category.value));
    if (sort.value !== 'default') found.sort((a, b) => sort.value === 'asc' ? price(a) - price(b) : price(b) - price(a));
    results.replaceChildren(...found.map(product => cards.get(product.id)));
    results.querySelectorAll('h4.product-card__title').forEach(title => title.replaceWith(make('h3', title.className, title.textContent)));
    status.textContent = found.length ? `Найдено товаров: ${found.length}` : 'Товары не найдены. Измените поиск или сбросьте фильтры.';
    document.querySelector('.catalog-products__count').textContent = `${found.length} товаров`;
  }
  search.addEventListener('input', render);
  category.addEventListener('change', render);
  sort.addEventListener('change', render);
  document.querySelectorAll('.catalog-filters__link').forEach(link => link.addEventListener('click', event => {
    event.preventDefault(); category.value = link.hash.slice(1); render(); search.focus();
  }));
  const initialCategory = location.hash.slice(1);
  if (['desk', 'travel', 'audio'].includes(initialCategory)) category.value = initialCategory;
  render();
})();
