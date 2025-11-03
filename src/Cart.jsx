"use strict";

import { useState, useEffect } from 'react';
import { fetchProductList, fetchCart, fetchAddProductToCart } from './services';
import { PAGES } from './constants';
import './Cart.css';

function Cart({ username, onCartUpdate }) {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProductList()
      .then(data => {
        setProducts(data.productlist);
      })
      .catch(() => {
        setError('Failed to load products.');
      });

    fetchCart()
      .then(data => {
        setCartItems(data.cart);
      })
      .catch(() => {
        setError('Failed to load cart.');
      });
  }, []);

  function handleAddToCart(productId) {
    fetchAddProductToCart(productId, 1)
      .then(data => {
        setCartItems(data.cart);
        onCartUpdate();
      })
      .catch(err => {
        setError('Failed to update cart.');
      });
  }

  function handleRemoveOne(productId) {
    fetchAddProductToCart(productId, -1)
      .then(data => {
        setCartItems(data.cart);
        onCartUpdate();
      })
      .catch(() => {
        setError('Failed to update cart.');
      });
  }

function handleCheckout() {
    // Navigate to checkout page via hash
    window.history.pushState({ page: PAGES.CHECKOUT }, '', `#${PAGES.CHECKOUT}`);
    window.dispatchEvent(new PopStateEvent('popstate', { state: { page: PAGES.CHECKOUT } }));
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.count, 0);

  return (
    <div className="cart">
      <h2>{username}'s Cart</h2>

      {error && <p className="status-error">{error}</p>}

      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul className="cart-list">
          {cartItems.map(item => (
            <li key={item.id} className="cart-item">
              <img src={item.img} alt={item.name} className="cart-item-img" />
              <span className="cart-item-name">{item.name}</span>
              <span className="cart-item-price">${item.price.toFixed(2)}</span>
              <div className="cart-item-controls">
                <button onClick={() => handleRemoveOne(item.id)}>-</button>
                <span className="cart-item-count">{item.count}</span>
                <button onClick={() => handleAddToCart(item.id)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {cartItems.length > 0 && (
        <div className="cart-summary-row">
          <span className="cart-total">Total: ${totalPrice.toFixed(2)}</span>
          <button className="checkout-button" onClick={handleCheckout}>Checkout</button>
        </div>
      )}

      <hr />

      <h3>Recommened Products</h3>
      <ul className="cart-list">
        {products.map(product => (
          <li key={product.id} className="cart-item">
            <img src={product.img} alt={product.name} className="cart-item-img" />
            <span className="cart-item-name">{product.name}</span>
            <span className="cart-item-price">${product.price.toFixed(2)}</span>
            <button onClick={() => handleAddToCart(product.id)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Cart;
