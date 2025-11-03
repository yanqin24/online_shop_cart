import { randomUUID as uuid } from 'crypto';

const ordersByUser = {};

function addOrder(username, { items, total, billing, paymentMeta }) {
  const id = 'ord_' + uuid();
  const createdAt = Date.now();
  const order = { id, username, createdAt, items, total, billing, paymentMeta };
  if (!ordersByUser[username]) {
    ordersByUser[username] = [];
  }
  ordersByUser[username].push(order);
  return order;
}

function listOrders(username) {
  const list = ordersByUser[username] || [];
  return [...list].sort((a, b) => b.createdAt - a.createdAt);
}

export default { addOrder, listOrders };


