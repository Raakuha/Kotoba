## Teknologi

- Backend (API): Laravel 13 (PHP) dan SQLite, di folder `kotoba-backend`
- Frontend: React 19 + Vite 8, di folder `kotoba-frontend`

## Cara menjalankan

Kebutuhan: PHP 8.3 atau lebih baru, Composer, dan Node.js 20.19+ atau 22.12+. Backend dan frontend dijalankan di dua terminal terpisah, mulai dari folder utama repositori.

### 1. Backend

```bash
cd kotoba-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

- Di Command Prompt Windows, ganti `cp` dengan `copy`.
- Saat `migrate --seed` menampilkan pertanyaan "Would you like to create it?", jawab `yes`. Perintah ini membuat database SQLite dan mengisi 10 kata contoh.
- API berjalan di `http://127.0.0.1:8000/api`.

### 2. Frontend

```bash
cd kotoba-frontend
npm install
npm run dev
```

Buka `http://localhost:5173` di browser. Backend harus tetap berjalan di port 8000, karena frontend memanggil API di alamat tersebut.
