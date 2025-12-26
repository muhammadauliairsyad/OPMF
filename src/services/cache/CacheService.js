const { createClient } = require('redis');
const config = require('../../utils/config');

class CacheService {
  constructor() {
    const host = config.redis.host;
    const url = host.startsWith('redis://') ? host : `redis://${host}`;
    this._client = createClient({ url });

    this._client.on('error', () => {});
    this._client.connect();
  }

  async get(key) {
    const result = await this._client.get(key);
    if (result === null) {
      throw new Error('Cache not found');
    }
    return result;
  }

  async set(key, value, expirationInSecond = 1800) {
    await this._client.set(key, value, { EX: expirationInSecond });
  }

  async delete(key) {
    await this._client.del(key);
  }
}

module.exports = CacheService;
