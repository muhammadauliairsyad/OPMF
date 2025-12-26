const { nanoid } = require('nanoid');
const pool = require('./pool');
const { InvariantError } = require('../../utils/errors');

class UsersService {
  async verifyNewUsername(username) {
    const query = {
      text: 'SELECT username FROM users WHERE username = $1',
      values: [username],
    };
    const result = await pool.query(query);
    if (result.rows.length) {
      throw new InvariantError('Gagal menambahkan user. Username sudah digunakan.');
    }
  }

  async addUser({ username, password, fullname }) {
    await this.verifyNewUsername(username);
    const id = `user-${nanoid(16)}`;
    const query = {
      text: 'INSERT INTO users(id, username, password, fullname) VALUES($1, $2, $3, $4) RETURNING id',
      values: [id, username, password, fullname],
    };
    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new InvariantError('User gagal ditambahkan');
    }
    return result.rows[0].id;
  }

  async getUserByUsername(username) {
    const query = {
      text: 'SELECT id, username, password, fullname FROM users WHERE username = $1',
      values: [username],
    };
    const result = await pool.query(query);
    return result.rows[0];
  }

  async getUserById(id) {
    const query = {
      text: 'SELECT id FROM users WHERE id = $1',
      values: [id],
    };
    const result = await pool.query(query);
    return result.rows[0];
  }
}

module.exports = UsersService;
