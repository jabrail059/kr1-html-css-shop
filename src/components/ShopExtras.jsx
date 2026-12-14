import React from 'react';
import { byId, details, formatPrice, price } from '../data.js';

export function ProductExtras({product, favorite, compared, compareFull, onFavorite, onCompare}) {
  return <div className="product-extras">
    <button className="button button--secondary" type="button" aria-pressed={favorite} onClick={() => onFavorite(product.id)}>{favorite ? '★ В избранном' : '☆ В избранное'}</button>
    <button className="button button--secondary" type="button" aria-pressed={compared} disabled={!compared && compareFull} onClick={() => onCompare(product.id)}>{compared ? 'Убрать из сравнения' : 'Сравнить'}</button>
  </div>;
}

const characteristics = {
  lamp: {'Режимы освещения':'3', 'Цветовая температура':'3000–6000 К', 'Питание':'USB-C'},
  stand: {'Для ноутбуков':'До 16″', 'Угол наклона':'15–45°', 'Корпус':'Складной алюминиевый'},
  organizer: {'Отделения':'3', 'Размер':'28 × 14 см', 'Корпус':'Легко очищается'},
  mug: {'Объём':'450 мл', 'Крышка':'Герметичная', 'Сохранение тепла':'До 6 часов'},
  backpack: {'Объём':'18 л', 'Отделение для ноутбука':'До 15,6″', 'Ткань':'Водоотталкивающая'},
  headphones: {'Время работы':'До 24 часов', 'Зарядка':'USB-C', 'Амбушюры':'Мягкие'}
};

export function Comparison({ids, onRemove}) {
  const selected = ids.map(byId).filter(Boolean);
  const rows = [...new Set(selected.flatMap(p => Object.keys(characteristics[p.id] || {})))];
  return <section className="section shop-extras-section" id="comparison" aria-labelledby="comparison-title">
    <h2 className="section__title" id="comparison-title">Сравнение товаров ({selected.length}/3)</h2>
    {selected.length ? <div className="table-wrapper" tabIndex={0} role="region" aria-label="Сравнение товаров, таблица с прокруткой"><table className="product-table comparison-table"><thead><tr><th scope="col">Характеристика</th>{selected.map(p => <th scope="col" key={p.id}><a href={'product-'+p.id+'.html'}>{p.title}</a><br/><button className="button button--secondary" type="button" onClick={() => onRemove(p.id)} aria-label={'Убрать из сравнения: '+p.title}>Убрать</button></th>)}</tr></thead><tbody>
      <tr><th scope="row">Категория</th>{selected.map(p => <td key={p.id}>{details[p.id].categoryLabel}</td>)}</tr>
      <tr><th scope="row">Цена</th>{selected.map(p => <td key={p.id}>{formatPrice(price(p))}</td>)}</tr>
      <tr><th scope="row">Наличие</th>{selected.map(p => <td key={p.id}>{p.isAvailable?'В наличии':'Нет в наличии'}</td>)}</tr>
      {rows.map(label => <tr key={label}><th scope="row">{label}</th>{selected.map(p => <td key={p.id}>{characteristics[p.id]?.[label] || '—'}</td>)}</tr>)}
    </tbody></table></div> : <p>Выберите до трёх товаров в каталоге для сравнения характеристик.</p>}
  </section>;
}

export function RecentlyViewed({ids}) {
  return <section className="section shop-extras-section shop-history-card" id="recent" aria-labelledby="recent-title"><h2 className="section__title" id="recent-title">Недавно просмотренные</h2>
    {ids.length ? <ul className="shop-extras-list">{ids.map(id => <li key={id}><a href={'product-'+id+'.html'}>{byId(id).title}</a></li>)}</ul> : <p>Здесь появятся товары, страницы которых вы открывали.</p>}
  </section>;
}

export function OrderHistory({orders}) {
  return <section className="section shop-extras-section shop-history-card" id="orders" aria-labelledby="orders-title"><h2 className="section__title" id="orders-title">История заказов</h2>
    {orders.length ? <ol className="order-history">{orders.map((order,index) => <li key={order.date+'-'+index} className="order-history__item"><strong>{new Intl.DateTimeFormat('ru-RU', {dateStyle:'medium',timeStyle:'short'}).format(new Date(order.date))} — {formatPrice(order.totalCents/100)}</strong><ul>{order.items.map(item => <li key={item.id}>{byId(item.id).title} — {item.quantity} шт. × {formatPrice(item.unitPriceCents/100)}</li>)}</ul></li>)}</ol> : <p>Оформленных заказов пока нет.</p>}
  </section>;
}
