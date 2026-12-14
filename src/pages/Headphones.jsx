import React from 'react';
import { byId } from '../data.js';
import { AddButton } from '../components/ProductCard.jsx';
import { ProductExtras } from '../components/ShopExtras.jsx';

export function Headphones({onAdd,onOrder,favorites,comparison,onFavorite,onCompare}){return (<>
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="index.html">Главная</a>
      <span className="breadcrumbs__current"><a className="breadcrumbs__link" href="catalog.html">Каталог</a></span>
      <span className="breadcrumbs__current" aria-current="page">Наушники «Такт»</span>
    </nav>

    <article className="product-detail">
      <div className="product-detail__media">
        <picture><source type="image/webp" srcSet="images/headphones-480.webp 480w, images/headphones-960.webp 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" /><img className="product-detail__image" src="images/headphones-480.jpg" srcSet="images/headphones-480.jpg 480w, images/headphones.jpg 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" alt="Чёрные полноразмерные наушники на тёмном фоне" width="960" height="641" decoding="async" /></picture>
      </div>
      <div className="product-detail__content">
        <p className="product-detail__category"><a href="catalog.html#audio">Аудио</a></p>
        <h1 className="product-detail__title">Наушники «Такт»</h1>
        <div className="product-detail__rating">
          <span className="product-detail__stars product-detail__stars--four" role="img" aria-label="Средняя оценка 4,0 из 5 звёзд">★★★★★</span>
          <strong>4,0</strong>
          <a href="#product-reviews">2 отзыва</a>
        </div>
        <h2 className="product-detail__heading">О товаре</h2>
        <p className="product-detail__description">Беспроводные наушники для занятий и музыки. Мягкие амбушюры рассчитаны на длительное прослушивание.</p>
        <p className="product-detail__description">Полноразмерная конструкция помогает сосредоточиться на музыке и занятиях. Беспроводной формат удобен за рабочим столом и в дороге.</p>
        <p className="product-detail__availability product-detail__availability--unavailable">Нет в наличии</p>
        <p className="product-detail__price">3 990 ₽</p>
        <div className="product-detail__actions">
          <button className="button button--primary" type="button" disabled>Заказать</button>
          <a className="button button--secondary" href="catalog.html#audio">Вернуться в каталог</a>
        <AddButton product={byId('headphones')} onAdd={onAdd}/><ProductExtras product={byId('headphones')} favorite={favorites.includes('headphones')} compared={comparison.includes('headphones')} compareFull={comparison.length>=3} onFavorite={onFavorite} onCompare={onCompare}/></div>
        <h2 className="product-detail__heading">Характеристики</h2>
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Характеристики товара, таблица с прокруткой"><table className="product-table"><caption>Характеристики товара</caption><tbody><tr><th scope="row">Время работы</th><td>До 24 часов</td></tr><tr><th scope="row">Зарядка</th><td>USB-C</td></tr><tr><th scope="row">Амбушюры</th><td>Мягкие</td></tr></tbody></table></div>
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
            <span className="review-card__avatar" aria-hidden="true">К</span>
            <h3 className="review-card__author">Кирилл</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="4 из 5 звёзд">★★★★☆</span><span className="review-card__score">4,0</span></div>
          <blockquote className="review-card__quote">Удобно слушать музыку и заниматься без проводов.</blockquote>
        </article>
        <article className="review-card">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">С</span>
            <h3 className="review-card__author">София</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="4 из 5 звёзд">★★★★☆</span><span className="review-card__score">4,0</span></div>
          <blockquote className="review-card__quote">Мягкие амбушюры понравились, наушники хорошо сидят.</blockquote>
        </article>
      </div>
    </section>
   </>);}
