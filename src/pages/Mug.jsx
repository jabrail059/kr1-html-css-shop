import React from 'react';
import { byId } from '../data.js';
import { AddButton } from '../components/ProductCard.jsx';
import { ProductExtras } from '../components/ShopExtras.jsx';

export function Mug({onAdd,onOrder,favorites,comparison,onFavorite,onCompare}){return (<>
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="index.html">Главная</a>
      <span className="breadcrumbs__current"><a className="breadcrumbs__link" href="catalog.html">Каталог</a></span>
      <span className="breadcrumbs__current" aria-current="page">Термокружка «Ритм»</span>
    </nav>

    <article className="product-detail">
      <div className="product-detail__media">
        <picture><source type="image/webp" srcSet="images/mug-480.webp 480w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" /><img className="product-detail__image" src="images/mug-480.jpg" srcSet="images/mug-480.jpg 480w, images/mug.jpg 816w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" alt="Красная дорожная термокружка с крышкой" width="816" height="1524" decoding="async" /></picture>
      </div>
      <div className="product-detail__content">
        <p className="product-detail__category"><a href="catalog.html#travel">В дорогу</a></p>
        <h1 className="product-detail__title">Термокружка «Ритм»</h1>
        <div className="product-detail__rating">
          <span className="product-detail__stars product-detail__stars--four-half" role="img" aria-label="Средняя оценка 4,5 из 5 звёзд">★★★★★</span>
          <strong>4,5</strong>
          <a href="#product-reviews">2 отзыва</a>
        </div>
        <h2 className="product-detail__heading">О товаре</h2>
        <p className="product-detail__description">Напиток остаётся тёплым во время дороги и занятий. Крышка помогает брать кружку с собой.</p>
        <p className="product-detail__description">Объёма хватает на большую порцию чая или кофе. Кружку удобно брать на занятия, в дорогу или ставить рядом с рабочим местом.</p>
        <p className="product-detail__availability">В наличии</p>
        <p className="product-detail__price">1 290 ₽</p>
        <div className="product-detail__actions">
          <button className="button button--primary" type="button" onClick={() => onOrder("Термокружка «Ритм»")}>Заказать</button>
          <a className="button button--secondary" href="catalog.html#travel">Вернуться в каталог</a>
        <AddButton product={byId('mug')} onAdd={onAdd}/><ProductExtras product={byId('mug')} favorite={favorites.includes('mug')} compared={comparison.includes('mug')} compareFull={comparison.length>=3} onFavorite={onFavorite} onCompare={onCompare}/></div>
        <h2 className="product-detail__heading">Характеристики</h2>
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Характеристики товара, таблица с прокруткой"><table className="product-table"><caption>Характеристики товара</caption><tbody><tr><th scope="row">Объём</th><td>450 мл</td></tr><tr><th scope="row">Крышка</th><td>Герметичная</td></tr><tr><th scope="row">Сохранение тепла</th><td>До 6 часов</td></tr></tbody></table></div>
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
            <span className="review-card__avatar" aria-hidden="true">Е</span>
            <h3 className="review-card__author">Елена</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="4 из 5 звёзд">★★★★☆</span><span className="review-card__score">4,0</span></div>
          <blockquote className="review-card__quote">Беру напиток с собой на занятия: кружку удобно держать в руке.</blockquote>
        </article>
        <article className="review-card">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">А</span>
            <h3 className="review-card__author">Артём</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">Хороший объём для дороги, напиток остаётся тёплым до перерыва.</blockquote>
        </article>
      </div>
    </section>
   </>);}
