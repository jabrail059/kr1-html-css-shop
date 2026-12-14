import React from 'react';
import { byId, formatPrice, total } from '../data.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { RecentlyViewed, OrderHistory } from '../components/ShopExtras.jsx';

export function Account({cart,onCart,favorites,comparison,recent,orders,onAdd,onOrder,onFavorite,onCompare}) {
  const favoriteProducts=favorites.map(byId).filter(Boolean);
  const cartCount=Object.values(cart).reduce((sum,quantity)=>sum+quantity,0);
  const productProps={onAdd,onOrder,favorites,comparison,onFavorite,onCompare};
  return <>
    <nav className="breadcrumbs" aria-label="Хлебные крошки"><a className="breadcrumbs__link" href="index.html">Главная</a><span className="breadcrumbs__current" aria-current="page">Личный кабинет</span></nav>
    <section className="account-hero" aria-labelledby="account-title">
      <h1 id="account-title">Личный кабинет</h1>
      <p>Ваши товары и заказы в одном месте. Данные доступны только в этом браузере; входа в аккаунт нет.</p>
      <a className="button button--primary" href="catalog.html">Перейти в каталог</a>
    </section>
    <div className="account-stats" aria-label="Сводка кабинета">
      <a className="account-stat" href="#account-favorites"><strong>{favorites.length}</strong><span>В избранном</span></a>
      <a className="account-stat" href="#recent"><strong>{recent.length}</strong><span>Просмотрено</span></a>
      <a className="account-stat" href="#orders"><strong>{orders.length}</strong><span>Заказов</span></a>
      <button className="account-stat" type="button" onClick={onCart} aria-label={`Открыть корзину: ${cartCount} товаров, ${formatPrice(total(cart))}`}><strong>{cartCount}</strong><span>В корзине · {formatPrice(total(cart))}</span></button>
    </div>
    <section className="section account-favorites" id="account-favorites" aria-labelledby="account-favorites-title">
      <div className="account-section-heading"><h2 className="section__title" id="account-favorites-title">Избранное</h2><a href="catalog.html?favorites=1">Открыть в каталоге</a></div>
      {favoriteProducts.length?<div className="products-grid">{favoriteProducts.map(product=><ProductCard key={product.id} product={product} {...productProps}/>)}</div>:<div className="account-empty"><p>Пока нет избранных товаров.</p><a className="button button--secondary" href="catalog.html">Выбрать товары</a></div>}
    </section>
    <div className="shop-history-grid account-history-grid"><RecentlyViewed ids={recent}/><OrderHistory orders={orders}/></div>
  </>;
}
