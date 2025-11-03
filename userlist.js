const users = ['admin'];

function registerUser(username) {
  users.push(username);
}

function checkIfUserRegistered(username) {
  return users.includes(username);
}

function isValid(username) {
  let isValid = true;
  isValid = !!username && username.trim();
  isValid = isValid && username.match(/^[A-Za-z0-9_]+$/);
  return isValid;
}

export default {
  isValid,
  registerUser,
  checkIfUserRegistered,
};
