const { expressjwt: expressJwt } = require('express-jwt');

function authJwt() {
  const api = process.env.API_URL; // مثال: /api/v1

  return expressJwt({

    secret: process.env.secret,
    algorithms: ['HS256'],
    isRevoked:isRevoked
  }).unless({
    path: [
      { url: new RegExp(`${api}/products(.*)`), methods: ['GET', 'OPTIONS'] },
      { url: new RegExp(`${api}/categories(.*)`), methods: ['GET', 'OPTIONS'] },
      `${api}/users/login`,
      `${api}/users/register`,
    ],
  });
}

async function isRevoked(req, payload, done) {
  if (!payload.isAdmin) {
return false
  }
  return true
};

module.exports = authJwt; 
