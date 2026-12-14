import React from 'react';
import { details, price, formatPrice } from '../data.js';
import { ProductExtras } from './ShopExtras.jsx';

export function AddButton({product,onAdd}){return <button className="button button--secondary" type="button" data-cart-add={product.id} disabled={!product.isAvailable} aria-label={'В корзину: '+product.title} onClick={()=>onAdd(product.id)}>В корзину</button>;}
export function ProductCard({product,home=false,onAdd,onOrder,favorites=[],comparison=[],onFavorite,onCompare}){
  const info=details[product.id], image=info.image;
  return <article className={['product-card',info.modifier].filter(Boolean).join(' ')} id={home?'product-'+product.id:undefined} data-product-id={product.id}>
    <div className="product-card__media"><picture><source type="image/webp" srcSet={image.webp} sizes={image.sizes}/><img className="product-card__image" src={image.src} srcSet={image.srcSet} sizes={image.sizes} alt={image.alt} width={image.width} height={image.height} decoding="async" loading="lazy"/></picture>{info.badge&&<span className={info.badgeClass}>{info.badge}</span>}</div>
    <p className="product-card__category">{info.categoryLabel}</p><h3 className="product-card__title">{product.title}</h3>
    <p className="product-card__description">{info.description}</p>
    {home&&info.features.length>0&&<ul className="product-card__features">{info.features.map(text=><li key={text}>{text}</li>)}</ul>}
    <p className={'product-card__availability'+(!product.isAvailable?' product-card__availability--unavailable':'')}>{product.isAvailable?'В наличии':'Нет в наличии'}</p>
    <p className="product-card__price">{product.discountPercent>0&&<><del className="product-card__old-price">{formatPrice(product.price)}</del>{' '}</>}{formatPrice(price(product))}</p>
    <div className="product-card__controls">
      <div className="product-card__primary"><a className="button button--secondary" href={'product-'+product.id+'.html'}>Подробнее</a>{(home||!product.isAvailable)&&<button className="button button--primary" type="button" disabled={!product.isAvailable} onClick={()=>onOrder(product.title)}>Заказать</button>}</div>
      <AddButton product={product} onAdd={onAdd}/>
      <ProductExtras product={product} favorite={favorites.includes(product.id)} compared={comparison.includes(product.id)} compareFull={comparison.length>=3} onFavorite={onFavorite} onCompare={onCompare}/>
    </div>
  </article>;
}
