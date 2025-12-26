const { InvariantError } = require('../../utils/errors');
const { UserPayloadSchema } = require('./schema');

const UsersValidator = {
  validateUserPayload: (payload) => {
    const validationResult = UserPayloadSchema.validate(payload);
    if (validationResult.error) {
      throw new InvariantError('Gagal menambahkan user. Mohon isi username, password, dan fullname');
    }
  },
};

module.exports = UsersValidator;
