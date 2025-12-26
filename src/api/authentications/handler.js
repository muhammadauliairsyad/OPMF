const bcrypt = require('bcrypt');
const TokenManager = require('../../utils/tokenize');
const { AuthenticationError } = require('../../utils/errors');

class AuthenticationsHandler {
  constructor(usersService, authenticationsService, validator) {
    this._usersService = usersService;
    this._authenticationsService = authenticationsService;
    this._validator = validator;
  }

  async postAuthenticationHandler(request, h) {
    this._validator.validatePostAuthenticationPayload(request.payload);
    const { username, password } = request.payload;
    const user = await this._usersService.getUserByUsername(username);
    if (!user) {
      throw new AuthenticationError('Kredensial yang Anda berikan salah');
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new AuthenticationError('Kredensial yang Anda berikan salah');
    }

    const accessToken = TokenManager.generateAccessToken({ id: user.id, username: user.username });
    const refreshToken = TokenManager.generateRefreshToken({ id: user.id, username: user.username });
    await this._authenticationsService.addRefreshToken(refreshToken);

    const response = h.response({
      status: 'success',
      data: {
        accessToken,
        refreshToken,
      },
    });
    response.code(201);
    return response;
  }

  async putAuthenticationHandler(request) {
    this._validator.validatePutAuthenticationPayload(request.payload);
    const { refreshToken } = request.payload;
    await this._authenticationsService.verifyRefreshToken(refreshToken);
    const { id, username } = TokenManager.verifyRefreshToken(refreshToken);
    const accessToken = TokenManager.generateAccessToken({ id, username });

    return {
      status: 'success',
      data: {
        accessToken,
      },
    };
  }

  async deleteAuthenticationHandler(request) {
    this._validator.validateDeleteAuthenticationPayload(request.payload);
    const { refreshToken } = request.payload;
    await this._authenticationsService.verifyRefreshToken(refreshToken);
    await this._authenticationsService.deleteRefreshToken(refreshToken);
    return {
      status: 'success',
      message: 'Refresh token berhasil dihapus',
    };
  }
}

module.exports = AuthenticationsHandler;
