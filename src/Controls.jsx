"use strict";

import { PAGES, LOGIN_STATUS } from "./constants";

function Controls({ onLogout, onNavigateTo, loginStatus, cartCount }) {
  return (
    <div className="controls">
      <button onClick={onLogout} className="controls-logout">Logout</button>
      {loginStatus !== LOGIN_STATUS.ADMIN && (
        <div className="controls-right">
          <button onClick={() => onNavigateTo(PAGES.PRODUCT_LIST)} className="button-view-products">
            View Product List
          </button>
          <button onClick={() => onNavigateTo(PAGES.CART)} className="button-view-cart">
            View Cart{cartCount > 0 ? ` (${cartCount})` : ''}
          </button>
          <button onClick={() => onNavigateTo(PAGES.ORDERS)} className="button-view-orders">
            Orders
          </button>
        </div>
      )}
    </div>
  );
}


export default Controls;
