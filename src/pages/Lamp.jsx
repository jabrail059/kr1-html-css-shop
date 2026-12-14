import React from 'react';
import { byId } from '../data.js';
import { AddButton } from '../components/ProductCard.jsx';
import { ProductExtras } from '../components/ShopExtras.jsx';

export function Lamp({onAdd,onOrder,favorites,comparison,onFavorite,onCompare}){return (<>
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="index.html">Главная</a>
      <span className="breadcrumbs__current"><a className="breadcrumbs__link" href="catalog.html">Каталог</a></span>
      <span className="breadcrumbs__current" aria-current="page">Лампа «Фокус»</span>
    </nav>

    <article className="product-detail">
      <div className="product-detail__media">
        <picture><source type="image/webp" srcSet="images/lamp-480.webp 480w, images/lamp-960.webp 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" /><img className="product-detail__image" src="images/lamp-480.jpg" srcSet="images/lamp-480.jpg 480w, images/lamp.jpg 960w" sizes="(min-width: 768px) 530px, calc(100vw - 32px)" alt="Чёрная настольная лампа на светлом фоне" width="960" height="961" decoding="async" /></picture>
      </div>
      <div className="product-detail__content">
        <p className="product-detail__category"><a href="catalog.html#desk">Для рабочего стола</a></p>
        <h1 className="product-detail__title">Лампа «Фокус»</h1>
        <div className="product-detail__rating">
          <span className="product-detail__stars product-detail__stars--five" role="img" aria-label="Средняя оценка 5,0 из 5 звёзд">★★★★★</span>
          <strong>5,0</strong>
          <a href="#product-reviews">2 отзыва</a>
        </div>
        <h2 className="product-detail__heading">О товаре</h2>
        <p className="product-detail__description">Регулируемый свет для чтения и вечерней работы. Подойдёт для учебного стола и рабочего места.</p>
        <p className="product-detail__description">Три режима освещения помогают подобрать свет для разных задач. Лампу можно использовать рядом с книгами, конспектами или ноутбуком.</p>
        <p className="product-detail__availability">В наличии</p>
        <p className="product-detail__price">2 490 ₽</p>
        <div className="product-detail__actions">
          <button className="button button--primary" type="button" onClick={() => onOrder("Лампа «Фокус»")}>Заказать</button>
          <a className="button button--secondary" href="catalog.html#desk">Вернуться в каталог</a>
        <AddButton product={byId('lamp')} onAdd={onAdd}/><ProductExtras product={byId('lamp')} favorite={favorites.includes('lamp')} compared={comparison.includes('lamp')} compareFull={comparison.length>=3} onFavorite={onFavorite} onCompare={onCompare}/></div>
        <h2 className="product-detail__heading">Характеристики</h2>
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Характеристики товара, таблица с прокруткой"><table className="product-table"><caption>Характеристики товара</caption><tbody><tr><th scope="row">Режимы освещения</th><td>3</td></tr><tr><th scope="row">Цветовая температура</th><td>3000–6000 К</td></tr><tr><th scope="row">Питание</th><td>USB-C</td></tr></tbody></table></div>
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
            <span className="review-card__avatar" aria-hidden="true">А</span>
            <h3 className="review-card__author">Анна</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">Удобно направлять свет на рабочую поверхность, когда занимаюсь вечером.</blockquote>
        </article>
        <article className="review-card">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">И</span>
            <h3 className="review-card__author">Игорь</h3>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">Для чтения и работы за столом света хватает, режимы переключаются удобно.</blockquote>
        </article>
      </div>
    </section>
   </>);}
