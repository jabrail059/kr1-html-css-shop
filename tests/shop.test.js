import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDiscount, calculateFinalPrice, total, normalizeCart, createOrderSnapshot, selectProducts, getProductStatus, byId } from '../src/data.js';
import { normalizeIds, normalizeOrders, makeOrderRecord } from '../src/shopExtras.js';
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
test('избранное и сравнение отбрасывают повреждённые идентификаторы',()=>{
 assert.deepEqual(normalizeIds(['lamp','unknown','lamp','stand'],3),['lamp','stand']);
 assert.deepEqual(normalizeIds('lamp'),[]);
 assert.deepEqual(normalizeIds(['lamp','stand','mug','backpack'],3),['lamp','stand','mug']);
});
test('история заказа сохраняет только состав, сумму и дату',()=>{
 const snapshot=createOrderSnapshot({lamp:1,organizer:2});
 const record=makeOrderRecord(snapshot,new Date('2026-12-14T10:00:00.000Z'));
 assert.equal(record.totalCents,447000);
 assert.equal(record.date,'2026-12-14T10:00:00.000Z');
 assert.deepEqual(record.items.map(item=>item.id),['lamp','organizer']);
 const restored=normalizeOrders([{...record,name:'Иван',email:'private@example.com',items:record.items.map(item=>({...item,phone:'+7 900 000-00-00'}))}]);
 assert.deepEqual(restored,[record]);
 assert.deepEqual(normalizeOrders([{...record,totalCents:1},null]),[]);
});
