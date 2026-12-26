<p align="center">
  <img src="docs/readme/hero.jpg" width="100%" alt="Kotoba (言葉): buku catatan kosakata bahasa Jepang">
</p>

<p align="center">
  やまとうたは、人の心を種として、よろづの言の葉とぞなれりける。<br>
  <sub>Puisi Jepang berbenih hati manusia, lalu tumbuh menjadi daun kata yang tak terhitung banyaknya.<br>Ki no Tsurayuki, kata pengantar Kokin Wakashū (sekitar 905)</sub>
</p>

Kotoba (言葉) ditulis dengan kanji 言 (ucapan) dan 葉 (daun). Isinya buku catatan kosakata bahasa Jepang berbasis web: pengguna mencatat kata beserta cara baca, arti dalam bahasa Indonesia, level JLPT, dan contoh kalimat, lalu menghafalnya dengan flashcard.

Proyek pribadi, dibuat iseng sambil belajar bahasa Jepang. Tampilannya terinspirasi dari menu Persona 3 Reload.

## Fitur

![Daftar kata dengan kolom pencarian dan filter level JLPT](docs/readme/01-daftar-kata.jpg)

Cari kata dan saring berdasarkan level JLPT.

![Halaman detail kata 急ぐ](docs/readme/02-detail-kata.jpg)

Arti, level, jenis kata, contoh kalimat, dan catatan dalam satu halaman. Dari sini kata bisa diubah atau dihapus.

![Form tambah kata yang sudah diisi dan contoh pesan validasi per kolom](docs/readme/03-tambah-kata.jpg)

Satu formulir untuk menambah dan mengubah kata, dengan pesan validasi di tiap kolom.

![Daftar kata dengan furigana menyala dan mati](docs/readme/04-furigana.jpg)

Cara baca di atas kanji bisa dinyalakan atau dimatikan, dan pilihannya tersimpan di browser.

![Flashcard sisi depan dan belakang](docs/readme/05-flashcard.jpg)

Kartu diacak per level. Klik kartu untuk melihat jawabannya.

## Arsitektur

![Frontend React memanggil API Laravel, lalu Laravel membaca dan menyimpan data di SQLite](docs/readme/arsitektur.png)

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
