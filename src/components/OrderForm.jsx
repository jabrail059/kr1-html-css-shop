import React from 'react';
import { formatPrice } from '../data.js';
import { Modal } from './Modal.jsx';

export function OrderForm({order,onClose,onSuccess}){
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
