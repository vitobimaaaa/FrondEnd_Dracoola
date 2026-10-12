# Dracoola Multimedia - Pure Frontend (React + Vite)

Repository Frontend mandiri untuk website Dracoola Multimedia. Dibangun murni menggunakan **Node.js, React 18, Vite, React Router v6, Tailwind CSS, dan Framer Motion** tanpa dependensi Laravel atau PHP.

---

## 🛠️ Tech Stack
- **Framework:** React 18
- **Bundler / Dev Server:** Vite 5
- **Routing:** React Router v6
- **Styling:** CSS3 & Tailwind CSS
- **Animasi:** Framer Motion
- **Headless UI:** @headlessui/react

---

## 📁 Struktur Folder
```
dracoola-frontend/
├── public/                 # Aset publik statis (gambar, favicon)
│   └── images/
├── src/
│   ├── components/         # Komponen UI modular
│   │   ├── domain/         # Komponen halaman Domain
│   │   ├── home/           # Komponen halaman Home
│   │   ├── layout/         # Navbar, Footer, PageTransition
│   │   ├── reseller/       # Komponen halaman Reseller Hosting
│   │   ├── support/        # Komponen halaman Support
│   │   ├── webhosting/     # Komponen halaman Web Hosting
│   │   └── UI/             # Button, Input, Modal, Dropdown
│   ├── data/               # Data statis & dummy (pricing, articles, faq)
│   ├── layouts/            # Layout utama (MainLayout, GuestLayout)
│   ├── pages/              # Halaman utama (Home, Domain, WebHosting, dll)
│   ├── styles/             # Stylesheet CSS lengkap
│   ├── App.jsx             # Konfigurasi routing React Router
│   ├── index.css           # Global stylesheet + Tailwind directives
│   └── main.jsx            # Entry point React
├── index.html              # Template HTML utama
├── package.json            # Daftar dependensi Node.js
└── vite.config.js          # Konfigurasi Vite & path alias (@)
```

---

## 🚀 Cara Menjalankan

1. Masuk ke direktori:
   ```bash
   cd HomePage_Dracoola_Frontend
   ```

2. Pasang dependensi:
   ```bash
   npm install
   ```

3. Jalankan server development:
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan otomatis di `http://localhost:3000` (atau port yang ditentukan Vite).

4. Build untuk production:
   ```bash
   npm run build
   ```
