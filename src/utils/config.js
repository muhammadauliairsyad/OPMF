const config = {
  app: {
    host: process.env.HOST || '0.0.0.0',
    port: process.env.PORT || 5000,
  },
  jwt: {
    accessTokenKey: process.env.ACCESS_TOKEN_KEY || 'access_secret',
    refreshTokenKey: process.env.REFRESH_TOKEN_KEY || 'refresh_secret',
    accessTokenAge: process.env.ACCESS_TOKEN_AGE || 3600,
  },
  database: {
    host: process.env.PGHOST || 'localhost',
    port: process.env.PGPORT || 5432,
    user: process.env.PGUSER || 'postgres',
    password: process.env.PGPASSWORD || '',
    database: process.env.PGDATABASE || 'openmusic',
  },
  redis: {
    host: process.env.REDIS_SERVER || 'localhost:6379',
  },
  rabbitMq: {
    server: process.env.RABBITMQ_SERVER || 'amqp://localhost',
  },
  smtp: {
    host: process.env.SMTP_HOST || 'localhost',
    port: process.env.SMTP_PORT || 1025,
    user: process.env.SMTP_USER || '',
    password: process.env.SMTP_PASSWORD || '',
  },
  storage: {
    path: process.env.STORAGE_PATH || 'storage',
    baseUrl: process.env.STORAGE_BASE_URL || 'http://localhost:5000',
  },
  s3: {
    bucketName: process.env.AWS_BUCKET_NAME || '',
    region: process.env.AWS_REGION || '',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
};

module.exports = config;
