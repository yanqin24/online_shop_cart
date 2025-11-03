import express from 'express';
import cookieParser from 'cookie-parser';
import sessions from './sessions.js';
import userlist from './userlist.js';
import cart from './cart.js';
import productModel from './product-model.js';
import orders from './orders.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cookieParser());
app.use(express.static('./dist'));
app.use(express.json());

app.get('/api/session', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }
  res.json({ username });
});

app.post('/api/register', (req, res) => {
  const { username } = req.body;

  if (!userlist.isValid(username)) {
    res.status(400).json({ error: 'required-username' });
    return;
  }

  if (username === 'dog') {
    res.status(403).json({ error: 'auth-insufficient' });
    return;
  }

  if (userlist.checkIfUserRegistered(username)) {
    res.status(409).json({ error: 'username-exists' });
    return;

  } else {
    userlist.registerUser(username);
    res.status(200).json({ msg: 'register-successfully' });
    return;
  }
});

app.post('/api/login', (req, res) => {
  const { username } = req.body;

  if (!userlist.isValid(username)) {
    res.status(400).json({ error: 'required-username' });
    return;
  }

  if (username === 'dog') {
    res.status(403).json({ error: 'auth-insufficient' });
    return;
  }

  if (userlist.checkIfUserRegistered(username)) {

    const sid = sessions.addSession(username);

    res.cookie('sid', sid, { httpOnly: true });


    if (username === 'admin') {
      res.status(200).json({ msg: 'admin' });
      return;
    }


    res.status(200).json({ msg: 'login successfully' });
    return;

  } else {

    res.status(401).json({ error: 'user-not-found' });
    return;
  }
});

app.delete('/api/session', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (sid) {
    res.clearCookie('sid');
  }

  if (username) {
    sessions.deleteSession(sid);
  }

  res.json({ username });
});

app.get('/api/productlist', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const productlist = productModel.getProducts();

  res.json({ productlist });
});

// New: categories for filtering
app.get('/api/categories', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }
  res.json({ categories: productModel.getCategories() });
});

// New: products with pagination and category filter
app.get('/api/products', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }
  const { category = 'All', page = '1', pageSize = '12' } = req.query;
  const result = productModel.queryProducts({ category, page: Number(page), pageSize: Number(pageSize) });
  res.json(result);
});

app.post('/api/addproduct', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { productName, productPrice } = req.body;

  const isValidName = typeof productName === 'string' &&
                      /^[a-zA-Z0-9 ]+$/.test(productName) &&
                      productName.trim().length > 0 &&
                      productName.length <= 50;

  const isValidPrice = /^\d+(\.\d{1,2})?$/.test(productPrice);

  if (!isValidName || !isValidPrice) {
    res.status(400).json({ error: 'invalid-product-input' });
    return;
  }

  productModel.addProduct(productName.trim(), Number(productPrice));
  const productlist = productModel.getProducts();

  res.json({ productlist });
});


app.post('/api/add-product-to-cart', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }
  const { productId, count } = req.body;

  if (!productId || typeof count !== 'number') {
    res.status(400).json({ error: 'invalid-input' });
    return;
  }

  cart.addToCart(username, productId, count);

  const allProducts = productModel.getProducts();
  const userCart = cart.getCart(username);

  const detailedCart = userCart.map(item => {
    const product = allProducts.find(p => p.id === item.id);
    return {
      ...product,
      count: item.count
    };
  });

  res.json({ cart: detailedCart });
});

app.get('/api/getcart', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const allProducts = productModel.getProducts();
  const userCart = cart.getCart(username);

  const detailedCart = userCart.map(item => {
    const product = allProducts.find(p => p.id === item.id);
    return {
      ...product,
      count: item.count
    };
  });

  res.json({ cart: detailedCart });
});

app.delete('/api/clearcart', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  cart.clearCart(username);

  res.json({ cart: [] });
});

// Utilities for payment validation
function luhnCheck(cardNumber) {
  const sanitized = String(cardNumber).replace(/\s|-/g, '');
  if (!/^[0-9]{12,19}$/.test(sanitized)) return false;
  let sum = 0; let shouldDouble = false;
  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = Number(sanitized[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function detectCardBrand(num) {
  const n = String(num).replace(/\s|-/g, '');
  if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(n)) return 'visa';
  if (/^5[1-5][0-9]{14}$/.test(n)) return 'mastercard';
  if (/^3[47][0-9]{13}$/.test(n)) return 'amex';
  if (/^6(?:011|5[0-9]{2})[0-9]{12}$/.test(n)) return 'discover';
  return 'card';
}

function isFutureExpiry(expiry) {
  // MM/YY
  if (!/^\d{2}\/\d{2}$/.test(expiry)) return false;
  const [mmStr, yyStr] = expiry.split('/');
  const mm = Number(mmStr); const yy = Number(yyStr);
  if (mm < 1 || mm > 12) return false;
  const now = new Date();
  const year = 2000 + yy;
  const exp = new Date(year, mm, 0, 23, 59, 59, 999);
  return exp.getTime() >= now.getTime();
}

// New: checkout to create order and clear cart
app.post('/api/checkout', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { cardNumber, expiry, cvv, name, email, phone, address } = req.body || {};
  const userCart = cart.getCart(username) || [];
  const allProducts = productModel.getProducts();
  if (!userCart.length) {
    res.status(400).json({ error: 'cart-empty' });
    return;
  }

  // Basic validations
  if (!name || typeof name !== 'string' || name.length > 100) {
    res.status(400).json({ error: 'invalid-payment-info' });
    return;
  }
  if (!luhnCheck(cardNumber)) {
    res.status(400).json({ error: 'invalid-payment-info' });
    return;
  }
  if (!isFutureExpiry(expiry)) {
    res.status(400).json({ error: 'invalid-payment-info' });
    return;
  }
  if (!/^[0-9]{3,4}$/.test(String(cvv || ''))) {
    res.status(400).json({ error: 'invalid-payment-info' });
    return;
  }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    res.status(400).json({ error: 'invalid-address' });
    return;
  }
  if (!phone || String(phone).length < 7 || String(phone).length > 20) {
    res.status(400).json({ error: 'invalid-address' });
    return;
  }
  const { street, city, state, zip, country } = address || {};
  if (!street || !city || !state || !zip || !country) {
    res.status(400).json({ error: 'invalid-address' });
    return;
  }

  const detailedItems = userCart.map(item => {
    const product = allProducts.find(p => p.id === item.id) || {};
    return { id: item.id, name: product.name, price: product.price, count: item.count };
  });
  const total = detailedItems.reduce((sum, it) => sum + it.price * it.count, 0);
  const brand = detectCardBrand(cardNumber);
  const last4 = String(cardNumber).replace(/\s|-/g, '').slice(-4);

  const order = orders.addOrder(username, {
    items: detailedItems,
    total: Number(total.toFixed(2)),
    billing: {
      name,
      email,
      phone: String(phone),
      address: { street, city, state, zip, country }
    },
    paymentMeta: { cardBrand: brand, last4 }
  });

  cart.clearCart(username);
  res.json({ order });
});

// New: list orders for current user
app.get('/api/orders', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !userlist.isValid(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }
  const list = orders.listOrders(username);
  res.json({ orders: list });
});


app.listen(PORT, () => console.log(`http://localhost:${PORT}`));

