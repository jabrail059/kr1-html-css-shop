import React from 'react';

export function Contacts(){return (<>
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="index.html">Главная</a>
      <span className="breadcrumbs__current" aria-current="page">Контакты</span>
    </nav>

    <section className="section">
      <h1 className="section__title">Контакты</h1>
      <p className="section__description">
        Здесь размещается контактная информация учебного интернет-магазина.
      </p>

      <ul>
        <li>Телефон: +7 (900) 000-00-00</li>
        <li>E-mail: info@example.com</li>
        <li>Адрес: г. Москва, учебный проект</li>
      </ul>
    </section>

    <section className="section" id="feedback">
      <h2 className="section__title">Обратная связь</h2>
      <p className="section__description">
        Для оформления заявки нажмите «Заказать» на странице нужного товара.
      </p>
      <a className="button button--primary" href="catalog.html">Выбрать товар</a>
    </section>
  </>);}
