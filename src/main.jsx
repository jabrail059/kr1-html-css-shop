import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { products, details, byId, price, formatPrice, selectProducts, total, normalizeCart, createOrderSnapshot, createProductSummary } from './data.js';
import '../css/style.css';
import '../css/responsive.css';

const categories = [['all','Все категории'],['desk','Для рабочего стола'],['travel','В дорогу'],['audio','Аудио']];
const key = 'shopproject-cart-v1';

function Header({page,count,onCart}) {
  const links=[['index.html','Главная'],['catalog.html','Каталог'],['contacts.html','Контакты'],['index.html#advantages','Преимущества'],['index.html#popular','Популярные товары'],['index.html#contacts','Обратная связь'],['index.html#faq','FAQ']];
  return <header className="site-header"><div className="site-header__inner">
    <a className="site-header__logo" href="index.html">ShopProject</a>
    <nav className="site-nav" aria-label="Основная навигация"><ul className="site-nav__list">
      {links.map(([href,title])=>{const active=page===href||(page.startsWith('product-')&&href==='catalog.html');return <li className="site-nav__item" key={href}><a className={'site-nav__link'+(active?' site-nav__link--active':'')} href={href} aria-current={active?'page':undefined}>{title}</a></li>;})}
    </ul></nav>
    <button className="button button--secondary cart-open" type="button" onClick={onCart}>Корзина ({count})</button>
  </div></header>;
}
function Footer(){return <><footer className="site-footer" id="contacts"><p className="site-footer__text">© 2026 ShopProject. Все права защищены.</p><p className="site-footer__text">Товары для учёбы, работы и поездок.</p></footer><a className="back-to-top" href="#">↑ Наверх</a></>;}
function AddButton({product,onAdd}){return <button className="button button--secondary" type="button" data-cart-add={product.id} disabled={!product.isAvailable} aria-label={'В корзину: '+product.title} onClick={()=>onAdd(product.id)}>В корзину</button>;}
function ProductCard({product,home=false,onAdd,onOrder}){
  const info=details[product.id], image=info.image;
  return <article className={['product-card',info.modifier].filter(Boolean).join(' ')} id={home?'product-'+product.id:undefined} data-product-id={product.id}>
    <div className="product-card__media"><picture><source type="image/webp" srcSet={image.webp} sizes={image.sizes}/><img className="product-card__image" src={image.src} srcSet={image.srcSet} sizes={image.sizes} alt={image.alt} width={image.width} height={image.height} decoding="async" loading="lazy"/></picture>{info.badge&&<span className={info.badgeClass}>{info.badge}</span>}</div>
    <p className="product-card__category">{info.categoryLabel}</p><h3 className="product-card__title">{product.title}</h3>
    <p className="product-card__description">{info.description}</p>
    {home&&info.features.length>0&&<ul className="product-card__features">{info.features.map(text=><li key={text}>{text}</li>)}</ul>}
    <p className={'product-card__availability'+(!product.isAvailable?' product-card__availability--unavailable':'')}>{product.isAvailable?'В наличии':'Нет в наличии'}</p>
    <p className="product-card__price">{product.discountPercent>0&&<><del className="product-card__old-price">{formatPrice(product.price)}</del>{' '}</>}{formatPrice(price(product))}</p>
    <div className="product-card__actions"><a className="button button--secondary" href={'product-'+product.id+'.html'}>Подробнее</a>{(home||!product.isAvailable)&&<button className="button button--primary" type="button" disabled={!product.isAvailable} onClick={()=>onOrder(product.title)}>Заказать</button>}</div>
    <AddButton product={product} onAdd={onAdd}/>
  </article>;
}
function Catalog({onAdd,onOrder}){
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState(()=>categories.some(([id])=>id===location.hash.slice(1))?location.hash.slice(1):'all');
  const [sort,setSort]=useState('default');
  const found=selectProducts(query,category,sort);
  const search=useRef(null);
  useEffect(()=>{const syncHash=()=>setCategory(categories.some(([id])=>id===location.hash.slice(1))?location.hash.slice(1):'all');window.addEventListener('hashchange',syncHash);return()=>window.removeEventListener('hashchange',syncHash);},[]);
  const chooseCategory=id=>{setCategory(id);history.replaceState(null,'',id==='all'?'catalog.html':'#'+id);};
  const reset=()=>{setQuery('');chooseCategory('all');setSort('default');};
  return <>
    <nav className="breadcrumbs" aria-label="Хлебные крошки"><a className="breadcrumbs__link" href="index.html">Главная</a><span className="breadcrumbs__current" aria-current="page">Каталог</span></nav>
    <section className="section"><h1 className="section__title">Каталог товаров</h1><p className="section__description">Шесть товаров для удобного рабочего места, учёбы и поездок. Нажмите «Подробнее», чтобы открыть страницу товара.</p></section>
    <div className="catalog-layout">
      <aside className="catalog-filters"><h2 className="catalog-filters__title">Категории</h2><nav className="catalog-filters__nav" aria-label="Категории каталога"><ul className="catalog-filters__list">{categories.slice(1).map(([id,label])=><li key={id}><a className="catalog-filters__link" href={'#'+id} onClick={e=>{e.preventDefault();chooseCategory(id);search.current.focus();}}>{label}</a></li>)}</ul></nav></aside>
      <section className="catalog-products"><h2 className="catalog-products__title">Все товары <span className="catalog-products__count">{found.length} товаров</span></h2>
      <form className="catalog-controls" role="search" aria-label="Поиск и фильтры каталога" onSubmit={e=>e.preventDefault()}>
        <label>Поиск по названию<input ref={search} id="catalog-search" type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label>
        <label>Категория<select id="catalog-category" value={category} onChange={e=>chooseCategory(e.target.value)}>{categories.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
        <label>Сортировка<select id="catalog-sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">По умолчанию</option><option value="asc">Сначала дешевле</option><option value="desc">Сначала дороже</option></select></label>
        <button className="button button--secondary" type="button" onClick={reset}>Сбросить</button>
      </form><p role="status">{found.length?'Найдено товаров: '+found.length:'Товары не найдены. Измените поиск или сбросьте фильтры.'}</p>
      <div className="products-grid" id="catalog-results">{found.map(product=><ProductCard key={product.id} product={product} onAdd={onAdd} onOrder={onOrder}/>)}</div></section>
    </div>
  </>;
}
function Modal({className,label,id,onClose,initialFocus,trapFocus=false,children}){
  const ref=useRef(null);
  useEffect(()=>{const dialog=ref.current;dialog.showModal();if(initialFocus)dialog.querySelector(initialFocus)?.focus({preventScroll:true});dialog.scrollTop=0;return ()=>{if(dialog.open)dialog.close();};},[]);
  function onKeyDown(e){
    if(!trapFocus||e.key!=='Tab')return;
    const controls=[...ref.current.querySelectorAll('input:not([type="hidden"]), select, textarea, button')].filter(el=>!el.disabled&&el.getClientRects().length);
    const first=controls[0],last=controls.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
  return <dialog ref={ref} id={id} className={className} aria-labelledby={label} onKeyDown={onKeyDown} onCancel={e=>{e.preventDefault();onClose();}}>{children}</dialog>;
}
function Cart({cart,onChange,onClear,onClose,onCheckout}){
  const items=Object.entries(cart);
  return <Modal className="cart-dialog" label="cart-title" onClose={onClose}>
    <h2 id="cart-title">Корзина</h2>
    <ul className="cart__list">{items.length===0&&<li>Корзина пуста. Добавьте товар из каталога.</li>}{items.map(([id,n])=>{const p=byId(id);return <li key={id} className="cart__item"><span className="cart__name">{p.title} — {formatPrice(price(p))}</span><div className="cart__quantity"><button type="button" className="button button--secondary" data-cart-control={id+'-minus'} aria-label={'Уменьшить количество: '+p.title} onClick={()=>onChange(id,-1)}>−</button><span>{n} шт.</span><button type="button" className="button button--secondary" data-cart-control={id+'-plus'} aria-label={'Увеличить количество: '+p.title} disabled={n>=99} onClick={()=>onChange(id,1)}>+</button></div><button type="button" className="button button--secondary" aria-label={'Удалить: '+p.title} onClick={()=>onChange(id,-n)}>Удалить</button></li>;})}</ul>
    <p className="cart__total" role="status">Итого: {formatPrice(total(cart))}</p>
    <div className="cart__actions"><button type="button" className="button button--primary" disabled={!items.length} onClick={onCheckout}>Оформить заказ</button><button type="button" className="button button--secondary" disabled={!items.length} onClick={onClear}>Очистить корзину</button><button type="button" className="button button--secondary" onClick={onClose}>Закрыть корзину</button></div>
  </Modal>;
}
function OrderForm({order,onClose,onSuccess}){
  const snapshot=order.snapshot;
  const orderLines=snapshot?.items.map(item=>`${item.title} — ${item.quantity} шт. × ${formatPrice(item.unitPriceCents/100)} = ${formatPrice(item.subtotalCents/100)}`);
  function submit(e){e.preventDefault();const form=e.currentTarget;for(const f of form.elements)if(f.willValidate){if(!f.checkValidity())f.setAttribute('aria-invalid','true');else f.removeAttribute('aria-invalid');}if(!form.checkValidity()){form.reportValidity();return;}onSuccess();}
  return <Modal className="order-dialog" id="order-dialog" label="order-dialog-title" onClose={onClose} initialFocus="#order-name" trapFocus>
    <h2 className="order-dialog__title" id="order-dialog-title">{snapshot?'Оформление заказа':'Оформление заявки'}</h2>
    {snapshot?<section id="order-summary" aria-labelledby="order-summary-title"><h3 id="order-summary-title">Товары из корзины</h3><ul className="cart__list">{orderLines.map((line,index)=><li className="cart__item" key={snapshot.items[index].id}>{line}</li>)}</ul><p className="cart__total">Итого: {formatPrice(snapshot.totalCents/100)}</p><p className="order-dialog__product">Цены указаны с учётом скидок. Это учебное оформление без отправки данных на сервер.</p></section>:<p className="order-dialog__product">Товар: <strong>{order.title}</strong></p>}
    <form className="order-form" id="order-form" noValidate onSubmit={submit} onInput={e=>{if(e.target.validity?.valid)e.target.removeAttribute('aria-invalid');}}>
      <input id="selected-product" name="selected-product" type="hidden" readOnly value={snapshot?[...orderLines,`Итого: ${formatPrice(snapshot.totalCents/100)}`].join('\n'):order.title}/>
      <div className="order-form__field"><label className="order-form__label" htmlFor="order-name">Имя</label><input className="order-form__input" id="order-name" name="name" type="text" minLength={2} autoComplete="given-name" required/></div>
      <div className="order-form__field"><label className="order-form__label" htmlFor="order-email">E-mail</label><input className="order-form__input" id="order-email" name="email" type="email" autoComplete="email" required/></div>
      <div className="order-form__field"><label className="order-form__label" htmlFor="order-phone">Телефон</label><input className="order-form__input" id="order-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 (900) 000-00-00" pattern={"\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}"} required/><small className="order-form__hint">Формат: +7 (900) 000-00-00</small></div>
      <div className="order-form__field"><label className="order-form__label" htmlFor="order-date">Дата связи</label><input className="order-form__input" id="order-date" type="date" name="date"/></div>
      <div className="order-form__field"><label className="order-form__label" htmlFor="order-topic">Тема заявки</label><select className="order-form__select" id="order-topic" name="topic" defaultValue="product" required><option value="product">Заказ товара</option><option value="consultation">Консультация</option><option value="delivery">Доставка</option></select></div>
      <div className="order-form__field"><label className="order-form__label" htmlFor="order-comment">Комментарий</label><textarea className="order-form__textarea" id="order-comment" name="comment" rows={4}/></div>
      <div className="order-form__field"><label className="order-form__label"><input className="order-form__checkbox" type="checkbox" name="agreement" required/> Я согласен на обработку данных</label></div>
      <div className="order-form__actions"><button type="button" className="button button--secondary" onClick={onClose}>Закрыть</button><button type="submit" className="button button--primary">Отправить заявку</button></div>
    </form>
  </Modal>;
}

function Home({ onAdd, onOrder }) { return (<>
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
        <ProductCard product={byId('lamp')} home onAdd={onAdd} onOrder={onOrder}/>

        <ProductCard product={byId('stand')} home onAdd={onAdd} onOrder={onOrder}/>

        <ProductCard product={byId('mug')} home onAdd={onAdd} onOrder={onOrder}/>
      </div>
    </section>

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
function Contacts(){return (<>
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

function Lamp({onAdd,onOrder}){return (<>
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
        <AddButton product={byId('lamp')} onAdd={onAdd}/></div>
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

function Stand({onAdd,onOrder}){return (<>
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
        <AddButton product={byId('stand')} onAdd={onAdd}/></div>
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

function Organizer({onAdd,onOrder}){return (<>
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
        <AddButton product={byId('organizer')} onAdd={onAdd}/></div>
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

function Mug({onAdd,onOrder}){return (<>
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
        <AddButton product={byId('mug')} onAdd={onAdd}/></div>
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

function Backpack({onAdd,onOrder}){return (<>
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
        <AddButton product={byId('backpack')} onAdd={onAdd}/></div>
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

function Headphones({onAdd,onOrder}){return (<>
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
        <AddButton product={byId('headphones')} onAdd={onAdd}/></div>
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

const pages = {lamp:Lamp,stand:Stand,organizer:Organizer,mug:Mug,backpack:Backpack,headphones:Headphones};
function ProductPage({id,...props}){const Page=pages[id];return Page ? <Page {...props}/> : <p>Товар не найден. <a href="catalog.html">В каталог</a></p>;}

function readCart(){try{return normalizeCart(JSON.parse(localStorage.getItem(key)));}catch{return {};}}
function App(){
  const page=location.pathname.split('/').pop()||'index.html', id=page.match(/^product-(.+)\.html$/)?.[1];
  const [cart,setCart]=useState(readCart);
  const [modal,setModal]=useState(null);
  const [notice,setNotice]=useState('');
  const [success,setSuccess]=useState('');
  const [storageFailed,setStorageFailed]=useState(false);
  const trigger=useRef(null);
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(cart));}catch{setStorageFailed(true);}},[cart]);
  useEffect(()=>{console.table(products);products.forEach(p=>console.log(createProductSummary(p)));if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());},[]);
  function changeQuantity(id,delta){if(!byId(id)?.isAvailable)return;setCart(prev=>{const next={...prev};const n=Math.min(99,(next[id]||0)+delta);if(n>0)next[id]=n;else delete next[id];return next;});}
  function add(id){changeQuantity(id,1);setNotice(byId(id).title+' добавлен в корзину.');}
  function open(type,extra={}){trigger.current=document.activeElement;setSuccess('');setModal({type,...extra});}
  function close(){setModal(null);requestAnimationFrame(()=>trigger.current?.focus());}
  function finish(){if(modal.snapshot)setCart({});close();setNotice('');setSuccess(modal.snapshot?'Учебный заказ оформлен. Корзина очищена. Данные не отправлялись на сервер.':'Заявка заполнена. Данные не отправлялись на сервер.');}
  const props={onAdd:add,onOrder:title=>open('order',{title})};
  return <><Header page={page} count={count} onCart={()=>open('cart')}/><main>
    {page==='catalog.html'?<Catalog {...props}/>:page==='contacts.html'?<Contacts/>:id?<ProductPage id={id} {...props}/>:<Home {...props}/>}
    {success&&<p className="success-message" role="status" id="success-message">{success}</p>}<p className="cart__notice" role="status">{notice}</p>{storageFailed&&<p role="status">Корзина сохранится только до обновления страницы.</p>}
    </main><Footer/>
    {modal?.type==='cart'&&<Cart cart={cart} onChange={changeQuantity} onClear={()=>setCart({})} onClose={close} onCheckout={()=>{if(count)setModal({type:'order',snapshot:createOrderSnapshot(cart)});}}/>}
    {modal?.type==='order'&&<OrderForm order={modal} onClose={close} onSuccess={finish}/>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
