require('dotenv').config();

const amqp = require('amqplib');
const nodemailer = require('nodemailer');
const config = require('./utils/config');
const pool = require('./services/postgresql/pool');

const sendEmail = async (targetEmail, playlist) => {
  const transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    auth: config.smtp.user ? {
      user: config.smtp.user,
      pass: config.smtp.password,
    } : undefined,
  });

  await transporter.sendMail({
    from: config.smtp.user || 'openmusic@example.com',
    to: targetEmail,
    subject: 'Ekspor Playlist OpenMusic',
    text: JSON.stringify({ playlist }),
  });
};

const getPlaylistData = async (playlistId) => {
  const playlistQuery = {
    text: `SELECT playlists.id, playlists.name
      FROM playlists
      WHERE playlists.id = $1`,
    values: [playlistId],
  };
  const playlistResult = await pool.query(playlistQuery);
  if (!playlistResult.rows.length) {
    return null;
  }

  const songsQuery = {
    text: `SELECT songs.id, songs.title, songs.performer
      FROM playlist_songs
      LEFT JOIN songs ON songs.id = playlist_songs.song_id
      WHERE playlist_songs.playlist_id = $1`,
    values: [playlistId],
  };
  const songsResult = await pool.query(songsQuery);

  return {
    id: playlistResult.rows[0].id,
    name: playlistResult.rows[0].name,
    songs: songsResult.rows,
  };
};

const listen = async () => {
  const connection = await amqp.connect(config.rabbitMq.server);
  const channel = await connection.createChannel();
  const queue = 'export:playlists';

  await channel.assertQueue(queue, { durable: true });
  channel.consume(queue, async (message) => {
    const { playlistId, targetEmail } = JSON.parse(message.content.toString());
    const playlist = await getPlaylistData(playlistId);
    if (playlist) {
      await sendEmail(targetEmail, playlist);
    }
    channel.ack(message);
  });

  console.log('Consumer berjalan');
};

listen();
