import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { products, byId, normalizeCart, createOrderSnapshot, createProductSummary } from './data.js';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { Cart } from './components/Cart.jsx';
import { OrderForm } from './components/OrderForm.jsx';
import { Home } from './pages/Home.jsx';
import { Catalog } from './pages/Catalog.jsx';
import { Contacts } from './pages/Contacts.jsx';
import { ProductPage } from './pages/ProductPage.jsx';
import { Account } from './pages/Account.jsx';
import { normalizeIds, normalizeOrders, makeOrderRecord } from './shopExtras.js';
import '../css/style.css';
import '../css/responsive.css';

const key = 'shopproject-cart-v1';
const favoritesKey = 'shopproject-favorites-v1';
const comparisonKey = 'shopproject-comparison-v1';
const recentKey = 'shopproject-recent-v1';
const ordersKey = 'shopproject-orders-v1';

function readCart(){try{return normalizeCart(JSON.parse(localStorage.getItem(key)));}catch{return {};}}
function readStored(name, normalize){try{return normalize(JSON.parse(localStorage.getItem(name)));}catch{return normalize(null);}}
function App(){
  const page=location.pathname.split('/').pop()||'index.html', id=page.match(/^product-(.+)\.html$/)?.[1];
  const [cart,setCart]=useState(readCart);
  const [favorites,setFavorites]=useState(()=>readStored(favoritesKey,value=>normalizeIds(value)));
  const [comparison,setComparison]=useState(()=>readStored(comparisonKey,value=>normalizeIds(value,3)));
  const [recent,setRecent]=useState(()=>readStored(recentKey,value=>normalizeIds(value)));
  const [orders,setOrders]=useState(()=>readStored(ordersKey,normalizeOrders));
  const [modal,setModal]=useState(null);
  const [notice,setNotice]=useState('');
  const [success,setSuccess]=useState('');
  const [storageFailed,setStorageFailed]=useState(false);
  const trigger=useRef(null);
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(cart));}catch{setStorageFailed(true);}},[cart]);
  useEffect(()=>{for(const [name,value] of [[favoritesKey,favorites],[comparisonKey,comparison],[recentKey,recent],[ordersKey,orders]])try{localStorage.setItem(name,JSON.stringify(value));}catch{setStorageFailed(true);}},[favorites,comparison,recent,orders]);
  useEffect(()=>{if(id&&byId(id))setRecent(previous=>[id,...previous.filter(item=>item!==id)].slice(0,6));},[id]);
  useEffect(()=>{console.table(products);products.forEach(p=>console.log(createProductSummary(p)));if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());},[]);
  function changeQuantity(id,delta){if(!byId(id)?.isAvailable)return;setCart(prev=>{const next={...prev};const n=Math.min(99,(next[id]||0)+delta);if(n>0)next[id]=n;else delete next[id];return next;});}
  function add(id){changeQuantity(id,1);setNotice(byId(id).title+' добавлен в корзину.');}
  function open(type,extra={}){trigger.current=document.activeElement;setSuccess('');setModal({type,...extra});}
  function close(){setModal(null);requestAnimationFrame(()=>trigger.current?.focus());}
  function finish(){if(modal.snapshot){const record=makeOrderRecord(modal.snapshot);if(record)setOrders(previous=>[record,...previous].slice(0,20));setCart({});}close();setNotice('');setSuccess(modal.snapshot?'Учебный заказ оформлен. Корзина очищена. Данные не отправлялись на сервер.':'Заявка заполнена. Данные не отправлялись на сервер.');}
  function toggleFavorite(productId){setFavorites(previous=>previous.includes(productId)?previous.filter(item=>item!==productId):[productId,...previous]);}
  function toggleComparison(productId){if(!comparison.includes(productId)&&comparison.length>=3){setNotice('Можно сравнить не более трёх товаров. Сначала уберите один из сравнения.');return;}setComparison(previous=>previous.includes(productId)?previous.filter(item=>item!==productId):[...previous,productId]);setNotice('');}
  const props={onAdd:add,onOrder:title=>open('order',{title}),favorites,comparison,onFavorite:toggleFavorite,onCompare:toggleComparison};
  return <><Header page={page} count={count} favoritesCount={favorites.length} comparisonCount={comparison.length} onCart={()=>open('cart')}/><main>
    {page==='catalog.html'?<Catalog {...props}/>:page==='account.html'?<Account {...props} cart={cart} onCart={()=>open('cart')} recent={recent} orders={orders}/>:page==='contacts.html'?<Contacts/>:id?<ProductPage id={id} {...props}/>:<Home {...props} recent={recent} orders={orders}/>}
    {success&&<p className="success-message" role="status" id="success-message">{success}</p>}<p className="cart__notice" role="status">{notice}</p>{storageFailed&&<p role="status">Изменения сохранятся только до обновления страницы: хранилище браузера недоступно.</p>}
    </main><Footer/>
    {modal?.type==='cart'&&<Cart cart={cart} onChange={changeQuantity} onClear={()=>setCart({})} onClose={close} onCheckout={()=>{if(count)setModal({type:'order',snapshot:createOrderSnapshot(cart)});}}/>}
    {modal?.type==='order'&&<OrderForm order={modal} onClose={close} onSuccess={finish}/>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
