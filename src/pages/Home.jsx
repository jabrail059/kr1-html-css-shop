import React from 'react';
import { byId } from '../data.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { RecentlyViewed, OrderHistory } from '../components/ShopExtras.jsx';

export function Home({ onAdd, onOrder, favorites, comparison, onFavorite, onCompare, recent, orders }) { const productProps={onAdd,onOrder,favorites,comparison,onFavorite,onCompare}; return (<>
    <section className="hero">
      <h1 className="hero__title">Всё для учёбы и работы</h1>
      <p className="hero__description">
        Товары для удобной учёбы, рабочего места и поездок.
        Посмотрите популярные модели или откройте полный каталог.
      </p>
      <div className="hero__actions">
        <a className="button button--primary hero__button" href="#popular">Перейти к товарам</a>
        <a className="button button--secondary hero__button" href="catalog.html">Весь каталог</a>
      </div>
    </section>

    <section className="section" id="advantages">
      <h2 className="section__title">Почему с нами удобно</h2>

      <ul className="advantages-list">
        <li className="advantages-list__item"><strong>Всё в одном месте</strong><span>Товары для рабочего стола, учёбы и поездок.</span></li>
        <li className="advantages-list__item"><strong>Удобный выбор</strong><span>Цены, наличие и характеристики на страницах товаров.</span></li>
        <li className="advantages-list__item"><strong>Быстрая заявка</strong><span>Выберите товар и заполните короткую форму.</span></li>
      </ul>
    </section>

    <section className="section" id="popular">
      <h2 className="section__title">Популярные товары</h2>

      <div className="products-grid">
        <ProductCard product={byId('lamp')} home {...productProps}/>

        <ProductCard product={byId('stand')} home {...productProps}/>

        <ProductCard product={byId('mug')} home {...productProps}/>
      </div>
    </section>

    <div className="shop-history-grid">
      <RecentlyViewed ids={recent}/>
      <OrderHistory orders={orders}/>
    </div>

    <section className="section" id="reviews" aria-labelledby="reviews-title">
      <h2 className="section__title" id="reviews-title">Отзывы покупателей</h2>
      <p className="section__description">Что говорят о товарах.</p>
      <div className="reviews-grid">
        <article className="review-card review-card--featured">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">А</span>
            <div>
              <h3 className="review-card__author">Анна</h3>
              <a className="review-card__product" href="product-lamp.html">Лампа «Фокус»</a>
            </div>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">Удобно направлять свет на рабочую поверхность, когда занимаюсь вечером.</blockquote>
        </article>
        <article className="review-card">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">М</span>
            <div>
              <h3 className="review-card__author">Михаил</h3>
              <a className="review-card__product" href="product-stand.html">Подставка «Угол»</a>
            </div>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="5 из 5 звёзд">★★★★★</span><span className="review-card__score">5,0</span></div>
          <blockquote className="review-card__quote">На столе стало проще разместить ноутбук и записи рядом с ним.</blockquote>
        </article>
        <article className="review-card">
          <div className="review-card__person">
            <span className="review-card__avatar" aria-hidden="true">Е</span>
            <div>
              <h3 className="review-card__author">Елена</h3>
              <a className="review-card__product" href="product-mug.html">Термокружка «Ритм»</a>
            </div>
          </div>
          <div className="review-card__rating"><span className="review-card__stars" role="img" aria-label="4 из 5 звёзд">★★★★☆</span><span className="review-card__score">4,0</span></div>
          <blockquote className="review-card__quote">Беру напиток с собой на занятия: кружку удобно держать в руке.</blockquote>
        </article>
      </div>
    </section>

    <section className="section section--faq" id="faq" aria-labelledby="faq-title">
      <h2 className="section__title" id="faq-title">Часто задаваемые вопросы</h2>
      <div className="faq__list">
        <details className="faq__item">
          <summary className="faq__question">Где посмотреть характеристики товара?</summary>
          <p className="faq__answer">Нажмите «Подробнее» в карточке товара на главной странице или в каталоге. Откроется отдельная страница с фотографией, подробным описанием, характеристиками, ценой и отзывами. Там же можно проверить наличие и вернуться в нужный раздел каталога.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__question">Как оформить заявку?</summary>
          <p className="faq__answer">Выберите товар и нажмите «Заказать» на его странице или в карточке среди популярных товаров. В открывшейся форме уже будет указано название товара: заполните имя, электронную почту и телефон, при желании добавьте комментарий, затем отметьте согласие на обработку данных. После проверки полей появится сообщение о заполненной заявке.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__question">Где узнать, есть ли товар в наличии?</summary>
          <p className="faq__answer">Посмотрите пометку «В наличии» или «Нет в наличии» в карточке каталога. Такой же статус показан на странице товара рядом с ценой и кнопкой заказа. Это позволяет проверить доступность до заполнения заявки.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__question">Почему кнопка заказа может быть недоступна?</summary>
          <p className="faq__answer">Если товар отмечен как «Нет в наличии», кнопка «Заказать» отключена, поэтому открыть форму заявки для него нельзя. При этом страница товара остаётся доступной: можно посмотреть фотографии, характеристики и отзывы, а затем вернуться в каталог и выбрать другой товар.</p>
        </details>
      </div>
    </section>
   </>); }
