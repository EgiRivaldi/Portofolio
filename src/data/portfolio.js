// Pusat data portofolio Egi Rivaldi.
// Untuk mengganti pratinjau proyek dengan gambar tangkapan layar asli,
// taruh berkas di folder public/projects/ lalu isi properti `screenshot` (contoh: 'projects/scholarhub.webp').
// Untuk menambahkan sertifikat lomba atau bootcamp, tambahkan objek ke array `certificates` di bawah.

export const profileData = {
  name: 'Egi Rivaldi',
  greeting: "Hello! I'm",
  role: 'Full-Stack Web Developer',
  typingRoles: [
    'Full-Stack Web Developer',
    'Web Developer',
    'Frontend Developer',
    'Backend Developer',
    'Graphic Designer',
    'IoT Enthusiast',
    'Web Application Developer',
    'Software Developer'
  ],
  headline: 'Egi Rivaldi.',
  lead: 'Menghadirkan solusi digital dengan kode yang bersih, arsitektur database yang kokoh, serta antarmuka yang intuitif dan responsif. Memadukan logika pemrograman, kreativitas desain, dan eksplorasi teknologi untuk menciptakan karya yang fungsional, estetis, dan bernilai.',
  campus: 'Politeknik Negeri Lampung',
  department: 'Jurusan Teknologi Informasi · D3 Manajemen Informatika',
  location: 'Bandar Lampung, Lampung',
  idBadgeCode: 'MI-2024 · POLINELA',
  portrait: 'images/egi-rivaldi.jpg',
  linkedin: 'https://www.linkedin.com/in/egi-rivaldi23',
  linkedinShort: 'linkedin.com/in/egi-rivaldi23',
  github: 'https://github.com/EgiRivaldi',
  githubShort: 'github.com/EgiRivaldi',
  email: 'egirealmec25@gmail.com',
  whatsappDisplay: '0895-6304-04274',
  whatsappNumber: '62895630404274',
  whatsappUrl: 'https://wa.me/62895630404274',
  website: 'egirivaldi.web.id',
  cvUrl: 'files/CV-Egi-Rivaldi.pdf',
  primaryCta: 'Kirim pesan'
};

export const aboutData = {
  title: 'ABOUT ME?',
  portrait: 'images/egi-about-portrait.jpg',
  portraitAlt: 'Foto pribadi Egi Rivaldi mengenakan kemeja biru tua di kawasan pegunungan',
  paragraphs: [
    'Saya merupakan mahasiswa Manajemen Informatika di Politeknik Negeri Lampung yang memiliki ketertarikan terhadap pengembangan teknologi dan kreativitas digital, khususnya dalam bidang pengembangan aplikasi web, perangkat lunak, dan desain grafis.',
    'Memiliki semangat untuk terus belajar dan mengeksplorasi hal baru, saya mengembangkan kemampuan melalui berbagai proyek, pengalaman organisasi, serta kolaborasi. Bagi saya, setiap tantangan merupakan kesempatan untuk bertumbuh, memperluas wawasan, dan menghasilkan karya yang memberikan nilai serta manfaat.'
  ],
  educationTitle: 'Educational Background',
  education: [
    {
      id: 'polinela',
      institution: 'Politeknik Negeri Lampung',
      subtitle: 'D3 - Manajemen Informatika',
      period: '2024 - Sekarang',
      logo: 'images/edu/logo-polinela.png',
      monogram: 'PNL'
    },
    {
      id: 'smks-yp96',
      institution: 'SMKS YP 96 Bukit Kemuning',
      subtitle: 'Teknik Jaringan dan Komputer',
      period: '2021 - 2024',
      logo: 'images/edu/logo-smks-yp96.jpg',
      monogram: 'YP96'
    }
  ]
};

export const projectsData = [
  {
    id: 'scholarhub',
    name: 'ScholarHub POLINELA',
    title: 'Website Sistem Informasi Beasiswa Politeknik Negeri Lampung',
    summary:
      'Pengembangan website Sistem Informasi Beasiswa Politeknik Negeri Lampung sebagai pusat informasi program beasiswa yang terintegrasi. Dilengkapi fitur pencarian, kategorisasi beasiswa pemerintah dan nonpemerintah, filter status pendaftaran, serta publikasi pengumuman terbaru dengan antarmuka yang modern, informatif, dan intuitif untuk mempermudah mahasiswa dalam mengakses informasi beasiswa.',
    category: 'Information System / Full-Stack Web Application',
    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MySQL',
      'Framer Motion',
      'REST API'
    ],
    screenshot: 'projects/scholarhub-polinela.png',
    screenshotPos: 'top center',
    repoUrl: 'https://github.com/EgiRivaldi/ScholarHub_POLINELA',
    demoUrl: 'https://beasiswapolinela.web.id/',
    published: true
  },
  {
    id: 'lampungcraft',
    name: 'LampungCraft',
    title: 'LampungCraft — Portal Katalog & Promosi UMKM Lampung',
    summary:
      'Pengembangan sistem informasi berbasis web sebagai platform digital untuk memperkenalkan, mempromosikan, dan mengelola katalog produk UMKM lokal Lampung secara terintegrasi. Dilengkapi fitur katalog produk, filter kategori, profil UMKM, galeri, berita, serta dashboard administrator dengan antarmuka yang modern dan responsif untuk mendukung digitalisasi promosi produk lokal.',
    category: 'Information System / Full-Stack Web Application',
    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MySQL',
      'JWT',
      'Multer',
      'REST API'
    ],
    screenshot: 'projects/lampungcraft.png',
    screenshotPos: 'top center',
    repoUrl: 'https://github.com/EgiRivaldi/LampungCraft',
    demoUrl: null,
    published: true
  },
  {
    id: 'veloura',
    name: 'VELOURA',
    title: 'VELOURA — Aplikasi Mobile E-Commerce Ritel',
    summary:
      'Pengembangan aplikasi mobile e-commerce pada sektor ritel fashion wanita dengan konsep Click & Collect yang mengintegrasikan pengalaman belanja digital dengan pengambilan pesanan di toko fisik. Dirancang untuk mempermudah pengguna dalam menjelajahi produk dan melakukan pemesanan secara online melalui antarmuka yang modern, intuitif, dan berorientasi pada kenyamanan pengguna.',
    category: 'Mobile Application / E-Commerce',
    stack: [
      'Flutter',
      'Dart',
      'Firebase Authentication',
      'Riverpod',
      'GoRouter',
      'HTTP API',
      'Laravel',
      'MySQL'
    ],
    screenshot: 'projects/veloura.png',
    screenshotPos: 'center center',
    repoUrl: 'https://github.com/EgiRivaldi/VELOURA',
    demoUrl: null,
    published: true
  },
  {
    id: 'portfolio',
    name: 'Personal Portfolio',
    title: 'Egi Rivaldi — Personal Portfolio Website',
    summary:
      'Pengembangan website portofolio personal sebagai platform personal branding yang mengintegrasikan profil profesional, teknologi, dokumentasi proyek, pengalaman organisasi, sertifikasi, serta informasi kontak. Menghadirkan antarmuka modern dan responsif dengan animasi interaktif, visualisasi tiga dimensi, serta dukungan light mode dan dark mode untuk memberikan pengalaman eksplorasi yang menarik.',
    category: 'Personal Website / Frontend Development',
    stack: [
      'React',
      'Vite',
      'JavaScript',
      'CSS3',
      'Three.js',
      'React Three Fiber',
      'React Three Drei',
      'Rapier'
    ],
    screenshot: 'projects/egi-rivaldi-portfolio.png',
    screenshotPos: 'top center',
    repoUrl: 'https://github.com/EgiRivaldi/Portofolio',
    demoUrl: 'https://egirivaldi.web.id/',
    isSelfSite: true,
    published: true
  },
  {
    id: 'aquaadapt',
    name: 'AquaAdapt',
    title: 'AquaAdapt: Sistem Pemberian Pakan Ikan Cerdas IoT',
    summary:
      'Sistem pemberian pakan cerdas berbasis kecerdasan buatan dan Internet of Things untuk menjaga takaran pakan serta memantau suhu dan pH kolam perikanan secara efisien.',
    category: 'AI & IoT Web',
    stack: ['ESP32', 'Arduino', 'IoT Sensor', 'Web Dashboard', 'SQL'],
    screenshot: null,
    screenshotPos: 'top center',
    repoUrl: null,
    demoUrl: null,
    published: false
  }
];

export const stackTools = [
  { name: 'Laravel', icon: 'assets/icons/laravel.svg', wide: false, role: 'Kerangka kerja backend & arsitektur MVC' },
  { name: 'PHP', icon: 'assets/icons/php.svg', wide: true, role: 'Logika server & pengelolaan sesi' },
  { name: 'React', icon: 'assets/icons/react.svg', wide: false, role: 'Antarmuka komponen interaktif & 3D' },
  { name: 'JavaScript', icon: 'assets/icons/javascript.svg', wide: false, role: 'Logika antarmuka & komunikasi asinkron' },
  { name: 'Tailwind CSS', icon: 'assets/icons/tailwindcss.svg', wide: false, role: 'Sistem tata letak & token antarmuka' },
  { name: 'MySQL', icon: 'assets/icons/mysql.svg', wide: false, role: 'Basis data relasional & optimasi SQL' },
  { name: 'Node.js', icon: 'assets/icons/nodejs.svg', wide: false, role: 'Lingkungan runtime & perkakas build' },
  { name: 'Git', icon: 'assets/icons/git.svg', wide: false, role: 'Kendali versi & kolaborasi kode' }
];

export const techStackRow1 = [
  { name: 'Laravel', icon: 'images/tech/laravel.svg' },
  { name: 'CodeIgniter', icon: 'images/tech/codeigniter.svg' },
  { name: 'React', icon: 'images/tech/react.svg' },
  { name: 'Next.js', icon: 'images/tech/nextjs.svg', invertDark: true },
  { name: 'Flutter', icon: 'images/tech/flutter.svg' },
  { name: 'Node.js', icon: 'images/tech/nodejs.svg' },
  { name: 'Express.js', icon: 'images/tech/express.svg', invertDark: true },
  { name: 'Tailwind CSS', icon: 'images/tech/tailwindcss.svg' },
  { name: 'Bootstrap', icon: 'images/tech/bootstrap.svg' },
  { name: 'Vite', icon: 'images/tech/vite.svg' },
  { name: 'Motion', icon: 'images/tech/motion.svg' },
  { name: 'MySQL', icon: 'images/tech/mysql.svg' },
  { name: 'PostgreSQL', icon: 'images/tech/postgresql.svg' },
  { name: 'SQLite', icon: 'images/tech/sqlite.svg' },
  { name: 'Supabase', icon: 'images/tech/supabase.svg' },
  { name: 'phpMyAdmin', icon: 'images/tech/phpmyadmin.svg' },
  { name: 'REST API', icon: 'images/tech/rest-api.svg' },
  { name: 'Nginx', icon: 'images/tech/nginx.svg' },
  { name: 'Vercel', icon: 'images/tech/vercel.svg', invertDark: true },
  { name: 'Netlify', icon: 'images/tech/netlify.svg' },
  { name: 'Cloudflare', icon: 'images/tech/cloudflare.svg' },
  { name: 'GitHub Pages', icon: 'images/tech/githubpages.svg', invertDark: true },
  { name: 'Nevacloud VPS', icon: 'images/tech/nevacloud-vps.svg' }
];

export const techStackRow2 = [
  { name: 'PHP', icon: 'images/tech/php.svg', wide: true },
  { name: 'JavaScript', icon: 'images/tech/javascript.svg' },
  { name: 'TypeScript', icon: 'images/tech/typescript.svg' },
  { name: 'Python', icon: 'images/tech/python.svg' },
  { name: 'C++', icon: 'images/tech/cplusplus.svg' },
  { name: 'Java', icon: 'images/tech/java.svg' },
  { name: 'Dart', icon: 'images/tech/dart.svg' },
  { name: 'HTML5', icon: 'images/tech/html5.svg' },
  { name: 'CSS3', icon: 'images/tech/css3.svg' },
  { name: 'JSON', icon: 'images/tech/json.svg', invertDark: true },
  { name: 'Visual Studio Code', icon: 'images/tech/vscode.svg' },
  { name: 'Git', icon: 'images/tech/git.svg' },
  { name: 'GitHub', icon: 'images/tech/github.svg', invertDark: true },
  { name: 'Postman', icon: 'images/tech/postman.svg' },
  { name: 'XAMPP', icon: 'images/tech/xampp.svg' },
  { name: 'Figma', icon: 'images/tech/figma.svg' },
  { name: 'Canva', icon: 'images/tech/canva.svg' },
  { name: 'CapCut', icon: 'images/tech/capcut.svg', invertDark: true },
  { name: 'Arduino', icon: 'images/tech/arduino.svg' },
  { name: 'Arduino IDE', icon: 'images/tech/arduino-ide.svg' },
  { name: 'ESP32', icon: 'images/tech/esp32.svg' },
  { name: 'ESP8266', icon: 'images/tech/esp8266.svg' }
];

export const experienceMeta = {
  title: 'From Learning to Leading.',
  description:
    'Perjalanan saya selama perkuliahan dan organisasi, dimulai dari proses belajar, keterlibatan dalam berbagai kegiatan, hingga memegang tanggung jawab kepemimpinan dan kontribusi dalam berbagai program kerja.',
  closingTitle: 'The Journey Continues.',
  closingSubtitle: 'Still learning. Still growing. Still creating.'
};

export const experienceData = [
  {
    id: 'ch-01-first-chapter',
    chapter: 'CHAPTER 01',
    title: 'The First Chapter',
    period: '2024',
    position: 'The First Chapter',
    organization: 'Politeknik Negeri Lampung',
    status: 'completed',
    image: null,
    imageAlt: 'Awal perjalanan perkuliahan di Politeknik Negeri Lampung',
    imageFit: 'cover',
    description:
      'Memulai perjalanan sebagai mahasiswa Manajemen Informatika di Politeknik Negeri Lampung, mengenal lingkungan perkuliahan, membangun relasi, serta membuka diri terhadap berbagai kesempatan untuk belajar dan mengembangkan potensi. Tahap ini menjadi awal perjalanan sebelum saya terlibat lebih jauh dalam berbagai kegiatan kampus dan organisasi.',
    contributions: []
  },
  {
    id: 'ch-02-ukm-olahraga',
    chapter: 'CHAPTER 02',
    title: 'Organizational Exploration',
    period: '2024 - 2025',
    position: 'Anggota Divisi Badminton',
    organization: 'Unit Kegiatan Mahasiswa (UKM) Olahraga Politeknik Negeri Lampung',
    status: 'completed',
    image: 'images/experience/ch02-ukm-badminton.jpg',
    imageAlt: 'Egi Rivaldi sebagai Anggota Divisi Badminton UKM Olahraga Politeknik Negeri Lampung',
    imageFit: 'cover',
    description:
      'Memulai pengalaman berorganisasi melalui Divisi Badminton UKM Olahraga Politeknik Negeri Lampung. Keterlibatan dalam berbagai kegiatan dan kepanitiaan menjadi kesempatan untuk mengembangkan kemampuan komunikasi, kerja sama tim, serta keberanian mengambil peran di luar kegiatan akademik.',
    contributions: [
      'Master of Ceremony (MC) Anniversary UKM Olahraga ke-13.',
      'Anggota dalam berbagai kepanitiaan kegiatan UKM Olahraga.'
    ]
  },
  {
    id: 'ch-03-hima-staff',
    chapter: 'CHAPTER 03',
    title: 'Developing Creativity & Collaboration',
    period: '2025 - 2026',
    position: 'Staf Muda hingga Staf Ahli Divisi Media dan Informasi',
    organization: 'Himpunan Mahasiswa Polinela IT Center',
    status: 'completed',
    image: 'images/experience/ch03-hima-staff.jpg',
    imageAlt: 'Egi Rivaldi sebagai Staf Muda hingga Staf Ahli Divisi Media dan Informasi Himpunan Mahasiswa Polinela IT Center',
    imageFit: 'cover',
    description:
      'Melanjutkan perjalanan organisasi melalui Himpunan Mahasiswa Polinela IT Center dengan berfokus pada bidang media dan informasi. Pengalaman sebagai Staf Muda hingga Staf Ahli menjadi ruang untuk mengembangkan kreativitas, kemampuan koordinasi, serta keterlibatan dalam publikasi, dokumentasi, dan desain berbagai kegiatan organisasi.',
    contributions: [
      'Koordinator Publikasi, Dokumentasi, dan Desain (PDD) Family Gathering Manajemen Informatika 2026.',
      'Anggota kepanitiaan PDD dalam berbagai kegiatan organisasi.'
    ]
  },
  {
    id: 'ch-04-hmj-staff',
    chapter: 'CHAPTER 04',
    title: 'Expanding Organizational Experience',
    period: null,
    position: 'Staf Muda hingga Staf Ahli Media dan Informasi',
    organization: 'Himpunan Mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Lampung',
    status: 'completed',
    image: 'images/experience/ch04-hmj-staff.jpg',
    imageAlt: 'Egi Rivaldi sebagai Staf Muda hingga Staf Ahli Media dan Informasi HMJ Teknologi Informasi Polinela',
    imageFit: 'cover',
    description:
      'Memperluas pengalaman organisasi melalui Himpunan Mahasiswa Jurusan Teknologi Informasi dengan keterlibatan aktif dalam bidang media dan informasi. Pada tahap ini, saya mengembangkan kemampuan koordinasi kepanitiaan, kreativitas visual, serta kolaborasi dalam mendukung publikasi dan dokumentasi berbagai kegiatan di lingkungan jurusan.',
    contributions: [
      'Koordinator Publikasi, Dokumentasi, dan Desain (PDD) TECHLEAD 2025 (LDKM) Jurusan Teknologi Informasi.',
      'Anggota kepanitiaan PDD dalam berbagai kegiatan organisasi.'
    ]
  },
  {
    id: 'ch-05-hima-ketua',
    chapter: 'CHAPTER 05',
    title: 'Taking the Lead',
    period: '2026 - Sekarang',
    position: 'Ketua Divisi Media dan Informasi',
    organization: 'Himpunan Mahasiswa Polinela IT Center',
    status: 'present',
    image: 'images/experience/ch05-hima-ketua.jpg',
    imageAlt: 'Poster kepengurusan Egi Rivaldi sebagai Ketua Divisi Media dan Informasi Himpunan Mahasiswa Polinela IT Center periode 2026/2027',
    imageFit: 'contain',
    description:
      'Mengemban tanggung jawab kepemimpinan sebagai Ketua Divisi Media dan Informasi Himpunan Mahasiswa Polinela IT Center. Peran ini menjadi bagian dari perkembangan saya dalam memimpin tim, mengarahkan komunikasi visual, serta mendukung pelaksanaan berbagai kegiatan melalui koordinasi, publikasi, dokumentasi, dan kreativitas digital.',
    contributions: [
      'Steering Committee (SC) PDD Halal Bihalal MI x Sumpah Jabatan Himpunan Mahasiswa Polinela IT Center.',
      'Steering Committee (SC) PDD Manajemen Informatika EXPLORE 2026.'
    ]
  },
  {
    id: 'ch-06-hmj-wakadep',
    chapter: 'CHAPTER 06',
    title: 'Leadership & Greater Responsibility',
    period: '2026 - Sekarang',
    position: 'Wakil Ketua 2 Departemen Media dan Informasi',
    organization: 'Himpunan Mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Lampung',
    cabinet: 'Kabinet Sankara',
    status: 'present',
    image: 'images/experience/ch06-hmj-wakadep.jpg',
    imageAlt: 'Poster kepengurusan Egi Rivaldi sebagai Wakil Ketua 2 Departemen Media dan Informasi HMJ Teknologi Informasi Kabinet Sankara',
    imageFit: 'contain',
    description:
      'Melanjutkan perjalanan kepemimpinan dengan mengemban amanah sebagai Wakil Ketua 2 Departemen Media dan Informasi Himpunan Mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Lampung. Posisi ini menjadi kesempatan untuk memperkuat kemampuan kepemimpinan, koordinasi, kolaborasi, serta pendampingan tim dalam mendukung berbagai program kerja dan kegiatan organisasi.',
    contributions: [
      'Steering Committee (SC) PDD Bangun Bersama HMJ TI 2026.',
      'Steering Committee (SC) PDD TECHLEAD 2026 (LDKM) Jurusan Teknologi Informasi.'
    ]
  }
];

export const educationData = [
  {
    period: '2024 s.d. Sekarang',
    org: 'Politeknik Negeri Lampung',
    role: 'D3 Manajemen Informatika, Jurusan Teknologi Informasi',
    detail:
      'Fokus kuliah: Pemrograman Web Framework, Pemrograman Mobile, Sistem Basis Data & SQL I-II, PBO, Analisis & Perancangan Sistem Informasi, Jaringan, dan Keamanan Sistem Informasi.'
  },
  {
    period: '2021 s.d. 2024',
    org: 'Sekolah Menengah Kejuruan (SMK)',
    role: 'Kompetensi Keahlian Teknik Komputer dan Jaringan (TKJ)',
    detail:
      'Mendalami instalasi perangkat keras, administrasi sistem operasi, dan rancang bangun jaringan komputer lokal.'
  },
  {
    period: '2012 s.d. 2021',
    org: 'Pendidikan Dasar & Menengah Pertama',
    role: 'SD (2012 s.d. 2018) & SMP (2018 s.d. 2021)',
    detail:
      'Menyelesaikan pendidikan dasar enam tahun dan pendidikan menengah pertama tiga tahun sebelum masuk ke jurusan kejuruan teknologi.'
  }
];

export const journeyTabs = [
  {
    id: 'organisasi',
    tabLabel: 'Pimpin divisi media',
    panelTitle: 'Kepemimpinan organisasi mahasiswa & sekolah',
    panelIntro: 'Aktif mengelola komunikasi visual, publikasi kegiatan teknologi, dan kolaborasi antarhimpunan di lingkungan Politeknik Negeri Lampung.',
    entries: [
      {
        period: '2025/2026',
        org: 'HIMA Polinela IT Center (Prodi MI)',
        role: 'Ketua Divisi Media dan Informasi',
        detail: 'Memimpin tim publikasi dan informasi himpunan setelah sebelumnya berperan sebagai Anggota Divisi Media dan Informasi pada periode 2024/2025.'
      },
      {
        period: '2025/2026',
        org: 'HMJ Teknologi Informasi Polinela',
        role: 'Wakil Ketua 2 Departemen Media dan Informasi',
        detail: 'Mengkoordinasikan alur media jurusan setelah menjalani peran Staff Muda/Staff Ahli Departemen Media dan Informasi pada periode 2024/2025.'
      },
      {
        period: 'Sem 1 s.d. 3',
        org: 'UKM Olahraga Politeknik Negeri Lampung',
        role: 'Anggota Aktif Divisi Badminton',
        detail: 'Berpartisipasi aktif dalam kegiatan rutin latihan dan keorganisasian divisi bulu tangkis kampus.'
      },
      {
        period: '2023/2024',
        org: 'OSIS & Ekstrakurikuler SMK',
        role: 'Anggota OSIS (1 Periode) & Drumband',
        detail: 'Terlibat dalam kepengurusan kegiatan siswa periode 2023/2024 serta ekstrakurikuler Drumband di kelas 11.'
      }
    ]
  },
  {
    id: 'lapangan',
    tabLabel: 'Tangani praktik lapangan',
    panelTitle: 'Praktik kerja lapangan & kunjungan industri',
    panelIntro: 'Pengalaman langsung menangani infrastruktur perangkat keras instansi dan mempelajari otomasi industri sejak masa pendidikan kejuruan.',
    entries: [
      {
        period: 'Jan s.d. Mar 2023',
        org: 'Balai Pemasyarakatan (Bapas) Kelas II Kotabumi',
        role: 'Praktik Kerja Lapangan (PKL) IT',
        detail: 'Menangani perbaikan perangkat keras komputer kantor serta membantu pemantauan alur surat masuk dan surat keluar melalui aplikasi instansi.'
      },
      {
        period: 'Desember 2023',
        org: 'Proactive Robotics Education, Yogyakarta',
        role: 'Kunjungan Industri Pendidikan Robotika',
        detail: 'Mempelajari perakitan sistem kendali, sensor otomasi, dan penerapan edukasi robotika terapan.'
      },
      {
        period: 'Desember 2023',
        org: 'PT Sri Rejeki Isman Tbk (Sritex), Solo',
        role: 'Kunjungan Industri Manufaktur',
        detail: 'Mengamati tata kelola operasional terpadu dan infrastruktur teknologi produksi berskala besar.'
      }
    ]
  },
  {
    id: 'pendidikan',
    tabLabel: 'Tempuh studi informatika',
    panelTitle: 'Riwayat pendidikan formal & fondasi keahlian',
    panelIntro: 'Berangkat dari fondasi jaringan komputer di SMK hingga mendalami rekayasa perangkat lunak, basis data, dan sistem informasi di perguruan tinggi vokasi.',
    entries: [
      {
        period: '2024 s.d. Sekarang',
        org: 'Politeknik Negeri Lampung',
        role: 'D3 Manajemen Informatika, Jurusan Teknologi Informasi',
        detail: 'Fokus kuliah: Pemrograman Web Framework, Pemrograman Mobile, Sistem Basis Data & SQL I-II, PBO, Analisis & Perancangan Sistem Informasi, Jaringan, dan Keamanan Sistem Informasi.'
      },
      {
        period: '2021 s.d. 2024',
        org: 'Sekolah Menengah Kejuruan (SMK)',
        role: 'Kompetensi Keahlian Teknik Komputer dan Jaringan (TKJ)',
        detail: 'Mendalami instalasi perangkat keras, administrasi sistem operasi, dan rancang bangun jaringan komputer lokal.'
      },
      {
        period: '2012 s.d. 2021',
        org: 'Pendidikan Dasar & Menengah Pertama',
        role: 'SD (2012 s.d. 2018) & SMP (2018 s.d. 2021)',
        detail: 'Menyelesaikan pendidikan dasar enam tahun dan pendidikan menengah pertama tiga tahun sebelum masuk ke jurusan kejuruan teknologi.'
      }
    ]
  },
  {
    id: 'sertifikat',
    tabLabel: 'Kelola arsip sertifikat',
    panelTitle: 'Kompetisi nasional, pelatihan, & sertifikasi',
    panelIntro: 'Selama perkuliahan aktif mengikuti kompetisi tingkat nasional, pelatihan intensif, dan bootcamp pengembangan perangkat lunak.',
    entries: []
  }
];

export const certificatesData = [
  {
    id: 'uti-smart-device-3rd-winner',
    category: 'Prestasi Nasional',
    date: '28 November 2026',
    title: 'Juara 3 Lomba Smart Device (Gebyar Mahasiswa FTIK 2026)',
    issuer: 'Fakultas Teknik dan Ilmu Komputer, Universitas Teknokrat Indonesia',
    credentialId: '546/UTI/FTIK/B.1.2/XI/2026',
    description:
      'Meraih Juara 3 pada Lomba Smart Device dalam rangka Gebyar Mahasiswa Fakultas Teknik dan Ilmu Komputer (FTIK) Universitas Teknokrat Indonesia Tahun 2026, ajang kompetisi tingkat nasional untuk mengembangkan potensi dan prestasi mahasiswa.',
    image: 'images/certificates/cert-uti-smart-device-3rd-winner.jpg',
    verifyUrl: null
  },
  {
    id: 'itechno-3rd-winner',
    category: 'Prestasi Nasional',
    date: 'September 2026',
    title: '3rd Place Winner: Internet of Things Competition (ITechno Cup 2026)',
    issuer: 'HIMATIK, Politeknik Negeri Jakarta',
    credentialId: '1709/PL3.13/SRt/ITECHNO CUP/HIMATIK PNJ/IX/2026',
    description:
      'Meraih Juara 3 pada ajang kompetisi nasional Internet of Things Competition di ITechno Cup 2026 bersama tim Bit4Bit (Silvia Nanda Agustin, Egi Rivaldi, M Haidir Septian) yang diselenggarakan oleh HIMATIK Politeknik Negeri Jakarta.',
    image: 'images/certificates/cert-itechno-3rd-winner.jpg',
    verifyUrl: null
  },
  {
    id: 'dicoding-backend-js',
    category: 'Sertifikasi Kompetensi',
    date: '09 Desember 2025',
    title: 'Belajar Back-End Pemula dengan JavaScript',
    issuer: 'Dicoding Indonesia',
    credentialId: '1OP8JODYVPQK',
    description:
      'Menyelesaikan kelas kompetensi pengembangan layanan Back-End dan RESTful API menggunakan JavaScript serta Node.js di Dicoding Academy (berlaku hingga 09 Desember 2028).',
    image: 'images/certificates/cert-dicoding-backend-js.jpg',
    verifyUrl: 'https://www.dicoding.com/certificates/1OP8JODYVPQK'
  },
  {
    id: 'dicoding-dasar-js',
    category: 'Sertifikasi Kompetensi',
    date: '25 November 2025',
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    credentialId: '98XWO16WLZM3',
    description:
      'Menyelesaikan kelas fundamental pemrograman JavaScript modern meliputi struktur data, pemrograman fungsional, OOP, dan pemrosesan asinkron (berlaku hingga 25 November 2028).',
    image: 'images/certificates/cert-dicoding-dasar-js.jpg',
    verifyUrl: 'https://www.dicoding.com/certificates/98XWO16WLZM3'
  },
  {
    id: 'dicoding-aws-cloud',
    category: 'Sertifikasi Kompetensi',
    date: '25 November 2025',
    title: 'Belajar Dasar Cloud dan Gen AI di AWS',
    issuer: 'Dicoding Indonesia',
    credentialId: 'N9ZO2RD36PG5',
    description:
      'Mempelajari arsitektur komputasi awan (Cloud Computing), keamanan infrastruktur, serta penerapan Generative AI di layanan Amazon Web Services (berlaku hingga 25 November 2028).',
    image: 'images/certificates/cert-dicoding-aws-cloud.jpg',
    verifyUrl: 'https://www.dicoding.com/certificates/N9ZO2RD36PG5'
  },
  {
    id: 'dicoding-dasar-ai',
    category: 'Sertifikasi Kompetensi',
    date: '18 November 2025',
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    credentialId: 'MEPJ205RLP3V',
    description:
      'Mempelajari konsep fundamental Artificial Intelligence, pemanfaatan data, Machine Learning, hingga Deep Learning di Dicoding Academy (berlaku hingga 18 November 2028).',
    image: 'images/certificates/cert-dicoding-dasar-ai.jpg',
    verifyUrl: 'https://www.dicoding.com/certificates/MEPJ205RLP3V'
  },
  {
    id: 'innovation4force-committee',
    category: 'Kepanitiaan Internasional',
    date: '14 - 15 Oktober 2026',
    title: 'Organizing Committee Member: Innovation 4Force 2026',
    issuer: 'Politeknik Negeri Lampung',
    credentialId: '5281/DST/PL15/DT.01/2026',
    description:
      'Berperan sebagai anggota panitia pelaksana kompetisi internasional Innovation 4Force 2026 bertema "Tech and Creativity in Action" yang melibatkan peserta dari Indonesia, Kamboja, Vietnam, Thailand, dan Malaysia.',
    image: 'images/certificates/cert-innovation4force-committee.jpg',
    verifyUrl: null
  },
  {
    id: 'itechno-participant',
    category: 'Kompetisi Nasional',
    date: 'September 2026',
    title: 'Participant: Internet of Things Competition (ITechno Cup 2026)',
    issuer: 'HIMATIK, Politeknik Negeri Jakarta',
    credentialId: '834/PL3.13/SRt/ITECHNO CUP/HIMATIK PNJ/IX/2026',
    description:
      'Berpartisipasi sebagai peserta kompetisi Internet of Things Competition pada ajang ITechno Cup 2026 mewakili tim Bit4Bit.',
    image: 'images/certificates/cert-itechno-participant.jpg',
    verifyUrl: null
  },
  {
    id: 'impression-specta-2026',
    category: 'Kompetisi Nasional',
    date: '31 Mei 2026',
    title: 'Peserta: IMPRESSION X SPECTA 2026 Se-Nasional',
    issuer: 'FORMATIF FKIP Universitas Lampung',
    credentialId: '017/C/KETUM/FORMATIF/FKIP/UL/V/2026',
    description:
      'Peserta ajang nasional IMPRESSION X SPECTA 2026 (Informatic Student Competition X Showcasing Potential, Education, Creativity, Technology, and Achievement) oleh FORMATIF FKIP Universitas Lampung.',
    image: 'images/certificates/cert-impression-specta-2026.jpg',
    verifyUrl: null
  },
  {
    id: 'commbat-volunteer-2026',
    category: 'Volunteer',
    date: '9 - 10 Juli 2026',
    title: 'Volunteer: COMMBAT (Communication Battle) 2026',
    issuer: 'Prodi Ilmu Komunikasi Universitas Bandar Lampung',
    credentialId: null,
    description:
      'Berkontribusi sebagai Volunteer dalam mendukung kelancaran penyelenggaraan COMMBAT (Communication Battle) 2026 di Bandar Lampung.',
    image: 'images/certificates/cert-commbat-volunteer-2026.jpg',
    verifyUrl: null
  }
];
