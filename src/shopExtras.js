import { byId } from './data.js';

export function normalizeIds(value, limit = 6) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter(id => typeof id === 'string' && byId(id)))].slice(0, limit);
}

export function normalizeOrders(value) {
  if (!Array.isArray(value)) return [];
  return value.filter(order => order && typeof order.date === 'string' && !Number.isNaN(Date.parse(order.date)) &&
    Number.isSafeInteger(order.totalCents) && order.totalCents >= 0 && Array.isArray(order.items) && order.items.length > 0 &&
    order.items.every(item => item && typeof item.id === 'string' && byId(item.id) &&
      Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99 &&
      Number.isSafeInteger(item.unitPriceCents) && item.unitPriceCents >= 0 &&
      Number.isSafeInteger(item.subtotalCents) && item.subtotalCents === item.unitPriceCents * item.quantity))
    .slice(0, 20).map(order => ({
      date: order.date,
      totalCents: order.totalCents,
      items: order.items.map(item => ({id:item.id, quantity:item.quantity, unitPriceCents:item.unitPriceCents, subtotalCents:item.subtotalCents}))
    })).filter(order => order.totalCents === order.items.reduce((sum,item) => sum + item.subtotalCents, 0));
}

export function makeOrderRecord(snapshot, date = new Date()) {
  return normalizeOrders([{date:date.toISOString(), totalCents:snapshot.totalCents, items:snapshot.items}])[0];
}
