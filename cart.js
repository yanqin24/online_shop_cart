const carts = {}; 

function getCart(username) {
  return carts[username] || [];
}

function addToCart(username, productId, count = 1) {
  if (!carts[username]) {
    carts[username] = [];
  }

  const existing = carts[username].find(item => item.id === productId);
  if (existing) {
    existing.count += count;
    if (existing.count == 0) {
      removeFromCart(username, productId);
    }
  } else {
    carts[username].push({ id: productId, count });
  }
}

function removeFromCart(username, productId) {
  if (!carts[username]) return;
  carts[username] = carts[username].filter(item => item.id !== productId);
}

function clearCart(username) {
  carts[username] = [];
}

export default {
  getCart,
  addToCart,
  removeFromCart,
  clearCart,
};

