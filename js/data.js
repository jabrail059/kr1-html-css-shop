// ПР15: строки, числа, boolean и объекты. Цены хранятся числами в рублях.
const products = [
  { id: 'lamp', title: 'Лампа «Фокус»', category: 'desk', price: 2490, discountPercent: 0, isAvailable: true },
  { id: 'stand', title: 'Подставка «Угол»', category: 'desk', price: 1890, discountPercent: 0, isAvailable: true },
  { id: 'organizer', title: 'Органайзер «Порядок»', category: 'desk', price: 1290, discountPercent: 300 / 1290 * 100, isAvailable: true },
  { id: 'mug', title: 'Термокружка «Ритм»', category: 'travel', price: 1290, discountPercent: 0, isAvailable: true },
  { id: 'backpack', title: 'Рюкзак «Маршрут»', category: 'travel', price: 3490, discountPercent: 0, isAvailable: true },
  { id: 'headphones', title: 'Наушники «Такт»', category: 'audio', price: 3990, discountPercent: 0, isAvailable: false }
];
function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 2 }).format(price);
}
function calculateDiscount(price, discountPercent) {
  return Math.round(price * Math.min(100, Math.max(0, discountPercent)) / 100 * 100) / 100;
}
function calculateFinalPrice(price, discountPercent = 0) {
  return Math.round((price - calculateDiscount(price, discountPercent)) * 100) / 100;
}
function getProductStatus(product) {
  return product.isAvailable === true ? 'В наличии' : 'Нет в наличии';
}
function createProductSummary(product) {
  return `${product.title}: ${formatPrice(calculateFinalPrice(product.price, product.discountPercent))}. Статус: ${getProductStatus(product)}.`;
}
console.table(products);
products.forEach(product => console.log(createProductSummary(product)));
console.log('ПР15: скидка', calculateDiscount(1290, 300 / 1290 * 100), 'Итог', calculateFinalPrice(1290, 300 / 1290 * 100));
console.log('ПР15: сравнения и логика', products[0].price > 0 && products[0].isAvailable, !products[5].isAvailable || products[5].price === 0);
