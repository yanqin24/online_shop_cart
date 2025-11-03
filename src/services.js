export function fetchSession() {
  return fetch('/api/session', {
    method: 'GET',
  })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.json()
        .catch(error => Promise.reject({ error }))
        .then(err => Promise.reject(err));
    });
}

export function fetchLogout() {
  return fetch('/api/session', {
    method: 'DELETE',
  })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.json()
        .catch(error => Promise.reject({ error }))
        .then(err => Promise.reject(err));
    });
}

export function fetchLogin(username) {
  return fetch('/api/login', {
    method: 'POST',
    headers: new Headers({
      'content-type': 'application/json'
    }),
    body: JSON.stringify({ username }),
  })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.json()
        .catch(error => Promise.reject({ error }))
        .then(err => Promise.reject(err));
    });
}

export function fetchRegister(username) {
  return fetch('/api/register', {
    method: 'POST',
    headers: new Headers({
      'content-type': 'application/json'
    }),
    body: JSON.stringify({ username }),
  })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.json()
        .catch(error => Promise.reject({ error }))
        .then(err => Promise.reject(err));
    });
}

export function fetchProductList() {
  return fetch('/api/productlist', {
    method: 'GET',
  })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.json()
        .catch(error => Promise.reject({ error }))
        .then(err => Promise.reject(err));
    });
}

export function fetchCategories() {
  return fetch('/api/categories', { method: 'GET' })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(res => res.ok ? res.json() : res.json().then(err => Promise.reject(err)));
}

export function fetchProducts({ category = 'All', page = 1, pageSize = 12 } = {}) {
  const params = new URLSearchParams({ category, page: String(page), pageSize: String(pageSize) });
  return fetch(`/api/products?${params.toString()}`, { method: 'GET' })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(res => res.ok ? res.json() : res.json().then(err => Promise.reject(err)));
}

export function fetchAddProduct(productName, productPrice) {
  return fetch('/api/addproduct', {
    method: 'POST',
    headers: new Headers({
      'content-type': 'application/json',
    }),
    body: JSON.stringify({ productName, productPrice }),
  })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.json()
        .catch(error => Promise.reject({ error }))
        .then(err => Promise.reject(err));
    });
}

export function fetchAddProductToCart(productId, count) {
  return fetch('/api/add-product-to-cart', {
    method: 'POST',
    headers: new Headers({
      'content-type': 'application/json',
    }),
    body: JSON.stringify({ productId, count }),
  })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.json()
        .catch(error => Promise.reject({ error }))
        .then(err => Promise.reject(err));
    });
}

export function fetchCart() {
  return fetch('/api/getcart', {
    method: 'GET',
  })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.json()
        .catch(error => Promise.reject({ error }))
        .then(err => Promise.reject(err));
    });
}

export function fetchClearCart() {
  return fetch('/api/clearcart', {
    method: 'DELETE',
  })
  .catch(() => Promise.reject({ error: 'networkError' }))
  .then(res => {
    if (res.ok) return res.json();
    return res.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}

export function postCheckout(payload) {
  return fetch('/api/checkout', {
    method: 'POST',
    headers: new Headers({ 'content-type': 'application/json' }),
    body: JSON.stringify(payload),
  })
  .catch(() => Promise.reject({ error: 'networkError' }))
  .then(res => res.ok ? res.json() : res.json().then(err => Promise.reject(err)));
}

export function fetchOrders() {
  return fetch('/api/orders', { method: 'GET' })
    .catch(() => Promise.reject({ error: 'networkError' }))
    .then(res => res.ok ? res.json() : res.json().then(err => Promise.reject(err)));
}
