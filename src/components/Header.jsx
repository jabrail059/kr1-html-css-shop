import React from 'react';

export function Header({page,count,onCart}) {
  const links=[['index.html','Главная'],['catalog.html','Каталог'],['contacts.html','Контакты'],['index.html#advantages','Преимущества'],['index.html#popular','Популярные товары'],['index.html#contacts','Обратная связь'],['index.html#faq','FAQ']];
  return <header className="site-header"><div className="site-header__inner">
    <a className="site-header__logo" href="index.html">ShopProject</a>
    <nav className="site-nav" aria-label="Основная навигация"><ul className="site-nav__list">
      {links.map(([href,title])=>{const active=page===href||(page.startsWith('product-')&&href==='catalog.html');return <li className="site-nav__item" key={href}><a className={'site-nav__link'+(active?' site-nav__link--active':'')} href={href} aria-current={active?'page':undefined}>{title}</a></li>;})}
    </ul></nav>
    <button className="button button--secondary cart-open" type="button" onClick={onCart}>Корзина ({count})</button>
  </div></header>;
}
