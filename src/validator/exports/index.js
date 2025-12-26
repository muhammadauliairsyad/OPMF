const { InvariantError } = require('../../utils/errors');
const { ExportPayloadSchema } = require('./schema');

const ExportsValidator = {
  validateExportPayload: (payload) => {
    const validationResult = ExportPayloadSchema.validate(payload);
    if (validationResult.error) {
      throw new InvariantError('Gagal mengekspor playlist. Mohon isi target email');
    }
  },
};

module.exports = ExportsValidator;
