const { InvariantError } = require('../../utils/errors');

const UploadsValidator = {
  validateCoverHeaders: (headers) => {
    const contentType = headers['content-type'] || '';
    if (!contentType.startsWith('image/')) {
      throw new InvariantError('Format gambar tidak sesuai');
    }
  },
};

module.exports = UploadsValidator;
