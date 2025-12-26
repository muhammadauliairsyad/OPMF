class PlaylistsHandler {
  constructor(playlistsService, playlistSongsService, playlistActivitiesService, validator) {
    this._playlistsService = playlistsService;
    this._playlistSongsService = playlistSongsService;
    this._playlistActivitiesService = playlistActivitiesService;
    this._validator = validator;
  }

  async postPlaylistHandler(request, h) {
    this._validator.validatePlaylistPayload(request.payload);
    const { name } = request.payload;
    const { id: owner } = request.auth.credentials;
    const playlistId = await this._playlistsService.addPlaylist({ name, owner });
    const response = h.response({
      status: 'success',
      message: 'Playlist berhasil ditambahkan',
      data: {
        playlistId,
      },
    });
    response.code(201);
    return response;
  }

  async getPlaylistsHandler(request) {
    const { id: owner } = request.auth.credentials;
    const playlists = await this._playlistsService.getPlaylists(owner);
    return {
      status: 'success',
      data: {
        playlists,
      },
    };
  }

  async deletePlaylistByIdHandler(request) {
    const { id } = request.params;
    const { id: owner } = request.auth.credentials;
    await this._playlistsService.verifyPlaylistOwner(id, owner);
    await this._playlistsService.deletePlaylistById(id);
    return {
      status: 'success',
      message: 'Playlist berhasil dihapus',
    };
  }

  async postPlaylistSongHandler(request, h) {
    this._validator.validatePlaylistSongPayload(request.payload);
    const { id } = request.params;
    const { songId } = request.payload;
    const { id: userId } = request.auth.credentials;
    await this._playlistsService.verifyPlaylistAccess(id, userId);
    await this._playlistSongsService.addSongToPlaylist(id, songId);
    await this._playlistActivitiesService.addActivity({
      playlistId: id,
      songId,
      userId,
      action: 'add',
    });

    const response = h.response({
      status: 'success',
      message: 'Lagu berhasil ditambahkan ke playlist',
    });
    response.code(201);
    return response;
  }

  async getPlaylistSongsHandler(request) {
    const { id } = request.params;
    const { id: userId } = request.auth.credentials;
    await this._playlistsService.verifyPlaylistAccess(id, userId);
    const playlist = await this._playlistsService.getPlaylistById(id);
    const songs = await this._playlistSongsService.getSongsFromPlaylist(id);
    return {
      status: 'success',
      data: {
        playlist: {
          id: playlist.id,
          name: playlist.name,
          username: playlist.username,
          songs,
        },
      },
    };
  }

  async deletePlaylistSongHandler(request) {
    this._validator.validatePlaylistSongPayload(request.payload);
    const { id } = request.params;
    const { songId } = request.payload;
    const { id: userId } = request.auth.credentials;
    await this._playlistsService.verifyPlaylistAccess(id, userId);
    await this._playlistSongsService.deleteSongFromPlaylist(id, songId);
    await this._playlistActivitiesService.addActivity({
      playlistId: id,
      songId,
      userId,
      action: 'delete',
    });

    return {
      status: 'success',
      message: 'Lagu berhasil dihapus dari playlist',
    };
  }

  async getPlaylistActivitiesHandler(request) {
    const { id } = request.params;
    const { id: userId } = request.auth.credentials;
    await this._playlistsService.verifyPlaylistAccess(id, userId);
    const activities = await this._playlistActivitiesService.getActivities(id);
    return {
      status: 'success',
      data: {
        playlistId: id,
        activities: activities.map((activity) => ({
          username: activity.username,
          title: activity.title,
          action: activity.action,
          time: activity.time,
        })),
      },
    };
  }
}

module.exports = PlaylistsHandler;
