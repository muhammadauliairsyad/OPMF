# OpenMusic API v3

API OpenMusic v3 dengan Postgres, Redis, RabbitMQ, dan storage lokal.

## Prasyarat

- Node.js 22+
- Postgres
- Redis
- RabbitMQ

## Konfigurasi

Salin `.env.example` menjadi `.env` dan sesuaikan nilai variabel.

## Database setup

1. Buat database Postgres bernama `openmusic`.
2. Jalankan migrasi dengan node-pg-migrate:

```bash
npm run migrate:up
```

Migrasi berada di folder `migrations/` dan menggunakan konfigurasi `.pgmigrate.json`.

## Menjalankan server

```bash
npm install
npm run start
```

Server akan berjalan pada `HOST:PORT`.

## Menjalankan consumer export

```bash
npm run consumer
```

Consumer akan mendengar queue `export:playlists` dan mengirim email melalui SMTP.
