const jwt = require('jsonwebtoken');
const config = require('./config');
const { InvariantError } = require('./errors');

const TokenManager = {
  generateAccessToken: (payload) => jwt.sign(payload, config.jwt.accessTokenKey, { expiresIn: config.jwt.accessTokenAge }),
  generateRefreshToken: (payload) => jwt.sign(payload, config.jwt.refreshTokenKey),
  verifyRefreshToken: (refreshToken) => {
    try {
      return jwt.verify(refreshToken, config.jwt.refreshTokenKey);
    } catch (error) {
      throw new InvariantError('Refresh token tidak valid');
    }
  },
};

module.exports = TokenManager;
