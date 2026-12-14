import React from 'react';
import { byId } from '../data.js';
import { AddButton } from '../components/ProductCard.jsx';
import { ProductExtras } from '../components/ShopExtras.jsx';

export function Organizer({onAdd,onOrder,favorites,comparison,onFavorite,onCompare}){return (<>
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="index.html">Главная</a>
      <span className="breadcrumbs__current"><a className="breadcrumbs__link" href="catalog.html">Каталог</a></span>
      <span className="breadcrumbs__current" aria-current="page">Органайзер «Порядок»</span>
    </nav>

    <article className="product-detail">
      <div className="product-detail__media">
        <picture><source type="image/webp" srcSet="images/organizer-480.webp 480w, images/organizer-960.webp 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" /><img className="product-detail__image" src="images/organizer-480.jpg" srcSet="images/organizer-480.jpg 480w, images/organizer.jpg 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" alt="Настольный органайзер с канцелярией и мелочами" width="960" height="615" decoding="async" /></picture>
      </div>
      <div className="product-detail__content">
        <p className="product-detail__category"><a href="catalog.html#desk">Для рабочего стола</a></p>
        <h1 className="product-detail__title">Органайзер «Порядок»</h1>
        <div className="product-detail__rating">
          <span className="product-detail__stars product-detail__stars--five" role="img" aria-label="Средняя оценка 5,0 из 5 звёзд">★★★★★</span>
          <strong>5,0</strong>
          <a href="#product-reviews">2 отзыва</a>
        </div>
        <h2 className="product-detail__heading">О товаре</h2>
        <p className="product-detail__description">Канцелярия, заметки и мелочи всегда под рукой. Отделения помогают поддерживать порядок на столе.</p>
        <p className="product-detail__description">Разложите ручки, записки и небольшие принадлежности по отдельным секциям. Органайзер подойдёт для учебного или домашнего рабочего места.</p>
        <p className="product-detail__availability">В наличии</p>
        <p className="product-detail__price"><del className="product-detail__old-price">1 290 ₽</del> 990 ₽</p>
        <div className="product-detail__actions">
          <button className="button button--primary" type="button" onClick={() => onOrder("Органайзер «Порядок»")}>Заказать</button>
          <a className="button button--secondary" href="catalog.html#desk">Вернуться в каталог</a>
        <AddButton product={byId('organizer')} onAdd={onAdd}/><ProductExtras product={byId('organizer')} favorite={favorites.includes('organizer')} compared={comparison.includes('organizer')} compareFull={comparison.length>=3} onFavorite={onFavorite} onCompare={onCompare}/></div>
        <h2 className="product-detail__heading">Характеристики</h2>
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Характеристики товара, таблица с прокруткой"><table className="product-table"><caption>Характеристики товара</caption><tbody><tr><th scope="row">Отделения</th><td>3</td></tr><tr><th scope="row">Размер</th><td>28 × 14 см</td></tr><tr><th scope="row">Корпус</th><td>Легко очищается</td></tr></tbody></table></div>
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
            <span className="review-card__avatar" aria-hidden="true">О</span>
            <h3 className="review-card__author">Ольга</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">Наконец-то ручки и мелочи лежат в одном месте, стол стал аккуратнее.</blockquote>
        </article>
        <article className="review-card">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">П</span>
            <h3 className="review-card__author">Павел</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">Удобно держать заметки рядом с рабочими принадлежностями.</blockquote>
        </article>
      </div>
    </section>
   </>);}
