# Design Direction: Portofolio Egi Rivaldi

Reading this as: software & mobile developer portfolio for clients, startups, and recruiters, in a warm-stone blueprint studio style with a live 3D ID card, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Identity & Mood
- **Owner:** Egi Rivaldi, mahasiswa Manajemen Informatika di Politeknik Negeri Lampung, pengembang aplikasi web, mobile, dan integrasi IoT.
- **Voice:** Teknis-lugas dalam Bahasa Indonesia. Menyebutkan nama sistem, lokasi nyata di Lampung, dan alur kerja apa adanya tanpa klaim muluk atau kata klise.
- **Dials:** `ENERGY 2 / RHYTHM 3 / MOTION 2`

## Palette (Clean White Blueprint + Obsidian Dark Mode)
- **Light Mode (Default):** Ground `#ffffff`, Surface `#f4f5f7`, Ink `#18181b` (rasio kontras > 17:1 terhadap ground), Muted `#52525b` (rasio kontras > 7:1), Accent `#2456d6` dengan teks `#ffffff` (rasio kontras > 6.1:1).
- **Dark Mode (Toggle):** Ground `#17181b`, Surface `#22242a`, Ink `#edede9` (rasio kontras > 14:1), Muted `#a7a69e` (rasio kontras > 6.2:1), Accent `#6f98ff` dengan teks `#0d121c` (rasio kontras > 6.5:1).

## Typography (`gabarito`, dipilih dari deal karena `funnel` melewati batas `hero-lines` pada kata majemuk Bahasa Indonesia)
- **Display:** `Gabarito` (bobot 400-500, tracking rapat `-0.03em` hingga `-0.04em`).
- **Body:** `Figtree` (16px ke atas untuk teks bacaan, line-height 1.55).
- **Monospace:** `DM Mono` khusus kode identifikasi kartu dan label teknis di dalam pratinjau antarmuka.

## One-Line Reasons (R-31)
- **Mengapa palet ini:** Warna batu hangat (`#dfdedb`) membedakan portofolio ini dari template putih steril, sedangkan aksen biru blueprint (`#2456d6`) menyatu langsung dengan setelan jas biru tua pada foto asli Egi Rivaldi.
- **Mengapa layout ini:** Setiap seksi memakai komposisi berbeda sesuai kebutuhan kontennya (split hero 3D, jendela kerja `app-frame` penuh, grid 2x2 studi kasus, statement tunggal, diagram arsitektur, tab perjalanan, dan split formulir) untuk memenuhi dial `RHYTHM 3`.
- **Mengapa tipografi ini:** `Funnel Display` dan `Funnel Sans` memberikan karakter geometris rekayasa perangkat lunak yang tegas tanpa jatuh ke font default model (`Inter`, `Space Grotesk`, atau `Instrument Sans`).
- **Mengapa skala spasi ini:** Menggunakan skala ketat `system.css` (`--s-1` hingga `--s-10`) dan batas satu atau dua layar penuh per seksi agar setiap gagasan tampil utuh tanpa tumpukan elemen yang berdesakan.
- **Mengapa kartu digunakan di `#proyek`:** Empat proyek memiliki bobot setara sebagai sistem perangkat lunak mandiri, sehingga masing-masing membutuhkan ruang judul ringkas dan panel pratinjau antarmuka tersendiri.
- **Mengapa visual 3D dan ikon merek asli digunakan:** Kartu ID 3D menampilkan identitas nyata Egi Rivaldi sebagai mahasiswa dan pengembang yang dapat diuji interaksinya langsung, sedangkan logo asli berwarna (`Laravel`, `PHP`, `React`, `MySQL`) menunjukkan teknologi sebenarnya tanpa ikon dekoratif generik.
- **Mengapa latar glyph interaktif hanya dipasang di hero dengan gradasi bawah:** Awan karakter monospace (`GlyphBackground`) memperkuat karakter rekayasa perangkat lunak secara halus di balik tajuk utama sambil memudar lewat gradasi bawah menuju warna latar seksi `#unggulan` agar seksi bawah tetap bersih dan mudah dibaca.
- **Mengapa bilah navigasi berbentuk kapsul mengambang `vald.dev`:** Mengikuti permintaan langsung pemilik portofolio dengan 8 tautan lompat cepat (`Beranda`, `Portofolio`, `Tech Stack`, `Pengalaman`, `Sertifikat`, `Pendidikan`, `Organisasi`, `Kontak`) yang terhubung langsung ke seksi dan tab perjalanan terkait sambil mempertahankan palet `stone-blueprint` dan tombol tema Gelap/Terang.
