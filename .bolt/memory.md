# Project memory

## Product intent & audience

- Marketplace jual-beli properti joglo (rumah adat Jawa) berbasis Next.js, target pembeli properti tradisional di Indonesia.
- Fitur inti: kartu listing yang dapat diklik untuk membuka galeri detail (foto beberapa sudut bangunan, ukiran, teras, taman), dan tombol "Tertarik" yang membuka WhatsApp dengan pesan otomatis berisi nama, lokasi, dan harga properti.
- Pendukung: pencarian (lokasi/jenis) dan filter berdasarkan tipe joglo.
- Deployment: kode frontend siap di-hosting via GitHub (konfigurasi Netlify tersedia; Vercel juga opsi).

## Brand personality & voice

- Elegan, modern ("kekinian"), namun menghangatkan nuansa budaya Jawa.
- Menonjolkan kepercayaan (ada statistik kepercayaan di hero) dan kemudahan kontak langsung.

## Visual design & UX direction

- Tema kayu Jawa: palet cokelat amber, krem, putih; aksen hijau untuk CTA WhatsApp.
- Hero besar dengan foto joglo asli, plus tombol WhatsApp mengambang.
- Galeri interaktif: lightbox dengan navigasi panah dan thumbnail.
- Kartu listing menampilkan harga, luas tanah/bangunan, kamar, sertifikat, listrik, deskripsi.
- Iconography via Lucide React (sesuai stack template).
- Foto saat ini memakai placeholder stok berkualitas; rencananya diganti foto properti asli.

## Decisions, constraints & rationale

- Frontend: Next.js (App Router), JSX + Tailwind + shadcn/ui + React hooks + Lucide (sesuai `.bolt/prompt`); tidak menambah paket UI/ikon ekstra.
- Komponen dengan hooks diberi directive `"use client"` karenaNext.js Server Components.
- Data listing terpusat di `lib/properties.ts`, termasuk konstanta `WHATSAPP_NUMBER` untuk deep-link WhatsApp.
- Komponen client dihindari menyisipkan atribut `class`/`style` ekstra agar tidak memicu hydration warning Next.js.
- Tidak ada autentikasi saat ini; tidak ada penyimpanan kredensial.

## Open questions & assumptions

- Nomor WhatsApp saat ini masih placeholder di `lib/properties.ts` — pengguna perlu mengganti dengan nomor asli (jangan simpan nomor riil di memory).
- 6 properti contoh (Joglo Agung, Joglo Sinom, Joglo Krawangan, Limasan, Pendopo komersial, joglo tepi sungai) adalah data dummy — bagaimana nanti pengelolaan listing asli (admin panel / CMS / statis)?
- Hosting target final: Netlify atau Vercel?
- Perlukah fitur tambahan seperti peta lokasi, form kontak, atau listing favorit?