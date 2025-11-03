"use strict";

import { useEffect, useState } from 'react';
import { fetchOrders } from './services';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders()
      .then(({ orders }) => setOrders(orders))
      .catch(err => setError(err?.error || 'Failed to load orders'));
  }, []);

  return (
    <div className="orders">
      <h2>Order History</h2>
      {error && <p className="status-error">{error}</p>}
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <ul className="orders-list">
          {orders.map(o => (
            <li key={o.id} className="order-item">
              <div className="order-summary">
                <span>#{o.id.slice(0, 8)}</span>
                <span>{new Date(o.createdAt).toLocaleString()}</span>
                <span>${o.total.toFixed(2)}</span>
              </div>
              <details>
                <summary>Details</summary>
                <ul>
                  {o.items.map((it, idx) => (
                    <li key={idx}>{it.name} x {it.count} @ ${it.price.toFixed(2)}</li>
                  ))}
                </ul>
                <div>Paid with {o.paymentMeta.cardBrand.toUpperCase()} •••• {o.paymentMeta.last4}</div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Orders;


