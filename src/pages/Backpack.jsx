import React from 'react';
import { byId } from '../data.js';
import { AddButton } from '../components/ProductCard.jsx';
import { ProductExtras } from '../components/ShopExtras.jsx';

export function Backpack({onAdd,onOrder,favorites,comparison,onFavorite,onCompare}){return (<>
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="index.html">Главная</a>
      <span className="breadcrumbs__current"><a className="breadcrumbs__link" href="catalog.html">Каталог</a></span>
      <span className="breadcrumbs__current" aria-current="page">Рюкзак «Маршрут»</span>
    </nav>

    <article className="product-detail">
      <div className="product-detail__media">
        <picture><source type="image/webp" srcSet="images/backpack-480.webp 480w, images/backpack-960.webp 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" /><img className="product-detail__image" src="images/backpack-480.jpg" srcSet="images/backpack-480.jpg 480w, images/backpack.jpg 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" alt="Красный рюкзак с передним карманом" width="960" height="1194" decoding="async" /></picture>
      </div>
      <div className="product-detail__content">
        <p className="product-detail__category"><a href="catalog.html#travel">В дорогу</a></p>
        <h1 className="product-detail__title">Рюкзак «Маршрут»</h1>
        <div className="product-detail__rating">
          <span className="product-detail__stars product-detail__stars--four-half" role="img" aria-label="Средняя оценка 4,5 из 5 звёзд">★★★★★</span>
          <strong>4,5</strong>
          <a href="#product-reviews">2 отзыва</a>
        </div>
        <h2 className="product-detail__heading">О товаре</h2>
        <p className="product-detail__description">Компактный рюкзак для занятий и коротких поездок. В нём предусмотрено место для ноутбука.</p>
        <p className="product-detail__description">Основное отделение рассчитано на повседневные вещи, а отдельное место помогает аккуратно разместить ноутбук. Подойдёт для учебного дня и поездок по городу.</p>
        <p className="product-detail__availability">В наличии</p>
        <p className="product-detail__price">3 490 ₽</p>
        <div className="product-detail__actions">
          <button className="button button--primary" type="button" onClick={() => onOrder("Рюкзак «Маршрут»")}>Заказать</button>
          <a className="button button--secondary" href="catalog.html#travel">Вернуться в каталог</a>
        <AddButton product={byId('backpack')} onAdd={onAdd}/><ProductExtras product={byId('backpack')} favorite={favorites.includes('backpack')} compared={comparison.includes('backpack')} compareFull={comparison.length>=3} onFavorite={onFavorite} onCompare={onCompare}/></div>
        <h2 className="product-detail__heading">Характеристики</h2>
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Характеристики товара, таблица с прокруткой"><table className="product-table"><caption>Характеристики товара</caption><tbody><tr><th scope="row">Объём</th><td>18 л</td></tr><tr><th scope="row">Отделение для ноутбука</th><td>До 15,6″</td></tr><tr><th scope="row">Ткань</th><td>Водоотталкивающая</td></tr></tbody></table></div>
      </div>
    </article>

    <section className="section product-reviews" id="product-reviews" aria-labelledby="product-reviews-title">
      <div className="product-reviews__header">
        <h2 className="section__title" id="product-reviews-title">Отзывы о товаре</h2>
        <span className="product-reviews__count">2 отзыва</span>
      </div>
      <div className="reviews-grid">
        <article className="review-card review-card--featured">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">Н</span>
            <h3 className="review-card__author">Никита</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">Помещаются ноутбук и вещи на день, при этом рюкзак не выглядит громоздким.</blockquote>
        </article>
        <article className="review-card">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">М</span>
            <h3 className="review-card__author">Мария</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="4 из 5 звёзд">★★★★☆</span><span className="review-card__score">4,0</span></div>
          <blockquote className="review-card__quote">Удобный вариант для занятий и коротких поездок по городу.</blockquote>
        </article>
      </div>
    </section>
   </>);}
