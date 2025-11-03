"use strict";

import { useState, useEffect } from 'react';
import {
  fetchAddProduct,
  fetchProductList
} from './services';
import './Admin.css';

function Admin() {
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  function isValidProductName(name) {
    return /^[a-zA-Z0-9 ]+$/.test(name);
  }

  function isValidPrice(price) {
    return /^\d+(\.\d{1,2})?$/.test(price);
  }

  function handleAddProduct(e) {
    e.preventDefault();
    setError('');

    if (!productName || !productPrice) {
      setError('Both name and price are required.');
      return;
    }

    if (!isValidProductName(productName)) {
      setError('Product name can only contain letters, numbers, and spaces.');
      return;
    }

    if (!isValidPrice(productPrice)) {
      setError('Price must be a positive number (up to 2 decimal places).');
      return;
    }

    fetchAddProduct(productName, productPrice)
      .then(data => {
        setProducts(data.productlist);
        setProductName('');
        setProductPrice('');
      })
      .catch((err) => {
        setError("Failed to add product.");
      });
  }

  useEffect(() => {
    fetchProductList()
      .then(data => {
        setProducts(data.productlist);
      })
      .catch((err) => {
        setError("Failed to load products.");
      });
  }, []);

  return (
    <div className="admin">
      <h2>Admin Panel - Add Product</h2>
      <form onSubmit={handleAddProduct} className="admin-form">
        <input
          type="text"
          placeholder="Product name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          step="0.01"
          value={productPrice}
          onChange={(e) => setProductPrice(e.target.value)}
        />
        <button type="submit">Add Product</button>
      </form>
      {error && <p className="admin-error">{error}</p>}

      <h3>Current Products</h3>
      <ul className="admin-list">
        {products.map(product => (
          <li key={product.id} className="admin-item">
            <img src={product.img} alt={product.name} className="admin-item-img" />
            <span>{product.name} - ${product.price.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;
