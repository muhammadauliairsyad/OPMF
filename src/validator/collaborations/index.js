const { InvariantError } = require('../../utils/errors');
const { CollaborationPayloadSchema } = require('./schema');

const CollaborationsValidator = {
  validateCollaborationPayload: (payload) => {
    const validationResult = CollaborationPayloadSchema.validate(payload);
    if (validationResult.error) {
      throw new InvariantError('Kolaborasi gagal ditambahkan');
    }
  },
};

module.exports = CollaborationsValidator;
