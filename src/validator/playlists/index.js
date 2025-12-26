const { InvariantError } = require('../../utils/errors');
const { PlaylistPayloadSchema, PlaylistSongPayloadSchema } = require('./schema');

const PlaylistsValidator = {
  validatePlaylistPayload: (payload) => {
    const validationResult = PlaylistPayloadSchema.validate(payload);
    if (validationResult.error) {
      throw new InvariantError('Gagal menambahkan playlist. Mohon isi nama playlist');
    }
  },
  validatePlaylistSongPayload: (payload) => {
    const validationResult = PlaylistSongPayloadSchema.validate(payload);
    if (validationResult.error) {
      throw new InvariantError('Gagal menambahkan lagu. Mohon isi songId');
    }
  },
};

module.exports = PlaylistsValidator;
