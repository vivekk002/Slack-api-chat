// Simple token storage for demo
const tokens = new Map();

function storeToken(userId, token) {
  tokens.set(userId, token);
}

function getToken(userId) {
  return tokens.get(userId);
}

module.exports = { storeToken, getToken };
