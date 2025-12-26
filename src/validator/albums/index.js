const { InvariantError } = require('../../utils/errors');
const { AlbumPayloadSchema } = require('./schema');

const AlbumsValidator = {
  validateAlbumPayload: (payload) => {
    const validationResult = AlbumPayloadSchema.validate(payload);
    if (validationResult.error) {
      throw new InvariantError('Gagal menambahkan album. Mohon isi nama album');
    }
  },
};

module.exports = AlbumsValidator;
