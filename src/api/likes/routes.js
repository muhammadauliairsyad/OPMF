const routes = (handler) => [
  {
    method: 'POST',
    path: '/albums/{id}/likes',
    handler: (request, h) => handler.postLikeHandler(request, h),
    options: { auth: 'openmusic_jwt' },
  },
  {
    method: 'DELETE',
    path: '/albums/{id}/likes',
    handler: (request) => handler.deleteLikeHandler(request),
    options: { auth: 'openmusic_jwt' },
  },
  {
    method: 'GET',
    path: '/albums/{id}/likes',
    handler: (request, h) => handler.getLikesHandler(request, h),
  },
];

module.exports = routes;
