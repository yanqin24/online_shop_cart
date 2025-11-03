export const LOGIN_STATUS = {
  PENDING: 'pending',
  NOT_LOGGED_IN: 'notLoggedIn',
  IS_LOGGED_IN: 'loggedIn',
  ADMIN: 'admin'
};

export const SERVER = {
  AUTH_MISSING: 'auth-missing',
  AUTH_INSUFFICIENT: 'auth-insufficient',
  REQUIRED_USERNAME: 'required-username',
  REQUIRED_WORD: 'required-word',
  TASK_MISSING: 'noSuchId',
  USERNAME_EXISTS: 'username-exists',
  USER_NOT_FOUND: 'user-not-found',
};

export const CLIENT = {
  NETWORK_ERROR: 'networkError',
  NO_SESSION: 'noSession',
};

export const MESSAGE = {
  REGISTER_SUCCESSFULLY :'register-successfully',
}

export const MESSAGES = {
  [CLIENT.NETWORK_ERROR]: 'Trouble connecting to the network.  Please try again',
  [SERVER.AUTH_INSUFFICIENT]: 'The user "dog" does not have permission',
  [SERVER.REQUIRED_USERNAME]: 'Please enter a valid (letters and/or numbers) username',
  [SERVER.REQUIRED_WORD]: 'Please enter the word to add',
  [SERVER.USERNAME_EXISTS]: 'This username has already been registered',
  [SERVER.USER_NOT_FOUND]: 'This user has not been registered yet. Please register first.',
  [MESSAGE.REGISTER_SUCCESSFULLY]: 'This user has been registered successfully. Please click Login',
  default: 'Something went wrong.  Please try again',
};

export const PAGES = {
  LOGIN: 'login',
  PRODUCT_LIST: 'product-list',
  CART: 'cart',
  ADMIN: 'admin',
  CHECKOUT: 'checkout',
  ORDERS: 'orders',
};

