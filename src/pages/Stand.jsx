import React from 'react';
import { byId } from '../data.js';
import { AddButton } from '../components/ProductCard.jsx';
import { ProductExtras } from '../components/ShopExtras.jsx';

export function Stand({onAdd,onOrder,favorites,comparison,onFavorite,onCompare}){return (<>
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="index.html">Главная</a>
      <span className="breadcrumbs__current"><a className="breadcrumbs__link" href="catalog.html">Каталог</a></span>
      <span className="breadcrumbs__current" aria-current="page">Подставка «Угол»</span>
    </nav>

    <article className="product-detail">
      <div className="product-detail__media">
        <picture><source type="image/webp" srcSet="images/stand-480.webp 480w, images/stand-960.webp 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" /><img className="product-detail__image" src="images/stand-480.jpg" srcSet="images/stand-480.jpg 480w, images/stand.jpg 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" alt="Чёрная складная подставка для ноутбука" width="960" height="1280" decoding="async" /></picture>
      </div>
      <div className="product-detail__content">
        <p className="product-detail__category"><a href="catalog.html#desk">Для рабочего стола</a></p>
        <h1 className="product-detail__title">Подставка «Угол»</h1>
        <div className="product-detail__rating">
          <span className="product-detail__stars product-detail__stars--four-half" role="img" aria-label="Средняя оценка 4,5 из 5 звёзд">★★★★★</span>
          <strong>4,5</strong>
          <a href="#product-reviews">2 отзыва</a>
        </div>
        <h2 className="product-detail__heading">О товаре</h2>
        <p className="product-detail__description">Складная опора поднимает экран до уровня глаз. Подставку удобно убрать со стола после работы.</p>
        <p className="product-detail__description">Помогает расположить ноутбук выше и освободить место на столе для записей и аксессуаров. Складной корпус удобно хранить и брать с собой.</p>
        <p className="product-detail__availability">В наличии</p>
        <p className="product-detail__price">1 890 ₽</p>
        <div className="product-detail__actions">
          <button className="button button--primary" type="button" onClick={() => onOrder("Подставка «Угол»")}>Заказать</button>
          <a className="button button--secondary" href="catalog.html#desk">Вернуться в каталог</a>
        <AddButton product={byId('stand')} onAdd={onAdd}/><ProductExtras product={byId('stand')} favorite={favorites.includes('stand')} compared={comparison.includes('stand')} compareFull={comparison.length>=3} onFavorite={onFavorite} onCompare={onCompare}/></div>
        <h2 className="product-detail__heading">Характеристики</h2>
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Характеристики товара, таблица с прокруткой"><table className="product-table"><caption>Характеристики товара</caption><tbody><tr><th scope="row">Для ноутбуков</th><td>До 16″</td></tr><tr><th scope="row">Угол наклона</th><td>15–45°</td></tr><tr><th scope="row">Корпус</th><td>Складной алюминиевый</td></tr></tbody></table></div>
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
            <span className="review-card__avatar" aria-hidden="true">М</span>
            <h3 className="review-card__author">Михаил</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">На столе стало проще разместить ноутбук и записи рядом с ним.</blockquote>
        </article>
        <article className="review-card">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">Д</span>
            <h3 className="review-card__author">Дарья</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="4 из 5 звёзд">★★★★☆</span><span className="review-card__score">4,0</span></div>
          <blockquote className="review-card__quote">Удобно складывать и убирать после занятий, рабочее место выглядит аккуратнее.</blockquote>
        </article>
      </div>
    </section>
   </>);}
