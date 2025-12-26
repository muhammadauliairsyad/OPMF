const AlbumLikesHandler = require('./handler');
const routes = require('./routes');

module.exports = {
  name: 'likes',
  version: '1.0.0',
  register: async (server, { service, cacheService }) => {
    const handler = new AlbumLikesHandler(service, cacheService);
    server.route(routes(handler));
  },
};
