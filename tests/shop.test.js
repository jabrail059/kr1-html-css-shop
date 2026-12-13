import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDiscount, calculateFinalPrice, total, normalizeCart, createOrderSnapshot, selectProducts, getProductStatus, byId } from '../src/data.js';
test('скидка',()=>{assert.equal(calculateDiscount(1000,20),200);assert.equal(calculateFinalPrice(1290,300/1290*100),990);});
test('поиск и категории',()=>{assert.deepEqual(selectProducts(' ЛАМПА ','all','default').map(p=>p.id),['lamp']);assert.equal(selectProducts('лампа','travel','default').length,0);assert.equal(selectProducts('','travel','default').length,2);});
test('сортировка',()=>{assert.equal(selectProducts('','all','asc')[0].id,'organizer');assert.equal(selectProducts('','all','desc')[0].id,'headphones');});
test('корзина',()=>{assert.deepEqual(normalizeCart({lamp:2,headphones:3,stand:-2,mug:100,wrong:1}),{lamp:2,mug:99});assert.equal(total({organizer:2,lamp:1}),4470);assert.deepEqual(normalizeCart(null),{});});
test('снимок заказа сохраняет цены и суммы по позициям',()=>{
 const cart={lamp:1,organizer:2};
 const snapshot=createOrderSnapshot(cart);
 assert.deepEqual(snapshot.items.map(({title,quantity,unitPriceCents,subtotalCents})=>({title,quantity,unitPriceCents,subtotalCents})),[
  {title:'Лампа «Фокус»',quantity:1,unitPriceCents:249000,subtotalCents:249000},
  {title:'Органайзер «Порядок»',quantity:2,unitPriceCents:99000,subtotalCents:198000}
 ]);
 assert.equal(snapshot.totalCents,447000);
 cart.organizer=3;
 assert.equal(snapshot.totalCents,447000);
 assert.deepEqual(createOrderSnapshot({headphones:2,unknown:1}),{items:[],totalCents:0});
});
test('наличие',()=>assert.equal(getProductStatus(byId('headphones')),'Нет в наличии'));
