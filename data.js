/**
 * ============================================================================
 * DATA PORTOFOLIO PRIBADI (Satu-satunya file yang perlu Anda edit)
 * ============================================================================
 * Panduan singkat:
 * 1. Format teks bilingual: { id: "Bahasa Indonesia", en: "English" }
 *    Jika malas mengisi EN, cukup tulis string biasa: "Teks Indonesia"
 *    atau kosongkan `en: ""` — web otomatis memakai teks Indonesia.
 * 2. Auto-hide: Nilai kosong ("") otomatis tidak ditampilkan (tidak ada tombol mati).
 * 3. Draft vs Tayang: Ubah `visible: false` untuk menyembunyikan item sementara.
 * 4. Beranda: Ubah `pinned: true` pada 2-3 Proyek/Riwayat unggulan agar tampil di Beranda.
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
      id: "Mahasiswa IT yang berfokus pada pengembangan perangkat lunak, AI & Data Science, arsitektur web ringan, serta pengembangan indie game. Terbiasa membangun aplikasi dari perancangan hingga deployment menggunakan HTML5, JavaScript, Node.js, dan alur kerja berbasis data. Saat ini terbuka untuk peluang proyek freelance, program pelatihan (training), maupun posisi kerja full-time.",
      en: "IT undergraduate focused on software engineering, AI & data science, lightweight web architecture, and indie game development. Experienced in building applications from design to deployment using HTML5, JavaScript, Node.js, and data-driven workflows. Currently open to freelance projects, training programs, and full-time roles."
    },
    availability: {
      show: true, // Ubah ke false jika ingin menyembunyikan status ini
      text: {
        id: "Terbuka untuk Freelance, Training & Full-Time",
        en: "Open to Freelance, Training & Full-Time"
      }
    },
    cv: {
      // Bisa file lokal "./assets/cv.pdf" atau URL eksternal (mis. Google Drive)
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
    // Gunakan format internasional angka saja tanpa '+' atau '0' di depan (contoh: 6281234567890)
    whatsapp: "62895384221686",
    whatsappMessage: {
      id: "Halo Ilham, saya melihat portofolio Anda dan ingin berdiskusi lebih lanjut.",
      en: "Hello Ilham, I viewed your portfolio and would like to discuss further."
    },
    github: "https://github.com/IlhamMaulanaCakra",
    linkedin: "https://www.linkedin.com/in/ilham-maulana-cdn/"
  },

  // Daftar Proyek, Thesis, dan Karya (urut tampil sesuai urutan di array ini)
  // Status yang didukung: "Thesis" | "On Progress" | "Prototype" | "Internal" | "Completed"
  // Tipe yang didukung: "software" | "ai-data" | "research"
  projects: [
    {
      id: "thesis-predictive-analytics",
      visible: true,
      pinned: true, // Tampil di ringkasan Beranda
      year: "2026",
      type: "research",
      status: "Thesis",
      title: {
        id: "Model Prediktif Berbasis Machine Learning untuk Deteksi Anomali Data Operasional",
        en: "Machine Learning Predictive Model for Operational Data Anomaly Detection"
      },
      summary: {
        id: "Penelitian skripsi/thesis yang membandingkan arsitektur ensemble dan gradient boosting pada data deret waktu berdimensi tinggi.",
        en: "Thesis research comparing ensemble and gradient boosting architectures on high-dimensional time-series data."
      },
      stack: ["Python", "Scikit-Learn", "PyTorch", "Pandas", "LaTeX"],
      details: {
        id: "Berfokus pada penanganan ketidakseimbangan kelas dan pengurangan false-positive agar model layak dipakai sebagai sistem peringatan dini.",
        en: "Focused on handling class imbalance and reducing false positives so the model is practical as an early-warning pipeline."
      },
      methodology: {
        id: "Pra-pemrosesan sliding window, seleksi fitur berbasis SHAP, validasi silang temporal (TimeSeriesSplit), dan uji signifikansi statistik.",
        en: "Sliding-window preprocessing, SHAP-based feature selection, temporal cross-validation (TimeSeriesSplit), and statistical significance testing."
      },
      metrics: {
        id: "F1-Score 0.91 pada data uji internal (masih dalam tahap penyempurnaan naskah & replikasi skenario).",
        en: "0.91 F1-Score on internal test split (manuscript refinement and scenario replication in progress)."
      },
      imageUrl: "", // Opsional: mis. "./assets/project-thesis.png"
      links: {
        repo: "", // Kosongkan jika masih privat/belum dirilis
        demo: "",
        paper: "",
        docs: ""
      }
    },
    {
      id: "desktop-workflow-utility",
      visible: true,
      pinned: true,
      year: "2026",
      type: "software",
      status: "Prototype",
      title: {
        id: "Aplikasi Utilitas Desktop Lintas-Proses & Sinkronisasi Perangkat",
        en: "Cross-Process Desktop Utility & Device Synchronization App"
      },
      summary: {
        id: "Perangkat lunak desktop ringan untuk mengotomatisasi pemrosesan berkas lokal dan jembatan komunikasi antar-perangkat.",
        en: "Lightweight desktop software automating local file pipelines and low-latency cross-device communication bridges."
      },
      stack: ["C# / .NET", "TypeScript", "SQLite", "WebSockets"],
      details: {
        id: "Dirancang tanpa ketergantungan cloud agar tetap responsif saat berjalan offline di lingkungan kerja lokal.",
        en: "Designed without cloud dependencies to remain responsive offline in local workstation environments."
      },
      methodology: {
        id: "Arsitektur event-driven modular dengan antrean tugas lokal dan mekanisme retry otomatis saat koneksi terputus.",
        en: "Modular event-driven architecture with local task queuing and automatic retry on transient disconnects."
      },
      metrics: {
        id: "Latensi sinkronisasi lokal < 25 ms dalam pengujian internal multi-sesi.",
        en: "Local sync latency under 25 ms during internal multi-session testing."
      },
      imageUrl: "",
      links: {
        repo: "https://github.com/username/desktop-utility-sample",
        demo: "",
        paper: "",
        docs: ""
      }
    },
    {
      id: "ai-document-assistant",
      visible: true,
      pinned: true,
      year: "2025",
      type: "ai-data",
      status: "On Progress",
      title: {
        id: "Pipeline Ekstraksi & Ringkasan Dokumen Teknis Berbasis NLP",
        en: "NLP-Based Technical Document Extraction & Summarization Pipeline"
      },
      summary: {
        id: "Eksperimen sistem pencarian semantik dan ekstraksi poin kunci dari dokumen PDF akademik maupun laporan teknis.",
        en: "Experimental semantic retrieval and key-point extraction pipeline for academic PDFs and technical reports."
      },
      stack: ["Python", "FastAPI", "Embeddings", "Vector Search"],
      details: {
        id: "Mempermudah penelusuran referensi lintas dokumen dengan sitasi halaman otomatis untuk mengurangi halusinasi ringkasan.",
        en: "Streamlines cross-document reference lookup with automatic page citations to reduce summary hallucination."
      },
      methodology: {
        id: "Chunking adaptif per sub-bab, hybrid retrieval (BM25 + dense vector), dan evaluasi relevansi Top-K.",
        en: "Section-aware adaptive chunking, hybrid retrieval (BM25 + dense vector), and Top-K relevance evaluation."
      },
      metrics: {
        id: "Masih dalam tahap pengujian akurasi sitasi pada korpus 120 dokumen teknis.",
        en: "Currently benchmarking citation accuracy across a 120-document technical corpus."
      },
      imageUrl: "",
      links: {
        repo: "",
        demo: "",
        paper: "",
        docs: ""
      }
    },
    {
      id: "mobile-field-tracker",
      visible: true,
      pinned: false, // Hanya tampil di halaman Proyek & Karya
      year: "2025",
      type: "software",
      status: "Internal",
      title: {
        id: "Aplikasi Mobile Pencatatan Data Lapangan Offline-First",
        en: "Offline-First Mobile Field Data Logger"
      },
      summary: {
        id: "Aplikasi mobile untuk pencatatan observasi lapangan dengan penyimpanan lokal terenkripsi dan ekspor CSV/JSON.",
        en: "Mobile application for field observation logging with encrypted local storage and CSV/JSON export."
      },
      stack: ["Flutter / Dart", "SQLite", "REST API"],
      details: {
        id: "Dibuat untuk kebutuhan pengumpulan data di area minim sinyal sebelum disinkronkan ke server pusat.",
        en: "Built for data collection in low-connectivity areas prior to batch synchronization."
      },
      methodology: {
        id: "Pola repository lokal-utama dengan deteksi konflik berbasis timestamp saat sinkronisasi.",
        en: "Local-first repository pattern with timestamp-based conflict resolution during sync."
      },
      metrics: {
        id: "Digunakan untuk uji coba internal tim pengumpul data (belum dirilis publik).",
        en: "Used for internal data-collection team trials (not publicly released)."
      },
      imageUrl: "",
      links: {
        repo: "",
        demo: "",
        paper: "",
        docs: ""
      }
    },
    {
      // CONTOH DRAFT: visible = false, jadi tidak akan tampil di web sampai Anda ubah ke true
      id: "draft-riset-baru",
      visible: false,
      pinned: false,
      year: "2026",
      type: "research",
      status: "On Progress",
      title: {
        id: "Draft Naskah Riset Baru (Tersembunyi)",
        en: "New Research Draft (Hidden)"
      },
      summary: {
        id: "Item dengan visible: false otomatis disembunyikan dari pengunjung.",
        en: "Items with visible: false are automatically hidden from visitors."
      },
      stack: ["Python"],
      details: { id: "", en: "" },
      methodology: { id: "", en: "" },
      metrics: { id: "", en: "" },
      imageUrl: "",
      links: { repo: "", demo: "", paper: "", docs: "" }
    }
  ],

  // Riwayat Pendidikan, Pengalaman Kerja, & Organisasi
  // category: "education" | "work" | "organization"
  history: [
    {
      visible: true,
      pinned: true,
      category: "education",
      period: { id: "2022 — Sekarang", en: "2022 — Present" },
      title: {
        id: "S1 Ilmu Komputer / Teknik Informatika (Contoh)",
        en: "B.Sc. in Computer Science / Informatics (Sample)"
      },
      organization: { id: "Nama Universitas Anda", en: "Your University Name" },
      location: { id: "Indonesia", en: "Indonesia" },
      summary: {
        id: "Fokus studi pada Rekayasa Perangkat Lunak, Kecerdasan Buatan, dan Metodologi Riset Komputasi.",
        en: "Academic focus on Software Engineering, Artificial Intelligence, and Computational Research Methodology."
      },
      details: {
        id: [
          "Menyusun tugas akhir/thesis mengenai pemodelan prediktif berbasis machine learning.",
          "Aktif mengembangkan perangkat lunak prototipe untuk studi kasus analitik data.",
          "Menulis dokumentasi teknis serta laporan eksperimen terstruktur."
        ],
        en: [
          "Conducting undergraduate thesis research on machine learning predictive modeling.",
          "Building prototype software for data analytics case studies.",
          "Authoring structured technical documentation and experiment reports."
        ]
      }
    },
    {
      visible: true,
      pinned: true,
      category: "work",
      period: { id: "2025 — 2026", en: "2025 — 2026" },
      title: {
        id: "Software & Data Engineering Intern / Freelance (Contoh)",
        en: "Software & Data Engineering Intern / Freelance (Sample)"
      },
      organization: { id: "Nama Instansi / Proyek", en: "Organization / Project Name" },
      location: { id: "Remote / Jakarta", en: "Remote / Jakarta" },
      summary: {
        id: "Mengembangkan skrip otomasi pembersihan data dan antarmuka aplikasi internal.",
        en: "Developed data-cleaning automation scripts and internal application interfaces."
      },
      details: {
        id: [
          "Merancang pipeline pra-pemrosesan dataset mentah menjadi format siap analisis.",
          "Membangun modul aplikasi desktop/web untuk memantau metrik operasional harian."
        ],
        en: [
          "Designed preprocessing pipelines transforming raw datasets into analysis-ready formats.",
          "Built desktop/web application modules for monitoring daily operational metrics."
        ]
      }
    },
    {
      visible: true,
      pinned: false,
      category: "organization",
      period: { id: "2023 — 2025", en: "2023 — 2025" },
      title: {
        id: "Asisten Laboratorium / Anggota Kelompok Riset (Contoh)",
        en: "Lab Assistant / Research Group Member (Sample)"
      },
      organization: { id: "Laboratorium Komputasi & AI", en: "Computing & AI Laboratory" },
      location: { id: "Kampus", en: "Campus" },
      summary: {
        id: "Mendampingi praktikum pemrograman, struktur data, dan eksperimen machine learning.",
        en: "Assisted programming, data structures, and machine learning lab sessions."
      },
      details: {
        id: [
          "Menyusun modul latihan praktis Python dan dasar pengolahan data.",
          "Membantu peninjauan kode proyek mahasiswa dan debugging teknis."
        ],
        en: [
          "Prepared practical Python and data processing lab exercises.",
          "Reviewed student project codebases and assisted with technical debugging."
        ]
      }
    }
  ],

  // Sertifikasi, Penghargaan & Pelatihan
  certifications: [
    {
      visible: true,
      title: {
        id: "Machine Learning & Data Science Specialization (Contoh)",
        en: "Machine Learning & Data Science Specialization (Sample)"
      },
      issuer: "Nama Penyelenggara / Platform",
      year: "2025",
      details: {
        id: "Mencakup supervised/unsupervised learning, evaluasi model, feature engineering, dan implementasi dengan Python.",
        en: "Covered supervised/unsupervised learning, model evaluation, feature engineering, and Python implementation."
      },
      credentialUrl: "" // Kosongkan jika tidak ada link verifikasi
    },
    {
      visible: true,
      title: {
        id: "Software Engineering & Clean Architecture Workshop (Contoh)",
        en: "Software Engineering & Clean Architecture Workshop (Sample)"
      },
      issuer: "Nama Lembaga Pelatihan",
      year: "2024",
      details: {
        id: "Praktik pengujian otomatis, kontrol versi Git, perancangan API, dan struktur kode modular.",
        en: "Automated testing practices, Git version control, API design, and modular codebase structure."
      },
      credentialUrl: ""
    },
    {
      visible: true,
      title: {
        id: "Pelatihan Penulisan Ilmiah & Publikasi Akademik (Contoh)",
        en: "Academic Writing & Technical Publication Training (Sample)"
      },
      issuer: "Unit Riset Kampus",
      year: "2024",
      details: {
        id: "Penyusunan tinjauan pustaka sistematis, manajemen sitasi, dan penulisan naskah ilmiah dengan LaTeX.",
        en: "Systematic literature review, citation management, and scientific typesetting with LaTeX."
      },
      credentialUrl: ""
    }
  ],

  // Keahlian & Tools (tanpa progress bar — dikelompokkan berdasarkan bukti pemakaian)
  skillGroups: [
    {
      visible: true,
      name: {
        id: "Rekayasa Perangkat Lunak (Mobile, Desktop & Web)",
        en: "Software Engineering (Mobile, Desktop & Web)"
      },
      items: [
        {
          name: "Python / TypeScript / JavaScript",
          context: {
            id: "Pengembangan aplikasi backend, skrip otomasi, dan utilitas antarmuka",
            en: "Backend services, automation scripts, and interface utilities"
          }
        },
        {
          name: "Aplikasi Desktop & Mobile",
          context: {
            id: "Pembuatan prototipe aplikasi lokal-utama (offline-first) dan sinkronisasi data",
            en: "Offline-first application prototypes and local data synchronization"
          }
        },
        {
          name: "SQL & Basis Data Relasional",
          context: {
            id: "Perancangan skema SQLite/PostgreSQL untuk penyimpanan data terstruktur",
            en: "SQLite/PostgreSQL schema design for structured data persistence"
          }
        }
      ]
    },
    {
      visible: true,
      name: {
        id: "Data Science, AI & Machine Learning",
        en: "Data Science, AI & Machine Learning"
      },
      items: [
        {
          name: "Pandas, NumPy & Scikit-Learn",
          context: {
            id: "Pembersihan data, rekayasa fitur, serta pemodelan klasifikasi dan regresi",
            en: "Data cleaning, feature engineering, classification and regression modeling"
          }
        },
        {
          name: "Deep Learning & NLP",
          context: {
            id: "Eksperimen PyTorch, embedding semantik, dan ringkasan dokumen teknis",
            en: "PyTorch experiments, semantic embeddings, and technical document summarization"
          }
        },
        {
          name: "Evaluasi & Visualisasi Data",
          context: {
            id: "Validasi metrik F1/ROC-AUC, analisis error, dan interpretabilitas SHAP",
            en: "F1/ROC-AUC validation, error analysis, and SHAP interpretability"
          }
        }
      ]
    },
    {
      visible: true,
      name: {
        id: "Riset Akademik & Penulisan Teknis",
        en: "Academic Research & Technical Writing"
      },
      items: [
        {
          name: "Perancangan Eksperimen & Thesis",
          context: {
            id: "Perumusan hipotesis, protokol baseline, dan uji signifikansi kuantitatif",
            en: "Hypothesis framing, baseline protocols, and quantitative significance testing"
          }
        },
        {
          name: "LaTeX, Markdown & Manajemen Referensi",
          context: {
            id: "Penulisan naskah ilmiah, dokumentasi arsitektur, dan laporan teknis rapi",
            en: "Scientific manuscript typesetting, architecture docs, and structured reports"
          }
        }
      ]
    },
    {
      visible: true,
      name: {
        id: "Tools & Alur Kerja",
        en: "Tools & Workflow"
      },
      items: [
        {
          name: "Git, GitHub & Vercel",
          context: {
            id: "Kontrol versi kolaboratif dan deployment statis maupun full-stack",
            en: "Collaborative version control and static/full-stack deployments"
          }
        },
        {
          name: "Jupyter, VS Code & Linux/CLI",
          context: {
            id: "Lingkungan eksperimen reproduksibel dan otomasi alur kerja harian",
            en: "Reproducible experiment environments and daily CLI workflow automation"
          }
        }
      ]
    }
  ]
};
