"use strict";
import { useState, useEffect } from 'react';

import './App.css';
import './login.css';
import './controls.css';

import {
  LOGIN_STATUS,
  SERVER,
  PAGES,
} from './constants';
import {
  fetchSession,
  fetchLogin,
  fetchLogout,
  fetchRegister,
  fetchCart,
} from './services';

import LoginForm from './LoginForm';
import Loading from './Loading';
import Controls from './Controls';
import Status from './Status';
import ProductList from './ProductList';
import Cart from './Cart';
import ADMIN from './Admin';
import Checkout from './Checkout';
import Orders from './Orders';

function App() {

  const [message, setMessage] = useState('');
  const [username, setUsername] = useState('');
  const [loginStatus, setLoginStatus] = useState(LOGIN_STATUS.PENDING);
  const [currentPage, setCurrentPage] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  function onLogin(username) {
    setMessage('');
    fetchLogin(username)
      .then((data) => {
        setUsername(username);

        if (username === 'admin' && data.msg === 'admin') {
          // admin login successfully
          setLoginStatus(LOGIN_STATUS.ADMIN);
          navigateTo(PAGES.ADMIN);
        } else {
          setLoginStatus(LOGIN_STATUS.IS_LOGGED_IN);
          navigateTo(PAGES.PRODUCT_LIST);
        }
      })
      .catch(err => {
        setMessage(err?.error || 'ERROR');
      });
  }

  function onRegister(username) {
    setMessage('');
    fetchRegister(username)
      .then((response) => {
        setMessage(response.msg);
      })
      .catch(err => {
        setMessage(err?.error || 'ERROR');
      });
  }

  function onLogout() {
    setMessage('');

    fetchLogout()
      .then((response) => {
        setUsername('');
        setLoginStatus(LOGIN_STATUS.NOT_LOGGED_IN);
        navigateTo(PAGES.LOGIN);
      })
      .catch(err => {
        setMessage(err?.error || 'ERROR');
      });
  }

  function checkForSession() {
    fetchSession()
      .then(session => {
        setUsername(session.username);

        if (session.username === 'admin') {
          setLoginStatus(LOGIN_STATUS.ADMIN);
        } else {
          setLoginStatus(LOGIN_STATUS.IS_LOGGED_IN);
        }
      })
      .catch(err => {
        if (err?.error === SERVER.AUTH_MISSING) {
          setLoginStatus(LOGIN_STATUS.NOT_LOGGED_IN);
          navigateTo(PAGES.LOGIN);
          return;
        }
        setMessage(err?.error || 'ERROR');
      })
  }

  function navigateTo(page) {
    if (currentPage !== page) {
      setCurrentPage(page);
      window.history.pushState({ page }, '', `#${page}`);
    }
  }

  function updateCartCount() {
    fetchCart()
      .then(data => {
        const count = data.cart.length;
        setCartCount(count);
      })
      .catch(() => setCartCount(0));
  }

  useEffect(
    () => {
      checkForSession();

      updateCartCount();

      const hash = window.location.hash.slice(1); 
      if (Object.values(PAGES).includes(hash)) {
        setCurrentPage(hash);
      }

      const onPopState = (e) => {
        const newPage = e.state?.page || PAGES.PRODUCT_LIST;
        setCurrentPage(newPage);
      };

      window.addEventListener('popstate', onPopState);

      return () => {
        window.removeEventListener('popstate', onPopState);
      };
    },
    []
  );

  return (
    <div className="app">
      <main className="main">
        {message && <Status msg={message} />}
        {loginStatus === LOGIN_STATUS.PENDING && <Loading className="login-waiting">Loading user...</Loading>}
        {loginStatus === LOGIN_STATUS.NOT_LOGGED_IN && <LoginForm onLogin={onLogin} onRegister={onRegister} />}
        {loginStatus === LOGIN_STATUS.ADMIN && (
          <div className="content">
            <Controls onLogout={onLogout} onNavigateTo={navigateTo} loginStatus={loginStatus} cartCount={cartCount} />
            <h1 className='hello-text'>Hello, {username}</h1>
            <ADMIN />
          </div>
        )}
        {loginStatus === LOGIN_STATUS.IS_LOGGED_IN && (currentPage === PAGES.PRODUCT_LIST || currentPage === PAGES.LOGIN || currentPage === null) && (
          <div className="content">
            <Controls onLogout={onLogout} onNavigateTo={navigateTo} loginStatus={loginStatus} cartCount={cartCount} />
            <h1 className='hello-text'>Hello, {username}</h1>
            <ProductList onCartUpdate={updateCartCount} />
          </div>
        )}
        {loginStatus === LOGIN_STATUS.IS_LOGGED_IN && currentPage === PAGES.CART && (
          <div className="content">
            <Controls onLogout={onLogout} onNavigateTo={navigateTo} loginStatus={loginStatus} cartCount={cartCount} />
            <h1 className='hello-text'>Hello, {username}</h1>
            <Cart username={username} onCartUpdate={updateCartCount} />
          </div>
        )}
        {loginStatus === LOGIN_STATUS.IS_LOGGED_IN && currentPage === PAGES.CHECKOUT && (
          <div className="content">
            <Controls onLogout={onLogout} onNavigateTo={navigateTo} loginStatus={loginStatus} cartCount={cartCount} />
            <h1 className='hello-text'>Hello, {username}</h1>
            <Checkout onSuccess={() => navigateTo(PAGES.ORDERS)} onError={() => {}} />
          </div>
        )}
        {loginStatus === LOGIN_STATUS.IS_LOGGED_IN && currentPage === PAGES.ORDERS && (
          <div className="content">
            <Controls onLogout={onLogout} onNavigateTo={navigateTo} loginStatus={loginStatus} cartCount={cartCount} />
            <h1 className='hello-text'>Hello, {username}</h1>
            <Orders />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
