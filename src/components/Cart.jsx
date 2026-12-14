import React from 'react';
import { byId, price, formatPrice, total } from '../data.js';
import { Modal } from './Modal.jsx';

export function Cart({cart,onChange,onClear,onClose,onCheckout}){
  const items=Object.entries(cart);
  return <Modal className="cart-dialog" label="cart-title" onClose={onClose}>
    <h2 id="cart-title">Корзина</h2>
    <ul className="cart__list">{items.length===0&&<li>Корзина пуста. Добавьте товар из каталога.</li>}{items.map(([id,n])=>{const p=byId(id);return <li key={id} className="cart__item"><span className="cart__name">{p.title} — {formatPrice(price(p))}</span><div className="cart__quantity"><button type="button" className="button button--secondary" data-cart-control={id+'-minus'} aria-label={'Уменьшить количество: '+p.title} onClick={()=>onChange(id,-1)}>−</button><span>{n} шт.</span><button type="button" className="button button--secondary" data-cart-control={id+'-plus'} aria-label={'Увеличить количество: '+p.title} disabled={n>=99} onClick={()=>onChange(id,1)}>+</button></div><button type="button" className="button button--secondary" aria-label={'Удалить: '+p.title} onClick={()=>onChange(id,-n)}>Удалить</button></li>;})}</ul>
    <p className="cart__total" role="status">Итого: {formatPrice(total(cart))}</p>
    <div className="cart__actions"><button type="button" className="button button--primary" disabled={!items.length} onClick={onCheckout}>Оформить заказ</button><button type="button" className="button button--secondary" disabled={!items.length} onClick={onClear}>Очистить корзину</button><button type="button" className="button button--secondary" onClick={onClose}>Закрыть корзину</button></div>
  </Modal>;
}
