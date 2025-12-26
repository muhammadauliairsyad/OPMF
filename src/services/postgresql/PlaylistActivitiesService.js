const pool = require('./pool');

class PlaylistActivitiesService {
  async addActivity({ playlistId, songId, userId, action }) {
    const query = {
      text: `INSERT INTO playlist_song_activities(playlist_id, song_id, user_id, action)
        VALUES($1, $2, $3, $4)`,
      values: [playlistId, songId, userId, action],
    };
    await pool.query(query);
  }

  async getActivities(playlistId) {
    const query = {
      text: `SELECT users.username, songs.title, playlist_song_activities.action, playlist_song_activities.time
        FROM playlist_song_activities
        LEFT JOIN users ON users.id = playlist_song_activities.user_id
        LEFT JOIN songs ON songs.id = playlist_song_activities.song_id
        WHERE playlist_song_activities.playlist_id = $1
        ORDER BY playlist_song_activities.time ASC`,
      values: [playlistId],
    };
    const result = await pool.query(query);
    return result.rows;
  }
}

module.exports = PlaylistActivitiesService;
