import React, { useEffect, useRef, useState } from 'react';
import { selectProducts } from '../data.js';
import { ProductCard } from '../components/ProductCard.jsx';

const categories = [['all','Все категории'],['desk','Для рабочего стола'],['travel','В дорогу'],['audio','Аудио']];
export function Catalog({onAdd,onOrder}){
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
