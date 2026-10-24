# Personal Portfolio

Website portfolio personal untuk menampilkan profil, keahlian,
pengalaman, proyek, pendidikan, sertifikat, dan informasi kontak.
Dibangun sebagai **frontend-only website** menggunakan React.js,
Tailwind CSS, dan animasi agar tampil modern, responsif, serta
interaktif.

------------------------------------------------------------------------

## Fitur

-   **Hero / Introduction** --- nama, bidang keahlian, deskripsi
    singkat, dan tombol aksi.
-   **About Me** --- ringkasan profil dan minat profesional.
-   **Skills & Tools** --- daftar keahlian dan tools yang dikuasai.
-   **Projects / Portfolio** --- galeri proyek beserta deskripsi,
    teknologi, dan tautan demo atau repository.
-   **Experience** --- pengalaman kerja, magang, organisasi,
    kepanitiaan, atau kegiatan relevan.
-   **Education** --- riwayat pendidikan.
-   **Certificates & Achievements** --- sertifikat, pelatihan, dan
    pencapaian.
-   **Contact** --- tautan email dan media profesional.
-   **Responsive design** --- tampilan menyesuaikan desktop, tablet, dan
    perangkat mobile.
-   **Animations & transitions** --- animasi saat elemen muncul, hover,
    dan perpindahan bagian untuk pengalaman yang lebih hidup.
-   **Smooth scrolling** --- navigasi antarbagiannya terasa lebih halus.

> Konten profil dan proyek dapat dikelola dari data statis di sisi
> frontend. Website ini tidak memerlukan backend atau database.

------------------------------------------------------------------------

## Tech Stack

  Bagian            Teknologi
  ----------------- -------------------------------------------
  UI Library        React.js
  Build Tool        Vite
  Styling           Tailwind CSS
  Animations        Framer Motion
  Language          JavaScript (ES6+)
  Package Manager   npm
  Deployment        Vercel, Netlify, atau static hosting lain

Teknologi animasi dapat disesuaikan dengan implementasi proyek. Jika
menggunakan library animasi lain, perbarui bagian ini sesuai dependensi
yang benar-benar dipakai.

------------------------------------------------------------------------

## Struktur Proyek

Contoh struktur direktori yang disarankan:

``` text
personal-portfolio/
├── public/
│   ├── images/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── experience.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

Struktur di atas adalah rekomendasi awal. Nama file dan folder bisa
berbeda sesuai implementasi.

------------------------------------------------------------------------

## Persiapan

Pastikan perangkat sudah memiliki:

-   Node.js versi LTS
-   npm (biasanya sudah termasuk bersama Node.js)
-   Git (opsional, jika menggunakan version control)

------------------------------------------------------------------------

## Menjalankan Proyek

### 1. Clone repository

``` bash
git clone <URL_REPOSITORY>
cd personal-portfolio
```

Jika proyek sudah ada di komputer, langsung buka folder proyek melalui
terminal.

### 2. Install dependencies

``` bash
npm install
```

### 3. Jalankan development server

``` bash
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal oleh Vite, biasanya
`http://localhost:5173`.

### 4. Build untuk production

``` bash
npm run build
```

Hasil build akan tersedia di folder `dist/`.

### 5. Preview hasil build

``` bash
npm run preview
```

------------------------------------------------------------------------

## Konfigurasi Konten

Karena website ini hanya menggunakan frontend, informasi portfolio
disimpan sebagai data statis di dalam proyek.

Contoh data proyek:

``` js
export const projects = [
  {
    title: "Nama Proyek",
    description: "Deskripsi singkat mengenai proyek dan masalah yang diselesaikan.",
    technologies: ["React", "Tailwind CSS"],
    image: "/images/project-example.png",
    demoUrl: "https://example.com",
    repositoryUrl: "https://github.com/username/repository",
  },
];
```

Sesuaikan data contoh di atas dengan proyek yang benar-benar pernah
dibuat. Jika belum memiliki tautan demo atau repository publik, bagian
tersebut bisa dihilangkan.

### Konten yang perlu dipersonalisasi

-   Nama, headline, dan deskripsi pada bagian Hero.
-   Foto profil atau ilustrasi, jika ingin digunakan.
-   Daftar keahlian dan tools.
-   Proyek beserta gambar, peran, teknologi, dan hasilnya.
-   Riwayat pendidikan, pengalaman, sertifikat, dan pencapaian.
-   Email serta tautan media profesional.

Gunakan gambar yang sudah dioptimalkan agar website tetap cepat dimuat.

------------------------------------------------------------------------

## Animasi dan Interaksi

Animasi dapat diterapkan pada:

-   Elemen yang muncul saat halaman dibuka atau saat masuk ke viewport.
-   Transisi antarbagian dan smooth scrolling.
-   Hover pada kartu proyek, tombol, dan tautan.
-   Menu navigasi pada perangkat mobile.

Pastikan animasi tidak mengganggu keterbacaan atau performa. Jika
memungkinkan, hormati preferensi `prefers-reduced-motion` milik
pengguna.

------------------------------------------------------------------------

## Batasan Proyek

-   Website ini **frontend-only** dan tidak memiliki backend.
-   Tidak ada database atau autentikasi pengguna.
-   Form kontak tidak dapat mengirim data ke server secara langsung
    tanpa layanan eksternal atau backend. Sebagai alternatif, gunakan
    tautan email (`mailto:`) atau integrasi layanan formulir pihak
    ketiga jika dibutuhkan.
-   Data proyek dan profil diubah melalui file statis di dalam source
    code.
-   Jangan menaruh API key atau informasi rahasia di kode frontend.

------------------------------------------------------------------------

## Deployment

Website dapat di-deploy ke layanan static hosting seperti:

-   **Vercel**
-   **Netlify**
-   **GitHub Pages** (dengan konfigurasi Vite yang sesuai)

Untuk deployment, jalankan build command `npm run build` dan gunakan
`dist` sebagai output directory. Sesuaikan pengaturan build dengan
platform yang dipilih.

------------------------------------------------------------------------

## Lisensi

Tambahkan lisensi jika proyek ini akan dibagikan atau digunakan oleh
pihak lain. Jika portfolio ini merupakan website personal, kamu juga
dapat menyertakan keterangan hak cipta sendiri.

------------------------------------------------------------------------

**Dibuat dengan React.js, Tailwind CSS, dan animasi.**
