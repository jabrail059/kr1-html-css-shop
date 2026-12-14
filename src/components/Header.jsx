import React from 'react';

export function Header({page,count,favoritesCount,comparisonCount,onCart}) {
  const links=[['index.html','Главная'],['catalog.html','Каталог'],['contacts.html','Контакты'],['index.html#advantages','Преимущества'],['index.html#popular','Популярные товары'],['index.html#contacts','Обратная связь'],['index.html#faq','FAQ']];
  return <header className="site-header"><div className="site-header__inner">
    <a className="site-header__logo" href="index.html">ShopProject</a>
    <nav className="site-nav" aria-label="Основная навигация"><ul className="site-nav__list">
      {links.map(([href,title])=>{const active=page===href||(page.startsWith('product-')&&href==='catalog.html');return <li className="site-nav__item" key={href}><a className={'site-nav__link'+(active?' site-nav__link--active':'')} href={href} aria-current={active?'page':undefined}>{title}</a></li>;})}
    </ul></nav>
    <div className="shop-header-actions"><a className="button button--secondary" href="catalog.html?favorites=1">Избранное ({favoritesCount})</a><a className="button button--secondary" href="catalog.html#comparison">Сравнение ({comparisonCount})</a><button className="button button--secondary cart-open" type="button" onClick={onCart}>Корзина ({count})</button><a className={'button '+(page==='account.html'?'button--primary':'button--secondary')} href="account.html" aria-current={page==='account.html'?'page':undefined}>Кабинет</a></div>
  </div></header>;
}
