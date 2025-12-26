const { InvariantError } = require('../../utils/errors');
const { SongPayloadSchema } = require('./schema');

const SongsValidator = {
  validateSongPayload: (payload) => {
    const validationResult = SongPayloadSchema.validate(payload);
    if (validationResult.error) {
      throw new InvariantError('Gagal menambahkan lagu. Mohon isi data lagu dengan benar');
    }
  },
};

module.exports = SongsValidator;
