// ПР15: строки, числа, boolean и объекты. Цены хранятся числами в рублях.
export const products = [
  { id: 'lamp', title: 'Лампа «Фокус»', category: 'desk', price: 2490, discountPercent: 0, isAvailable: true },
  { id: 'stand', title: 'Подставка «Угол»', category: 'desk', price: 1890, discountPercent: 0, isAvailable: true },
  { id: 'organizer', title: 'Органайзер «Порядок»', category: 'desk', price: 1290, discountPercent: 300 / 1290 * 100, isAvailable: true },
  { id: 'mug', title: 'Термокружка «Ритм»', category: 'travel', price: 1290, discountPercent: 0, isAvailable: true },
  { id: 'backpack', title: 'Рюкзак «Маршрут»', category: 'travel', price: 3490, discountPercent: 0, isAvailable: true },
  { id: 'headphones', title: 'Наушники «Такт»', category: 'audio', price: 3990, discountPercent: 0, isAvailable: false }
];
export function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 2 }).format(price);
}
export function calculateDiscount(price, discountPercent) {
  return Math.round(price * Math.min(100, Math.max(0, discountPercent)) / 100 * 100) / 100;
}
export function calculateFinalPrice(price, discountPercent = 0) {
  return Math.round((price - calculateDiscount(price, discountPercent)) * 100) / 100;
}
export function getProductStatus(product) {
  return product.isAvailable === true ? 'В наличии' : 'Нет в наличии';
}
export function createProductSummary(product) {
  return `${product.title}: ${formatPrice(calculateFinalPrice(product.price, product.discountPercent))}. Статус: ${getProductStatus(product)}.`;
}

export const details = {
  "lamp": {
    "categoryLabel": "Для рабочего стола",
    "description": "Регулируемый свет для чтения и вечерней работы.",
    "modifier": "product-card--featured",
    "badge": "Хит",
    "badgeClass": "product-card__badge",
    "image": {
      "src": "images/lamp-480.jpg",
      "srcSet": "images/lamp-480.jpg 480w, images/lamp.jpg 960w",
      "webp": "images/lamp-480.webp 480w, images/lamp-960.webp 960w",
      "sizes": "(min-width: 1024px) 340px, (min-width: 640px) 46vw, calc(100vw - 64px)",
      "alt": "Чёрная настольная лампа на светлом фоне",
      "width": 960,
      "height": 961
    },
    "features": [
      "3 режима освещения",
      "Питание USB-C"
    ]
  },
  "stand": {
    "categoryLabel": "Для рабочего стола",
    "description": "Складная опора поднимает экран до уровня глаз.",
    "modifier": "product-card--new",
    "badge": "Новинка",
    "badgeClass": "product-card__badge product-card__badge--new",
    "image": {
      "src": "images/stand-480.jpg",
      "srcSet": "images/stand-480.jpg 480w, images/stand.jpg 960w",
      "webp": "images/stand-480.webp 480w, images/stand-960.webp 960w",
      "sizes": "(min-width: 1024px) 340px, (min-width: 640px) 46vw, calc(100vw - 64px)",
      "alt": "Чёрная складная подставка для ноутбука",
      "width": 960,
      "height": 1280
    },
    "features": [
      "Для ноутбуков до 16″",
      "Угол наклона 15–45°"
    ]
  },
  "organizer": {
    "categoryLabel": "Для рабочего стола",
    "description": "Канцелярия, заметки и мелочи всегда под рукой.",
    "modifier": "product-card--sale",
    "badge": "Скидка",
    "badgeClass": "product-card__badge product-card__badge--sale",
    "image": {
      "src": "images/organizer-480.jpg",
      "srcSet": "images/organizer-480.jpg 480w, images/organizer.jpg 960w",
      "webp": "images/organizer-480.webp 480w, images/organizer-960.webp 960w",
      "sizes": "(min-width: 1024px) 340px, (min-width: 640px) 46vw, calc(100vw - 64px)",
      "alt": "Настольный органайзер с канцелярией и мелочами",
      "width": 960,
      "height": 615
    },
    "features": []
  },
  "mug": {
    "categoryLabel": "В дорогу",
    "description": "Напиток остаётся тёплым во время дороги и занятий.",
    "modifier": "",
    "badge": "",
    "badgeClass": "",
    "image": {
      "src": "images/mug-480.jpg",
      "srcSet": "images/mug-480.jpg 480w, images/mug.jpg 816w",
      "webp": "images/mug-480.webp 480w",
      "sizes": "(min-width: 1024px) 340px, (min-width: 640px) 46vw, calc(100vw - 64px)",
      "alt": "Красная дорожная термокружка с крышкой",
      "width": 816,
      "height": 1524
    },
    "features": [
      "Объём 450 мл",
      "Герметичная крышка"
    ]
  },
  "backpack": {
    "categoryLabel": "В дорогу",
    "description": "Компактный рюкзак для занятий и коротких поездок.",
    "modifier": "product-card--new",
    "badge": "Новинка",
    "badgeClass": "product-card__badge product-card__badge--new",
    "image": {
      "src": "images/backpack-480.jpg",
      "srcSet": "images/backpack-480.jpg 480w, images/backpack.jpg 960w",
      "webp": "images/backpack-480.webp 480w, images/backpack-960.webp 960w",
      "sizes": "(min-width: 1024px) 340px, (min-width: 640px) 46vw, calc(100vw - 64px)",
      "alt": "Красный рюкзак с передним карманом",
      "width": 960,
      "height": 1194
    },
    "features": []
  },
  "headphones": {
    "categoryLabel": "Аудио",
    "description": "Беспроводные наушники для занятий и музыки.",
    "modifier": "product-card--unavailable",
    "badge": "Нет в наличии",
    "badgeClass": "product-card__badge product-card__badge--unavailable",
    "image": {
      "src": "images/headphones-480.jpg",
      "srcSet": "images/headphones-480.jpg 480w, images/headphones.jpg 960w",
      "webp": "images/headphones-480.webp 480w, images/headphones-960.webp 960w",
      "sizes": "(min-width: 1024px) 340px, (min-width: 640px) 46vw, calc(100vw - 64px)",
      "alt": "Чёрные полноразмерные наушники на тёмном фоне",
      "width": 960,
      "height": 641
    },
    "features": []
  }
};
export const byId = id => products.find(p => p.id === id);
export const price = p => calculateFinalPrice(p.price,p.discountPercent);
export function selectProducts(query, category, sort) {
 const q = query.trim().toLocaleLowerCase('ru');
 const result = products.filter(p => p.title.toLocaleLowerCase('ru').includes(q) && (category === 'all' || p.category === category));
 if(sort === 'asc') result.sort((a,b)=>price(a)-price(b));
 if(sort === 'desc') result.sort((a,b)=>price(b)-price(a));
 return result;
}
export function normalizeCart(saved) {
 const result = {};
 if(saved && typeof saved === 'object') for(const p of products) if(p.isAvailable && Number.isInteger(saved[p.id]) && saved[p.id]>0) result[p.id]=Math.min(saved[p.id],99);
 return result;
}
export function createOrderSnapshot(cart) {
 const items = Object.entries(normalizeCart(cart)).map(([id, quantity]) => {
  const product = byId(id);
  const unitPriceCents = Math.round(price(product) * 100);
  return { id, title: product.title, quantity, unitPriceCents, subtotalCents: unitPriceCents * quantity };
 });
 return { items, totalCents: items.reduce((sum, item) => sum + item.subtotalCents, 0) };
}
export const total = cart => createOrderSnapshot(cart).totalCents / 100;
