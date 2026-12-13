import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDiscount, calculateFinalPrice, total, normalizeCart, selectProducts, getProductStatus, byId } from '../src/data.js';
test('скидка',()=>{assert.equal(calculateDiscount(1000,20),200);assert.equal(calculateFinalPrice(1290,300/1290*100),990);});
test('поиск и категории',()=>{assert.deepEqual(selectProducts(' ЛАМПА ','all','default').map(p=>p.id),['lamp']);assert.equal(selectProducts('лампа','travel','default').length,0);assert.equal(selectProducts('','travel','default').length,2);});
test('сортировка',()=>{assert.equal(selectProducts('','all','asc')[0].id,'organizer');assert.equal(selectProducts('','all','desc')[0].id,'headphones');});
test('корзина',()=>{assert.deepEqual(normalizeCart({lamp:2,headphones:3,stand:-2,mug:100,wrong:1}),{lamp:2,mug:99});assert.equal(total({organizer:2,lamp:1}),4470);assert.deepEqual(normalizeCart(null),{});});
test('наличие',()=>assert.equal(getProductStatus(byId('headphones')),'Нет в наличии'));
