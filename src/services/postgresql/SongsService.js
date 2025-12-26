const { nanoid } = require('nanoid');
const pool = require('./pool');
const { NotFoundError, InvariantError } = require('../../utils/errors');

class SongsService {
  async addSong({ title, year, genre, performer, duration, albumId }) {
    const id = `song-${nanoid(16)}`;
    const query = {
      text: `INSERT INTO songs(id, title, year, genre, performer, duration, album_id)
        VALUES($1, $2, $3, $4, $5, $6, $7)
        RETURNING id`,
      values: [id, title, year, genre, performer, duration, albumId],
    };
    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new InvariantError('Lagu gagal ditambahkan');
    }
    return result.rows[0].id;
  }

  async getSongs({ title, performer }) {
    const filters = [];
    const values = [];
    if (title) {
      values.push(`%${title.toLowerCase()}%`);
      filters.push(`LOWER(title) LIKE $${values.length}`);
    }
    if (performer) {
      values.push(`%${performer.toLowerCase()}%`);
      filters.push(`LOWER(performer) LIKE $${values.length}`);
    }

    const query = {
      text: `SELECT id, title, performer FROM songs${filters.length ? ` WHERE ${filters.join(' AND ')}` : ''}`,
      values,
    };
    const result = await pool.query(query);
    return result.rows;
  }

  async getSongById(id) {
    const query = {
      text: 'SELECT id, title, year, genre, performer, duration, album_id FROM songs WHERE id = $1',
      values: [id],
    };
    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lagu tidak ditemukan');
    }
    return result.rows[0];
  }

  async editSongById(id, { title, year, genre, performer, duration, albumId }) {
    const query = {
      text: `UPDATE songs
        SET title = $1, year = $2, genre = $3, performer = $4, duration = $5, album_id = $6
        WHERE id = $7
        RETURNING id`,
      values: [title, year, genre, performer, duration, albumId, id],
    };
    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui lagu. Id tidak ditemukan');
    }
  }

  async deleteSongById(id) {
    const query = {
      text: 'DELETE FROM songs WHERE id = $1 RETURNING id',
      values: [id],
    };
    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lagu gagal dihapus. Id tidak ditemukan');
    }
  }
}

module.exports = SongsService;
