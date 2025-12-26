class AlbumLikesHandler {
  constructor(service, cacheService) {
    this._service = service;
    this._cacheService = cacheService;
  }

  async postLikeHandler(request, h) {
    const { id } = request.params;
    const { id: userId } = request.auth.credentials;
    await this._service.likeAlbum(id, userId);
    await this._cacheService.delete(`album-likes:${id}`);
    const response = h.response({
      status: 'success',
      message: 'Berhasil menyukai album',
    });
    response.code(201);
    return response;
  }

  async deleteLikeHandler(request) {
    const { id } = request.params;
    const { id: userId } = request.auth.credentials;
    await this._service.unlikeAlbum(id, userId);
    await this._cacheService.delete(`album-likes:${id}`);
    return {
      status: 'success',
      message: 'Batal menyukai album',
    };
  }

  async getLikesHandler(request, h) {
    const { id } = request.params;
    try {
      const cached = await this._cacheService.get(`album-likes:${id}`);
      const response = h.response({
        status: 'success',
        data: {
          likes: Number(cached),
        },
      });
      response.header('X-Data-Source', 'cache');
      return response;
    } catch (error) {
      const likes = await this._service.getLikesCount(id);
      await this._cacheService.set(`album-likes:${id}`, likes.toString());
      return {
        status: 'success',
        data: {
          likes,
        },
      };
    }
  }
}

module.exports = AlbumLikesHandler;
