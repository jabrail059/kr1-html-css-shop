import React, { useEffect, useRef, useState } from 'react';
import { selectProducts } from '../data.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { Comparison } from '../components/ShopExtras.jsx';

const categories = [['all','Все категории'],['desk','Для рабочего стола'],['travel','В дорогу'],['audio','Аудио']];
const productCount = count => count%10===1&&count%100!==11?'товар':count%10>=2&&count%10<=4&&(count%100<12||count%100>14)?'товара':'товаров';
export function Catalog({onAdd,onOrder,favorites,comparison,onFavorite,onCompare}){
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState(()=>categories.some(([id])=>id===location.hash.slice(1))?location.hash.slice(1):'all');
  const [sort,setSort]=useState('default');
  const [favoritesOnly,setFavoritesOnly]=useState(()=>new URLSearchParams(location.search).get('favorites')==='1');
  const found=selectProducts(query,category,sort).filter(p=>!favoritesOnly||favorites.includes(p.id));
  const search=useRef(null);
  useEffect(()=>{const syncHash=()=>setCategory(categories.some(([id])=>id===location.hash.slice(1))?location.hash.slice(1):'all');window.addEventListener('hashchange',syncHash);return()=>window.removeEventListener('hashchange',syncHash);},[]);
  const chooseCategory=id=>{setCategory(id);const url=new URL(location.href);url.hash=id==='all'?'':id;history.replaceState(null,'',url);};
  const chooseFavorites=value=>{setFavoritesOnly(value);const url=new URL(location.href);if(value)url.searchParams.set('favorites','1');else url.searchParams.delete('favorites');history.replaceState(null,'',url);};
  const reset=()=>{setQuery('');chooseCategory('all');chooseFavorites(false);setSort('default');};
  return <>
    <nav className="breadcrumbs" aria-label="Хлебные крошки"><a className="breadcrumbs__link" href="index.html">Главная</a><span className="breadcrumbs__current" aria-current="page">Каталог</span></nav>
    <section className="section"><h1 className="section__title">Каталог товаров</h1><p className="section__description">Шесть товаров для удобного рабочего места, учёбы и поездок. Нажмите «Подробнее», чтобы открыть страницу товара.</p></section>
    <div className="catalog-layout">
      <aside className="catalog-filters"><h2 className="catalog-filters__title">Категории</h2><nav className="catalog-filters__nav" aria-label="Категории каталога"><ul className="catalog-filters__list">{categories.slice(1).map(([id,label])=><li key={id}><a className="catalog-filters__link" href={'#'+id} onClick={e=>{e.preventDefault();chooseCategory(id);search.current.focus();}}>{label}</a></li>)}</ul></nav></aside>
      <section className="catalog-products"><h2 className="catalog-products__title">Все товары <span className="catalog-products__count">{found.length} {productCount(found.length)}</span></h2>
      <form className="catalog-controls" role="search" aria-label="Поиск и фильтры каталога" onSubmit={e=>e.preventDefault()}>
        <label>Поиск по названию<input ref={search} id="catalog-search" type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label>
        <label>Категория<select id="catalog-category" value={category} onChange={e=>chooseCategory(e.target.value)}>{categories.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
        <label>Сортировка<select id="catalog-sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">По умолчанию</option><option value="asc">Сначала дешевле</option><option value="desc">Сначала дороже</option></select></label>
        <label className="catalog-controls__checkbox"><input id="catalog-favorites" type="checkbox" checked={favoritesOnly} onChange={e=>chooseFavorites(e.target.checked)}/> Только избранное</label>
        <button className="button button--secondary" type="button" onClick={reset}>Сбросить</button>
      </form><p role="status">{found.length?'Найдено товаров: '+found.length:'Товары не найдены. Измените поиск или сбросьте фильтры.'}</p>
      <div className="products-grid" id="catalog-results">{found.map(product=><ProductCard key={product.id} product={product} onAdd={onAdd} onOrder={onOrder} favorites={favorites} comparison={comparison} onFavorite={onFavorite} onCompare={onCompare}/>)}</div></section>
    </div>
    <Comparison ids={comparison} onRemove={onCompare}/>
  </>;
}
