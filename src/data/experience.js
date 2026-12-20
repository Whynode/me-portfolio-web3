// Work history, taken from the approved CV (dokumen/sumber/cv.html). Same dates, same three points per role.
// Ordered like a timeline: current roles first, then by end date, newest to oldest. Each point is sized to fill two justified lines on desktop.
export const getExperience = (id) => [
  {
    role: 'Full Stack Developer', org: 'InfoLoker, PT Sarana Keadilan Nasional',
    period: id ? 'November 2026 s.d. Sekarang' : 'November 2026 to Present',
    points: id ? [
      'Membangun platform karier infoloker.co.id yang menghimpun 12.000+ lowongan aktif dari LinkedIn, JobStreet, Karirhub, dan Glints serta menyaring otomatis lowongan palsu dan bergaji di bawah UMK bagi lulusan baru.',
      'Mengembangkan 3 fitur persiapan kerja berbasis AI yaitu CV builder ramah ATS, 35 kelas latihan tes CPNS, BUMN, dan psikotes, serta latihan wawancara suara sehingga pengguna siap sebelum seleksi.',
      'Merancang sistem monetisasi Koin Loker dengan 4 paket langganan mulai Rp0 hingga Rp249.000 per bulan dan harga tetap per fitur AI sehingga biaya pemakaian lebih mudah diprediksi pengguna.',
    ] : [
      'Built the infoloker.co.id career platform that gathers 12,000+ active jobs from LinkedIn, JobStreet, Karirhub, and Glints and automatically filters out fake listings and pay below the minimum wage for graduates.',
      'Developed 3 AI job readiness features, an ATS friendly CV builder, 35 practice classes for civil service, state company, and psychometric tests, plus voice interview practice so users are ready before selection.',
      'Designed the Koin Loker monetization system with 4 subscription plans from Rp0 to Rp249,000 a month and a fixed price per AI feature so users can predict what they will spend with far more confidence.',
    ],
  },
  {
    role: 'Technical Project Manager', org: 'Corplex, Firma MRWP Attorneys at Law',
    period: id ? 'September 2026 s.d. Sekarang' : 'September 2026 to Present',
    points: id ? [
      'Memimpin pengembangan corplexsystem.com, platform uji tuntas hukum yang memantau dokumen perusahaan pada 8 aspek hukum dan menghitung otomatis sisa masa berlaku setiap izin usaha klien.',
      'Menjembatani tim engineering dan advokat MRWP dalam alur kerja 4 tahap dari pencatatan dokumen hingga penjaminan advokat sehingga setiap temuan hukum ditangani oleh pihak yang tepat.',
      'Menyusun program demo 7 hari dengan dokumen milik calon klien serta paket dokumen keamanan untuk tim IT sehingga proses evaluasi dan pengadaan klien berjalan lebih cepat.',
    ] : [
      'Led the development of corplexsystem.com, a legal due diligence platform that monitors company documents across 8 legal areas and automatically counts the remaining validity of every client permit.',
      'Bridged the engineering team and MRWP advocates through a 4 stage workflow from document intake to advocate assurance so that every legal finding is handled by exactly the right person.',
      'Set up a 7 day demo program using the prospect\'s own documents plus a security document pack for IT teams so that client evaluation and procurement move noticeably faster than before.',
    ],
  },
  {
    role: 'AI Engineer', org: 'JagaHukum, PT Sarana Keadilan Nasional',
    period: id ? 'Agustus 2026 s.d. Sekarang' : 'August 2026 to Present',
    points: id ? [
      'Membangun mesin riset hukum berbasis AI yang menelusuri 880.000+ dokumen hukum Indonesia dengan waktu respons di bawah 500 ms dan menyertakan kutipan pasal yang dapat dicek pada setiap jawaban.',
      'Mengembangkan agen riset AI multi langkah yang memeriksa ulang setiap jawaban terhadap teks pasal aslinya sehingga mempercepat riset hukum dari 2 jam menjadi 5 menit bagi praktisi hukum.',
      'Merancang fitur Legal Drafting dan Legal Opinion yang menghasilkan 3 jenis dokumen hukum yaitu somasi, gugatan, dan pendapat hukum lengkap dengan dasar hukum pada setiap poin analisisnya.',
    ] : [
      'Built an AI legal research engine that searches 880,000+ Indonesian legal documents with response times under 500 ms and includes a checkable article citation in every single answer it gives.',
      'Developed a multi step AI research agent that rechecks every answer against the original article text, cutting legal research from 2 hours to 5 minutes for practitioners and their teams.',
      'Designed the Legal Drafting and Legal Opinion features that produce 3 types of legal documents, demand letters, lawsuits, and legal opinions, with a legal basis behind every point of analysis.',
    ],
  },
  {
    role: 'Project Manager', org: 'Juncto Media',
    period: id ? 'Juni 2026 s.d. Sekarang' : 'June 2026 to Present',
    points: id ? [
      'Memimpin 10+ proyek konten dan kampanye digital dari tahap brief hingga serah terima dengan ketepatan tenggat sekitar 90% melalui perencanaan sprint dan papan tugas yang terstruktur.',
      'Membangun alur AI Automation dengan n8n dan Claude untuk riset topik, penulisan draf, dan penjadwalan publikasi sehingga waktu produksi konten berkurang sekitar 40% tanpa menambah anggota tim.',
      'Mengoordinasikan 5 anggota tim produksi lintas peran melalui rapat progres mingguan dan laporan berkala kepada klien sehingga revisi dari klien turun sekitar 30% sejak awal kerja sama.',
    ] : [
      'Led 10+ content and digital campaign projects from brief to handover with about 90% of deadlines met through sprint planning and a clearly structured task board shared across the whole team.',
      'Built an AI automation flow with n8n and Claude for topic research, draft writing, and publishing schedules, cutting content production time by about 40% without adding a single team member.',
      'Coordinated 5 production team members across roles through weekly progress meetings and regular client reports, so client revisions dropped by about 30% since the start of the partnership.',
    ],
  },
  {
    role: 'Software Engineer', org: 'Corplex, Firma MRWP Attorneys at Law',
    period: id ? 'Juli 2026 s.d. September 2026' : 'July 2026 to September 2026',
    points: id ? [
      'Membangun sistem keamanan data 4 lapis dengan Row Level Security PostgreSQL pada seluruh tabel sehingga data setiap perusahaan klien tidak dapat diakses oleh perusahaan lain.',
      'Menerapkan penyimpanan dokumen privat dengan signed URL berumur pendek dan riwayat versi berkas sehingga 100% dokumen klien tidak memiliki alamat publik dan tidak dapat ditimpa.',
      'Membangun audit log permanen yang mencatat 100% aktivitas ubah dan hapus beserta pelakunya sehingga dokumen yang terhapus dapat dipulihkan dan jejaknya tidak dapat dimanipulasi.',
    ] : [
      'Built a 4 layer data security system with PostgreSQL Row Level Security on every table so that the data of each client company can never be accessed by any other company on the platform.',
      'Implemented private document storage with short lived signed URLs and file version history so that 100% of client documents have no public address and can never be silently overwritten.',
      'Built a permanent audit log that records 100% of edit and delete actions along with who made them, so deleted documents can be restored and their trail can never be manipulated by anyone.',
    ],
  },
  {
    role: 'AI Marketing Intern', org: 'FlyRank AI',
    period: id ? 'Juli 2026 s.d. September 2026' : 'July 2026 to September 2026',
    points: id ? [
      'Menganalisis 750+ keyword, 150 topik industri, dan 50 domain kompetitor dengan framework riset SEO berbasis AI untuk menentukan prioritas konten tim marketing selama periode magang.',
      'Menghasilkan 200+ aset konten berbasis AI berupa artikel, landing page, dan keyword brief sehingga kapasitas produksi tim meningkat sekitar 30% tanpa penambahan sumber daya.',
      'Mempercepat validasi kampanye dari 3 hari menjadi 1 hari melalui sistem keyword clustering yang memetakan 1.000+ search intent untuk mendukung perencanaan konten tim marketing.',
    ] : [
      'Analyzed 750+ keywords, 150 industry topics, and 50 competitor domains with an AI driven SEO research framework to set the marketing team\'s content priorities throughout the internship.',
      'Produced 200+ AI assisted content assets, articles, landing pages, and keyword briefs, raising the team\'s production capacity by about 30% without adding any extra people or resources.',
      'Cut campaign validation from 3 days to 1 day with a keyword clustering system that maps 1,000+ search intents to support the content planning of the whole marketing team every week.',
    ],
  },
  {
    role: 'Full Stack Developer (Independent Contractor)', org: id ? 'Novexia FZE, Uni Emirat Arab' : 'Novexia FZE, United Arab Emirates',
    period: id ? 'Juni 2026 s.d. September 2026' : 'June 2026 to September 2026',
    points: id ? [
      'Mengembangkan dan mendeploy 6 aplikasi web, SaaS MVP, dan dashboard operasional untuk klien internasional dengan Laravel 11 dan MySQL sehingga proses manual klien berkurang sekitar 30%.',
      'Mengoptimalkan database berkapasitas 100.000+ record melalui query tuning dan relational data modeling sehingga waktu muat halaman aplikasi turun sekitar 25% bagi pengguna akhir.',
      'Mengelola hosting, deployment, dan backup aplikasi klien dengan Git dan server monitoring sehingga uptime terjaga di atas 99% tanpa insiden keamanan kritis selama masa kontrak.',
    ] : [
      'Developed and deployed 6 web apps, SaaS MVPs, and operational dashboards for international clients with Laravel 11 and MySQL, reducing their manual processes by about 30% overall.',
      'Optimized a database of 100,000+ records through query tuning and relational data modeling, cutting application page load time by about 25% for every end user of the apps.',
      'Managed hosting, deployment, and backups of client apps with Git and server monitoring, keeping uptime above 99% with zero critical security incidents throughout the contract.',
    ],
  },
  {
    role: 'Full Stack Developer (Freelance)', org: 'Feryshop',
    period: id ? 'Juni 2026 s.d. September 2026' : 'June 2026 to September 2026',
    points: id ? [
      'Membangun 4 sistem bisnis terintegrasi untuk inventaris, transaksi, pelanggan, dan pelaporan yang mengelola 500+ produk dan 500+ transaksi per bulan sehingga beban administrasi berkurang sekitar 40%.',
      'Mengembangkan dashboard operasional real time yang mempercepat penyusunan laporan bisnis dari 3 jam menjadi kurang dari 1 jam sehingga pemilik usaha dapat memantau stok dan penjualan setiap hari.',
      'Menyusun infrastruktur VPS, CI/CD, dan mail server privat yang memproses 2.000+ email per bulan dengan uptime di atas 99% serta backup otomatis untuk seluruh data operasional.',
    ] : [
      'Built 4 integrated business systems for inventory, transactions, customers, and reporting that handle 500+ products and 500+ transactions a month, cutting the admin workload by about 40%.',
      'Developed a real time operations dashboard that turned a 3 hour business report into less than 1 hour, so the owner can track stock and sales every single day without extra effort.',
      'Set up the VPS, CI/CD, and a private mail server that processes 2,000+ emails a month with uptime above 99% plus automatic backups for all of the operational data of the business.',
    ],
  },
  {
    role: 'Web Developer', org: 'JagaHukum, PT Sarana Keadilan Nasional',
    period: id ? 'Juni 2026 s.d. Agustus 2026' : 'June 2026 to August 2026',
    points: id ? [
      'Membangun aplikasi web jagahukum.com dalam 3 bahasa (Indonesia, Inggris, Mandarin) menggunakan Next.js dan TypeScript dengan struktur ramah SEO sehingga siap menjangkau pengguna lintas negara.',
      'Mengembangkan modul manajemen perkara berbasis peran yang menyatukan tahapan, tenggat, berkas, dan tim dalam satu tempat sehingga koordinasi manual tim advokat berkurang sekitar 30%.',
      'Membangun sistem langganan 6 paket senilai Rp0 hingga Rp999.999 per bulan berbasis saldo token, lengkap dengan promo diskon 40% bulan pertama untuk mendorong konversi pengguna baru.',
    ] : [
      'Built the jagahukum.com web app in 3 languages (Indonesian, English, Mandarin) with Next.js and TypeScript on an SEO friendly structure, ready to reach users across several countries.',
      'Developed a role based case management module that brings stages, deadlines, files, and the team into one place, reducing manual coordination across the advocate team by about 30%.',
      'Built a 6 plan subscription system from Rp0 to Rp999,999 a month based on a token balance, complete with a 40% first month discount to push conversion among brand new users.',
    ],
  },
  {
    role: 'Administration Intern Staff', org: 'BKPSDM Kabupaten Indramayu',
    period: id ? 'Maret 2025 s.d. Juni 2025' : 'March 2025 to June 2025',
    points: id ? [
      'Mendigitalisasi dan menstandardisasi 300+ dokumen administrasi dan keuangan menggunakan Excel VBA dan Macro sehingga data lebih akurat, mudah diakses, dan efisien dikelola.',
      'Mengembangkan template administrasi otomatis yang dipakai 3 divisi sehingga menghemat sekitar 20 jam kerja per bulan melalui pengurangan input manual dalam pengolahan dokumen.',
      'Berkolaborasi dengan 5 unit kerja untuk mengidentifikasi hambatan administrasi sehingga penyusunan laporan sekitar 30% lebih cepat dengan validasi data yang lebih ketat dan terukur.',
    ] : [
      'Digitized and standardized 300+ administrative and financial documents with Excel VBA and Macros so that the data became more accurate, easier to access, and more efficient to manage.',
      'Developed automated administrative templates used by 3 divisions, saving about 20 work hours a month by reducing the manual input needed to process every routine document.',
      'Worked with 5 work units to identify administrative bottlenecks so that reports were prepared about 30% faster with stricter and more measurable data validation along the way.',
    ],
  },
];
