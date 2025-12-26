const pool = require('./pool');
const { InvariantError, NotFoundError } = require('../../utils/errors');

class AlbumLikesService {
  async verifyAlbumExists(albumId) {
    const query = {
      text: 'SELECT id FROM albums WHERE id = $1',
      values: [albumId],
    };
    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Album tidak ditemukan');
    }
  }

  async likeAlbum(albumId, userId) {
    await this.verifyAlbumExists(albumId);
    const checkQuery = {
      text: 'SELECT id FROM user_album_likes WHERE album_id = $1 AND user_id = $2',
      values: [albumId, userId],
    };
    const checkResult = await pool.query(checkQuery);
    if (checkResult.rows.length) {
      throw new InvariantError('Anda sudah menyukai album ini');
    }

    const query = {
      text: 'INSERT INTO user_album_likes(album_id, user_id) VALUES($1, $2) RETURNING id',
      values: [albumId, userId],
    };
    await pool.query(query);
  }

  async unlikeAlbum(albumId, userId) {
    const query = {
      text: 'DELETE FROM user_album_likes WHERE album_id = $1 AND user_id = $2 RETURNING id',
      values: [albumId, userId],
    };
    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Anda belum menyukai album ini');
    }
  }

  async getLikesCount(albumId) {
    await this.verifyAlbumExists(albumId);
    const query = {
      text: 'SELECT COUNT(*)::int AS likes FROM user_album_likes WHERE album_id = $1',
      values: [albumId],
    };
    const result = await pool.query(query);
    return result.rows[0].likes;
  }
}

module.exports = AlbumLikesService;
