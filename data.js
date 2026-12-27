/**
 * ============================================================================
 * DATA PORTOFOLIO PRIBADI (Satu-satunya file yang perlu Anda edit)
 * ============================================================================
 * Panduan singkat:
 * 1. Format teks bilingual: { id: "Bahasa Indonesia", en: "English" }
 *    Jika malas mengisi EN, cukup tulis string biasa: "Teks Indonesia"
 *    atau kosongkan `en: ""` — web otomatis memakai teks Indonesia.
 * 2. Auto-hide: Nilai kosong ("") otomatis tidak ditampilkan (tidak ada tombol mati).
 *    Tab yang daftarnya kosong (mis. `certifications: []`) otomatis disembunyikan dari sidebar.
 * 3. Draft vs Tayang: Ubah `visible: false` untuk menyembunyikan item sementara.
 * 4. Beranda: Ubah `pinned: true` pada Proyek/Riwayat unggulan agar tampil di Beranda.
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  meta: {
    defaultLang: "id",
    siteTitle: {
      id: "Ilham Maulana Cakra Dwi Noto — Portofolio Personal",
      en: "Ilham Maulana Cakra Dwi Noto — Personal Portfolio"
    },
    ogSummary: {
      id: "Portofolio dari Ilham Maulana Cakra Dwi Noto — Software Engineer, AI & Data Science.",
      en: "Portfolio of Ilham Maulana Cakra Dwi Noto — Software Engineer, AI & Data Science."
    }
  },

  profile: {
    name: "Ilham Maulana Cakra Dwi Noto",
    initials: "IM",
    headline: {
      id: "Software Engineer · AI & Data Science",
      en: "Software Engineer · AI & Data Science"
    },
    domicile: {
      id: "Bekasi, Indonesia",
      en: "Bekasi, Indonesia"
    },
    // Ganti ke "./assets/profile.jpg" setelah Anda menaruh foto asli di folder assets/
    avatarUrl: "./assets/profile.jpg",
    bio: {
      id: "Mahasiswa tingkat akhir Teknik Informatika yang berfokus pada pengembangan perangkat lunak (web, aplikasi lintas-platform, dan indie game) serta penerapan AI dan Data Science. Terbiasa membangun proyek dari awal hingga deployment menggunakan JavaScript/TypeScript, React, Node.js, dan C#/.NET. Terbuka untuk peluang proyek freelance, program pelatihan (training), maupun posisi kerja full-time.",
      en: "Final-year Informatics Engineering student focused on software development (web, cross-platform apps, and indie games) alongside applied AI and Data Science. Experienced in building projects from scratch to deployment using JavaScript/TypeScript, React, Node.js, and C#/.NET. Open to freelance projects, training programs, and full-time roles."
    },
    availability: {
      show: true, // Ubah ke false jika ingin menyembunyikan status ini
      text: {
        id: "Terbuka untuk Freelance, Training & Full-Time",
        en: "Open to Freelance, Training & Full-Time"
      }
    },
    cv: {
      // Isi "./assets/cv.pdf" atau URL eksternal (mis. Google Drive) jika file CV sudah siap
      url: "",
      filename: "CV-Ilham-Maulana-Cakra-Dwi-Noto.pdf",
      updatedLabel: {
        id: "",
        en: ""
      }
    }
  },

  // Khusus kontak bisnis & tautan profesional (sosial media kasual tidak dicantumkan)
  // Kosongkan ("") field mana pun untuk menyembunyikannya otomatis
  contacts: {
    email: "ilhammaulana9000@gmail.com",
    // Format internasional angka saja tanpa '+' atau '0' di depan
    whatsapp: "62895384221686",
    whatsappMessage: {
      id: "Halo Ilham, saya melihat portofolio Anda dan ingin berdiskusi lebih lanjut.",
      en: "Hello Ilham, I viewed your portfolio and would like to discuss further."
    },
    github: "https://github.com/IlhamMaulanaCakra",
    linkedin: "https://www.linkedin.com/in/ilham-maulana-cdn/"
  },

  // Daftar Proyek, Thesis, dan Karya (urut tampil sesuai urutan di array ini)
  // group: "academic" (Proyek Akademik / Kuliah) | "independent" (Proyek Independen / Side Projects)
  // status: "Thesis" | "On Progress" | "Prototype" | "Beta" | "Internal" | "Completed"
  // type: "software" | "ai-data" | "research"
  projects: [
    {
      id: "halozy-thesis",
      group: "academic",
      visible: true,
      pinned: true,
      year: "2026",
      type: "research",
      status: "Thesis",
      title: {
        id: "Halozy — Platform Teman Curhat Berbasis Web dengan Chatbot Cerdas (LLM & SVM)",
        en: "Halozy — Web-Based Listening Companion Platform with Intelligent Chatbot (LLM & SVM)"
      },
      summary: {
        id: "Aplikasi web teman curhat berbasis AI (persona Ozy) dengan pendekatan privasi local-first (zero-retention tanpa login) dan deteksi dini krisis emosional yang otomatis menampilkan direktori layanan bantuan profesional.",
        en: "AI listening companion web app (Ozy persona) built with a local-first zero-retention privacy approach (no login required) and early emotional crisis detection that automatically surfaces professional helpline directories."
      },
      stack: [
        "React 19",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "Vercel Serverless",
        "Google Gemini API",
        "Linear SVM & TF-IDF",
        "LocalStorage (JSON)"
      ],
      details: {
        id: "Seluruh riwayat percakapan disimpan lokal di perangkat pengguna dengan opsi ekspor/impor JSON serta enkripsi sisi klien, dilengkapi filter kata kasar dan sanitasi input.",
        en: "All conversation history stays local on the user's device with JSON export/import and client-side encryption, backed by profanity filtering and input sanitization."
      },
      methodology: {
        id: "Klasifikasi teks lokal berbasis Linear SVM + TF-IDF Word Vectorizer murni di TypeScript (16 kategori emosi, stopword & bigram Bahasa Indonesia) dan hard crisis gate zero-latency sebelum meneruskan percakapan ke Google Gemini API (AI Studio) dengan fallback offline empatik.",
        en: "Client-side Linear SVM + TF-IDF text classification implemented in pure TypeScript (16 emotional categories, Indonesian stopword & bigram processing) paired with a zero-latency hard crisis gate before routing conversations to Google Gemini API (AI Studio) with empathetic offline fallback."
      },
      metrics: {
        id: "Skripsi / Tugas Akhir — tahap menunggu persidangan. Terdeploy penuh dengan rujukan layanan krisis Indonesia (SEJIWA 119 Ext 8, Yayasan Pulih, Into The Light Indonesia).",
        en: "Undergraduate thesis — awaiting thesis defense. Fully deployed with Indonesian crisis helpline routing (SEJIWA 119 Ext 8, Yayasan Pulih, Into The Light Indonesia)."
      },
      imageUrl: "",
      links: {
        repo: "https://github.com/IlhamMaulanaCakra/Halozy-Chatbot",
        demo: "https://halozy-chatbot.vercel.app",
        paper: "",
        docs: ""
      }
    },
    {
      id: "kkp-kalkulator-nilai-mts",
      group: "academic",
      visible: true,
      pinned: false,
      year: "2024",
      type: "software",
      status: "Internal",
      title: {
        id: "Sistem Kalkulator Nilai Semester MTs Miftahul Huda Berbasis Java NetBeans",
        en: "MTs Miftahul Huda Semester Grade Calculator System (Java NetBeans)"
      },
      summary: {
        id: "Proyek Kuliah Kerja Praktik (KKP) — aplikasi desktop pengolahan nilai semester untuk keperluan internal sekolah. Kepemilikan dan kode sumber berada pada pihak yayasan/sekolah.",
        en: "Practical Work (KKP) project — desktop semester grade processing app for internal school use. Ownership and source code belong to the institution."
      },
      stack: ["Java Swing", "Apache NetBeans"],
      details: { id: "", en: "" },
      methodology: { id: "", en: "" },
      metrics: { id: "", en: "" },
      imageUrl: "",
      links: { repo: "", demo: "", paper: "", docs: "" }
    },
    {
      id: "rhythm-danmaku",
      group: "independent",
      visible: true,
      pinned: true,
      year: "2026",
      type: "software",
      status: "On Progress",
      title: {
        id: "Rhythm Danmaku",
        en: "Rhythm Danmaku"
      },
      summary: {
        id: "Game indie rhythm bullet-hell lintas-platform (Windows & Android) dengan arsitektur shared Core dan backend cloud untuk leaderboard serta sinkronisasi profil pemain.",
        en: "Cross-platform indie rhythm bullet-hell game (Windows & Android) featuring a shared Core architecture and cloud backend for leaderboards and profile sync."
      },
      stack: [
        "C#",
        ".NET 9",
        "Raylib-cs",
        "SkiaSharp (Android)",
        "Cloudflare Workers",
        "TypeScript"
      ],
      details: {
        id: "Berbagi satu pustaka inti gameplay dan aset antara build desktop Windows (WinExe) dan Android (APK/AAB) untuk menjaga konsistensi mekanik.",
        en: "Shares a single core gameplay library and asset pipeline across Windows desktop (WinExe) and Android (APK/AAB) builds for consistent mechanics."
      },
      methodology: {
        id: "Modular C# Core + renderer spesifik platform (Raylib-cs & SkiaSharp) serta API Cloudflare Workers dengan sync code profil dan run token anti-cheat.",
        en: "Modular C# Core with platform-specific renderers (Raylib-cs & SkiaSharp) plus a Cloudflare Workers API providing profile sync codes and anti-cheat run tokens."
      },
      metrics: {
        id: "Build publik tersedia untuk dimainkan/diuji melalui halaman itch.io (pengembangan berlanjut).",
        en: "Playable build available on itch.io (ongoing development)."
      },
      imageUrl: "",
      links: {
        repo: "",
        demo: "https://ilhamskuy.itch.io/rhythm-danmaku",
        paper: "",
        docs: ""
      }
    },
    {
      id: "audio-visualizer",
      group: "independent",
      visible: true,
      pinned: true,
      year: "2026",
      type: "software",
      status: "Beta",
      title: {
        id: "Audio Visualizer",
        en: "Audio Visualizer"
      },
      summary: {
        id: "Pemutar audio lokal-utama (IndexedDB) dengan playlist, visualizer spektrum bergaya NCS, sinkronisasi lirik & warna, serta fitur ekspor video MP4.",
        en: "Local-first audio player (IndexedDB) featuring playlists, NCS-style spectrum visualizer, lyrics & color synchronization, and MP4 video export."
      },
      stack: [
        "HTML5",
        "CSS",
        "JavaScript",
        "Web Audio API",
        "IndexedDB",
        "Node.js",
        "FFmpeg (Opsional)"
      ],
      details: {
        id: "Dibangun tanpa dependensi npm eksternal; lagu, sampul album, dan playlist tersimpan lokal di browser dengan helper pencarian metadata ringan di server.",
        en: "Built with zero external npm dependencies; tracks, covers, and playlists persist locally in the browser with lightweight server-side metadata helpers."
      },
      methodology: {
        id: "Analisis frekuensi real-time lewat Web Audio API + Canvas, sinkronisasi lirik/romaji di Web Worker, dan ekspor MP4 bawaan browser (opsional re-encode H.264/AAC via FFmpeg lokal).",
        en: "Real-time frequency analysis via Web Audio API + Canvas, lyrics/romaji sync via Web Worker, and browser-native MP4 export (optional local FFmpeg H.264/AAC re-encoding)."
      },
      metrics: {
        id: "Versi Beta aktif digunakan sebagai personal tools di web maupun lokal.",
        en: "Beta build actively used as a personal web and local tool."
      },
      imageUrl: "",
      links: {
        repo: "",
        demo: "https://audio-visualizer-lime.vercel.app",
        paper: "",
        docs: ""
      }
    },
    {
      id: "kaela-forge-rhythm",
      group: "independent",
      visible: true,
      pinned: true,
      year: "2026",
      type: "software",
      status: "On Progress",
      title: {
        id: "Kaela's Forge — Rhythm Fan Game",
        en: "Kaela's Forge — Pixel Rhythm Fan Game"
      },
      summary: {
        id: "Fan game ritme pixel-art 16-bit (1-button) dengan siklus siang-malam (2D Cave Mining 126 BPM & Nighttime Forging 80 BPM) dan dukungan kontrol sentuh mobile.",
        en: "16-bit 1-button pixel rhythm fan game featuring a day-night loop (126 BPM 2D Cave Mining & 80 BPM Nighttime Forging) with portrait mobile touch controls."
      },
      stack: [
        "HTML5 Canvas",
        "JavaScript (ES Modules)",
        "Web Audio API",
        "Python (Pillow)"
      ],
      details: {
        id: "Dibangun zero-dependency memakai kanvas pixel 320×180 (skala presisi 4×) + overlay UI HD 1280×720, serta studio peninjau 307 frame sprite pixel.",
        en: "Zero-dependency engine using a native 320×180 pixel canvas (exact 4× scaling) with a 1280×720 HD UI overlay and a built-in 307-frame pixel sprite viewer."
      },
      methodology: {
        id: "Sinkronisasi beat presisi berbasis Web Audio API + kalibrasi offset audio, dan generasi aset sprite pixel terotomatisasi lewat skrip Python/Pillow.",
        en: "Sample-accurate Web Audio API beat scheduling with audio calibration offset, paired with automated pixel sprite generation via Python/Pillow scripts."
      },
      metrics: {
        id: "Prototipe dapat dimainkan langsung di desktop maupun browser mobile.",
        en: "Playable directly in desktop and mobile browsers."
      },
      imageUrl: "",
      links: {
        repo: "https://github.com/IlhamMaulanaCakra/kaela-forge-rhythm",
        demo: "https://kaela-forge-rhythm.vercel.app",
        paper: "",
        docs: ""
      }
    }
  ],

  // Riwayat Pendidikan & Kuliah Kerja Praktik
  // category: "education" | "kkp" | "work" | "organization"
  history: [
    {
      visible: true,
      pinned: true,
      category: "education",
      period: { id: "2021 — Sekarang", en: "2021 — Present" },
      title: {
        id: "S1 Teknik Informatika",
        en: "B.Sc. in Informatics Engineering"
      },
      organization: {
        id: "Universitas Pelita Bangsa",
        en: "Pelita Bangsa University"
      },
      location: {
        id: "Kab. Bekasi, Indonesia",
        en: "Bekasi Regency, Indonesia"
      },
      summary: {
        id: "Mahasiswa tingkat akhir (tahap menunggu persidangan skripsi) dengan fokus pada rekayasa perangkat lunak, AI, Big Data, dan Data Science.",
        en: "Final-year undergraduate (awaiting thesis defense) focusing on software engineering, AI, Big Data, and Data Science."
      },
      details: {
        id: [
          "Menyusun skripsi Halozy mengenai chatbot teman curhat berbasis Large Language Model (Google Gemini API) dan klasifikasi risiko emosional lokal berbasis Linear SVM + TF-IDF.",
          "Mempelajari mata kuliah inti Rekayasa Perangkat Lunak, Kecerdasan Buatan, Big Data, dan Data Science.",
          "Menyelesaikan Kuliah Kerja Praktik (KKP) pada tahun 2024 di MTs Miftahul Huda."
        ],
        en: [
          "Authored undergraduate thesis Halozy combining Large Language Models (Google Gemini API) and local Linear SVM + TF-IDF emotional risk classification.",
          "Completed core coursework in Software Engineering, Artificial Intelligence, Big Data, and Data Science.",
          "Completed Practical Work (KKP) in 2024 at MTs Miftahul Huda."
        ]
      }
    },
    {
      visible: true,
      pinned: true,
      category: "kkp",
      period: { id: "Maret — Juni 2024", en: "March — June 2024" },
      title: {
        id: "Mahasiswa Kuliah Kerja Praktik (KKP)",
        en: "Practical Work Student (KKP)"
      },
      organization: {
        id: "MTs Miftahul Huda",
        en: "MTs Miftahul Huda"
      },
      location: {
        id: "Sukawangi, Kab. Bekasi",
        en: "Sukawangi, Bekasi Regency"
      },
      summary: {
        id: "Merancang dan membangun aplikasi desktop Sistem Kalkulator Nilai Semester MTs Miftahul Huda Berbasis Java NetBeans.",
        en: "Designed and built the Java NetBeans Semester Grade Calculator desktop application for MTs Miftahul Huda."
      },
      details: {
        id: [
          "Mengotomatiskan perhitungan nilai akhir berbobot (40% nilai harian, 30% PTS, 30% PAS) beserta validasi kelulusan KKM (≥ 75).",
          "Mengimplementasikan antarmuka desktop Java Swing (JFrame & JTable) dan fitur cetak laporan nilai PDF melalui dialog cetak sistem.",
          "Diserahkan untuk kebutuhan operasional sekolah (kepemilikan kode sumber berada pada pihak yayasan/sekolah)."
        ],
        en: [
          "Automated weighted final grade calculations (40% daily scores, 30% midterm, 30% final exam) with KKM pass validation (≥ 75).",
          "Built the desktop interface using Java Swing (JFrame & JTable) with PDF grade report printing via system print dialog.",
          "Delivered for internal school operations (source code ownership remains with the institution)."
        ]
      }
    }
  ],

  // Sertifikasi & Pelatihan — kosong untuk sementara (tab otomatis disembunyikan dari sidebar)
  // Contoh penambahan nanti (TOEFL / JLPT):
  // {
  //   visible: true,
  //   title: { id: "JLPT N4 / TOEFL ITP", en: "JLPT N4 / TOEFL ITP" },
  //   issuer: "Nama Lembaga Penyelenggara",
  //   year: "2027",
  //   details: { id: "Skor atau catatan singkat.", en: "Score or brief note." },
  //   credentialUrl: ""
  // }
  certifications: [],

  // Keahlian & Tools (tanpa progress bar — dikelompokkan berdasarkan bukti pemakaian)
  skillGroups: [
    {
      visible: true,
      name: {
        id: "Pengembangan Web & Perangkat Lunak",
        en: "Web & Software Engineering"
      },
      items: [
        {
          name: "HTML5, CSS & Tailwind CSS",
          context: {
            id: "Pembangunan antarmuka web responsif dan arsitektur web ringan",
            en: "Responsive web interfaces and lightweight web architecture"
          }
        },
        {
          name: "JavaScript, TypeScript & React",
          context: {
            id: "Pengembangan aplikasi web interaktif (termasuk frontend Halozy dan tools web)",
            en: "Interactive web application development (including Halozy frontend and web utilities)"
          }
        },
        {
          name: "C# & .NET 9 (Raylib-cs & SkiaSharp)",
          context: {
            id: "Pengembangan aplikasi dan game lintas-platform Windows & Android dengan shared Core",
            en: "Cross-platform Windows & Android app and game development with a shared Core"
          }
        },
        {
          name: "Java (Swing / Apache NetBeans)",
          context: {
            id: "Pembuatan aplikasi desktop Sistem Kalkulator Nilai Semester pada KKP",
            en: "Desktop Semester Grade Calculator application built during Practical Work (KKP)"
          }
        }
      ]
    },
    {
      visible: true,
      name: {
        id: "AI, Data Science & Big Data",
        en: "AI, Data Science & Big Data"
      },
      items: [
        {
          name: "Google Gemini API (LLM)",
          context: {
            id: "Integrasi chatbot empatik (persona Ozy), prompt engineering, dan analisis sentimen JSON",
            en: "Empathetic chatbot integration (Ozy persona), prompt engineering, and JSON sentiment parsing"
          }
        },
        {
          name: "NLP & Linear SVM / TF-IDF",
          context: {
            id: "Klasifikasi 16 kategori emosi secara lokal di sisi klien dan hard crisis gate (Halozy)",
            en: "Client-side 16-emotion text classification and hard crisis gate safety layer (Halozy)"
          }
        },
        {
          name: "Big Data & Data Science",
          context: {
            id: "Fondasi perkuliahan Teknik Informatika serta pra-pemrosesan teks Bahasa Indonesia",
            en: "Informatics coursework foundation and Indonesian text preprocessing pipelines"
          }
        }
      ]
    },
    {
      visible: true,
      name: {
        id: "Indie Game & Audio/Visual Interaktif",
        en: "Indie Game & Interactive Audio/Visual"
      },
      items: [
        {
          name: "HTML5 Canvas & Web Audio API",
          context: {
            id: "Game ritme pixel-art (Kaela's Forge) dan visualizer spektrum audio dengan ekspor MP4",
            en: "Pixel-art rhythm game (Kaela's Forge) and spectrum audio visualizer with MP4 export"
          }
        },
        {
          name: "Arsitektur Game Lintas-Platform",
          context: {
            id: "Berbagi logika inti C# antara desktop dan Android serta otomasi sprite pixel (Python/Pillow)",
            en: "Sharing C# core logic between desktop and Android plus Python/Pillow sprite pipelines"
          }
        }
      ]
    },
    {
      visible: true,
      name: {
        id: "Backend, Privasi & Tools",
        en: "Backend, Privacy & Tools"
      },
      items: [
        {
          name: "Node.js, Express, Vercel Serverless & Cloudflare Workers",
          context: {
            id: "Pembangunan REST API, rate limiting, leaderboard game, dan sinkronisasi cloud",
            en: "REST APIs, rate limiting, game leaderboards, and cloud synchronization services"
          }
        },
        {
          name: "Local-First Storage (LocalStorage, IndexedDB & JSON)",
          context: {
            id: "Penyimpanan lokal berorientasi privasi tanpa basis data wajib dan enkripsi sisi klien",
            en: "Privacy-oriented local persistence without mandatory login and client-side encryption"
          }
        },
        {
          name: "Git, GitHub, Vercel & VS Code",
          context: {
            id: "Kontrol versi, deployment otomatis ke Vercel, dan manajemen environment variables",
            en: "Version control, automated Vercel deployments, and environment variable management"
          }
        }
      ]
    }
  ]
};
