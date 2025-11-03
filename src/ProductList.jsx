"use strict";

import { useState, useEffect } from 'react';
import ProductItem from './ProductItem.jsx';
import {
  fetchCategories,
  fetchProducts,
  fetchAddProductToCart,
} from './services';
import './productList.css';

function ProductList({ onCartUpdate }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [pageSize] = useState(12);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories()
      .then(({ categories }) => setCategories(categories))
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchProducts({ category, page, pageSize })
      .then(({ products, total }) => {
        setProducts(products);
        setTotal(total);
      })
      .catch(() => setError('Failed to load products.'));
  }, [category, page, pageSize]);

  function handleAddToCart(productId) {

    fetchAddProductToCart(productId, 1)
      .then(data => {
        onCartUpdate();
      })
      .catch(err => {
        setError('Failed to update cart.');
      });
  }

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  function gotoPage(p) { setPage(Math.min(totalPages, Math.max(1, p))); }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="products-page">
      <div className="products-toolbar">
        <select value={category} onChange={e => { setPage(1); setCategory(e.target.value); }}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div className="pagination">
          <button disabled={page<=1} onClick={() => gotoPage(page-1)}>Prev</button>
          <span>{page} / {totalPages}</span>
          <button disabled={page>=totalPages} onClick={() => gotoPage(page+1)}>Next</button>
        </div>
      </div>
      <div className="products-list">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
