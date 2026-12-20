import { PROBLEM_SOLUTION } from './problemSolution';
// Single source for project data, shared by the portfolio grid and the detail page.
// summaryWide is the longer card text used only where a card spans a wider last row on desktop.
// Gallery images live in public/projects/<slug>/01.jpg to 10.jpg, thumbnails as t01.jpg to t10.jpg.

export const projectKeys = ['jagahukum', 'juncto', 'infoloker', 'corplex', 'mrwp', 'ranisell', 'ferryshop', 'smks-telematika', 'vico-prd-generator'];

export const GALLERY_SIZE = 10;
export const galleryImage = (slug, i) => `/projects/${slug}/${String(i + 1).padStart(2, '0')}.jpg`;
export const galleryThumb = (slug, i) => `/projects/${slug}/t${String(i + 1).padStart(2, '0')}.jpg`;

// Short role of each technology, shown in the detail page list.
const TECH = {
  'LLM': ['Model bahasa yang menyusun jawaban', 'Language model that writes the answers'],
  'RAG': ['Jawaban diambil dari dokumen sumber', 'Answers grounded in source documents'],
  'Vector Search': ['Pencarian makna di jutaan potongan teks', 'Semantic search over millions of chunks'],
  'Agentic AI': ['Agen riset bertahap yang menyusun rencana', 'Multi step agents that plan their work'],
  'Claude Code': ['Asisten coding AI untuk mempercepat rilis', 'AI coding assistant that speeds up releases'],
  'Claude': ['Model AI untuk konten dan tanya jawab', 'AI model for content and Q&A'],
  'n8n': ['Otomasi alur kerja dan integrasi', 'Workflow automation and integrations'],
  'Next.js': ['Framework React untuk web yang cepat', 'React framework for fast websites'],
  'Next.js 14': ['Framework React untuk web yang cepat', 'React framework for fast websites'],
  'TypeScript': ['JavaScript dengan tipe yang aman', 'JavaScript with safe types'],
  'Tailwind CSS': ['Styling cepat berbasis utilitas', 'Utility first styling'],
  'Cloudflare Pages': ['Hosting di jaringan global', 'Hosting on a global edge network'],
  'JO.AI': ['Asisten hukum di dalam portal', 'Legal assistant inside the portal'],
  'Full Stack': ['Frontend, backend, dan database', 'Frontend, backend, and database'],
  'AI Voice': ['Latihan wawancara dengan suara', 'Voice based interview practice'],
  'Job Aggregation': ['Lowongan dari banyak sumber', 'Jobs collected from many sources'],
  'Multi Tenant': ['Satu sistem untuk banyak perusahaan', 'One system for many companies'],
  'Row Level Security': ['Hak akses data di setiap baris', 'Access rules on every data row'],
  'Signed URL': ['Tautan berkas privat berumur pendek', 'Short lived links to private files'],
  'Audit Log': ['Riwayat perubahan yang tidak bisa disunting', 'Tamper proof change history'],
  'PostgreSQL': ['Database relasional utama', 'Main relational database'],
  'Supabase': ['Database, auth, dan storage terkelola', 'Managed database, auth, and storage'],
  'Docker': ['Kontainer untuk deploy yang konsisten', 'Containers for consistent deploys'],
  'Linux VPS': ['Server sendiri untuk aplikasi', 'Self managed application server'],
  'GitHub Actions': ['Build dan deploy otomatis', 'Automatic build and deploy'],
  'Prisma': ['ORM untuk akses database', 'ORM for database access'],
  'Vercel': ['Hosting dengan deploy otomatis', 'Hosting with automatic deploys'],
  'Railway': ['Hosting aplikasi dengan deploy otomatis', 'App hosting with automatic deploys'],
  'AI Integration': ['Model AI yang tertanam di produk', 'AI models built into the product'],
  'SEO': ['Meta dan data terstruktur untuk Google', 'Meta tags and structured data for Google'],
  'WhatsApp': ['Nego dan konsultasi lewat WhatsApp', 'Negotiation and consultation on WhatsApp'],
};
export const techNote = (name, id) => (TECH[name] ? TECH[name][id ? 0 : 1] : '');

export const getProjects = (lang) => {
  const id = lang === 'id';
  const all = {
    jagahukum: {
      title: 'JagaHukum',
      category: 'Legal AI',
      summary: id ? 'Riset hukum AI di atas 880.000+ dokumen, lengkap dengan kutipan pasal.' : 'AI legal research over 880,000+ documents, citing every article.',
      date: id ? 'Juni 2026 s.d. Sekarang' : 'June 2026 to Present',
      role: id ? 'Web Developer, lalu AI Engineer' : 'Web Developer, then AI Engineer',
      overview: id
        ? 'JagaHukum adalah asisten riset hukum Indonesia berbasis AI yang dirancang bersama advokat, akademisi hukum, dan notaris. Sistem membaca 880.000+ dokumen hukum resmi yang dipecah menjadi 2,95 juta potongan teks terindeks, lalu menjawab di bawah 500 ms dengan kutipan pasal yang bisa diklik langsung ke sumbernya. Selain tanya jawab, pengguna bisa menjalankan riset multi langkah dengan alur Plan, Execute, Review, dan Deliver, mengelola perkara dengan hak akses per peran, serta menyusun somasi, gugatan, dan legal opinion dari template. Riset yang biasanya berjam jam kini selesai dalam hitungan menit, dan setiap jawaban tetap bisa dicek ke sumber aslinya. Semua itu dibangun agar riset hukum terasa ringan, cepat, dan selalu bisa dipercaya oleh praktisi.'
        : 'JagaHukum is an AI legal research assistant for Indonesian law, designed together with advocates, legal academics, and notaries. It reads 880,000+ official legal documents split into 2.95 million indexed text chunks, then answers in under 500 ms with article citations that link straight back to the source. Beyond Q&A, users can run multi step research through a Plan, Execute, Review, and Deliver flow, manage cases with role based access, and draft demand letters, lawsuits, and legal opinions from templates. Research that used to take hours is now done in minutes, and every answer can still be checked against its original source. All of it is built so that legal research feels light, even for lawyers who handle many cases at the same time and can never afford to miss a source.',
      techStack: ['LLM', 'RAG', 'Vector Search', 'Agentic AI', 'Claude Code', 'n8n'],
      features: id ? [
        'Tanya jawab hukum dengan kutipan pasal yang bisa diklik ke sumber aslinya',
        'Riset multi langkah dengan alur Plan, Execute, Review, dan Deliver',
        'Manajemen perkara dengan hak akses per peran',
        'Template drafting somasi, gugatan, dan legal opinion',
        'Mode Plato untuk penalaran mendalam',
        '6 paket langganan dengan saldo token per fitur, situs dalam 3 bahasa',
      ] : [
        'Legal Q&A with clickable citations to the original articles',
        'Multi step research flow of Plan, Execute, Review, and Deliver',
        'Case management with role based access',
        'Drafting templates for demand letters, lawsuits, and legal opinions',
        'Plato mode for deep reasoning',
        '6 subscription plans with per feature token balance, site in 3 languages',
      ],
      liveUrl: 'https://jagahukum.com',
    },
    juncto: {
      title: 'Juncto Media',
      category: id ? 'Media Hukum' : 'Legal Media',
      summary: id ? 'Portal berita hukum dari pusat sampai daerah, dengan asisten JO.AI.' : 'Legal news portal from capital to regions, with the JO.AI assistant.',
      date: id ? 'Juni 2026 s.d. Sekarang' : 'June 2026 to Present',
      role: 'Project Manager',
      overview: id
        ? 'Juncto Media adalah portal berita dan informasi hukum Indonesia yang menghubungkan fakta, regulasi, dan keadilan dari pusat sampai kabupaten dan kota. Berita disusun dalam 5 rubrik, yaitu Nasional, Daerah, Bisnis, Klinik Hukum, dan Kaidah Hukum, dilengkapi ticker regulasi terbaru dari UU sampai POJK. Pembaca bisa mencari regulasi dan putusan, berdiskusi di forum hukum, berlangganan Juncto+, dan bertanya kepada asisten JO.AI yang menjawab pertanyaan pasal dan putusan lengkap dengan dasar hukumnya. Iklan ditempatkan di etalase terpisah yang selalu berlabel, dan program jurnalis daerah membuat kabar hukum dari seluruh Nusantara bisa sampai ke pembaca. Semua dirancang agar hukum terasa dekat dan mudah dipahami pembaca.'
        : 'Juncto Media is an Indonesian legal news and information portal that connects facts, regulation, and justice from the capital down to every regency and city. News is organized into 5 desks, namely National, Regional, Business, Legal Clinic, and Legal Doctrine, with a ticker of new regulations from statutes to financial authority rules. Readers can search regulations and rulings, discuss in the legal forum, subscribe to Juncto+, and ask the JO.AI assistant, which answers questions on articles and rulings with their legal basis. Ads live in a separate, always labeled showcase, and a regional journalist program brings legal news from across the archipelago to readers. Everything is designed so that the law feels close and understandable to every single reader across Indonesia.',
      techStack: ['Next.js', 'Cloudflare Pages', 'JO.AI', 'n8n', 'Claude'],
      features: id ? [
        '5 rubrik hukum, Nasional, Daerah, Bisnis, Klinik Hukum, dan Kaidah Hukum',
        'Ticker regulasi baru dari UU, PP, sampai POJK',
        'Asisten hukum JO.AI dengan jawaban yang menyertakan dasar hukum',
        'Pencarian regulasi dan putusan serta forum hukum',
        'Langganan Juncto+ dan etalase iklan yang terpisah dari berita',
        'Program jurnalis daerah dan pedoman media siber',
      ] : [
        '5 legal desks, National, Regional, Business, Legal Clinic, and Legal Doctrine',
        'Ticker of new regulations from statutes to financial authority rules',
        'JO.AI legal assistant whose answers include their legal basis',
        'Regulation and court ruling search plus a legal forum',
        'Juncto+ subscription and an ad showcase kept apart from the news',
        'Regional journalist program and cyber media guidelines',
      ],
      liveUrl: 'https://juncto.pages.dev',
    },
    infoloker: {
      title: 'InfoLoker',
      category: 'Career AI',
      summary: id ? 'Platform karier dengan 12.000+ lowongan terverifikasi untuk lulusan.' : 'Career platform with 12,000+ verified jobs for fresh graduates.',
      date: id ? 'November 2026 s.d. Sekarang' : 'November 2026 to Present',
      role: 'Full Stack Developer',
      overview: id
        ? 'InfoLoker adalah asisten karier untuk lulusan baru yang ingin mencari kerja pertama tanpa takut lowongan palsu. Platform mengumpulkan 12.000+ lowongan aktif dari LinkedIn, JobStreet, Karirhub Kemnaker, Glints, dan halaman karier perusahaan, lalu menandai lowongan bergaji di bawah UMK atau yang berindikasi penipuan. Pengguna juga mendapat CV builder ramah ATS, 35 kelas dan latihan tes untuk CPNS, BUMN, dan psikotes, serta latihan wawancara suara bersama asisten AI bernama Loki. Semua fitur AI memakai sistem Koin Loker dengan 4 pilihan paket, sehingga lulusan baru bisa mulai gratis lalu menambah fitur sesuai kebutuhan. Tujuannya sederhana, membantu lulusan baru mendapat kerja pertama dengan lebih cepat, lebih aman, dan jauh lebih yakin.'
        : 'InfoLoker is a career assistant for fresh graduates who want their first job without the fear of fake listings. It gathers 12,000+ active jobs from LinkedIn, JobStreet, Karirhub Kemnaker, Glints, and company career pages, then flags listings that pay below the regional minimum wage or show signs of fraud. Users also get an ATS friendly CV builder, 35 classes and practice tests for civil service, state companies, and psychometrics, plus voice interview practice with an AI assistant named Loki. Every AI feature runs on Koin Loker credits across 4 plans, so graduates can start free and add features as they need them. The goal is simple, to help fresh graduates land their first job faster, safer, and with more confidence, without paying for features they do not need right away.',
      techStack: ['Full Stack', 'LLM', 'AI Voice', 'Job Aggregation', 'n8n'],
      features: id ? [
        'Agregasi 12.000+ lowongan dari 5 sumber utama',
        'Penanda lowongan bergaji di bawah UMK dan berindikasi penipuan',
        'CV builder ramah ATS',
        '35 kelas dan latihan tes CPNS, BUMN, dan psikotes',
        'Latihan wawancara suara bersama asisten AI Loki',
        '4 paket langganan dengan sistem Koin Loker untuk fitur AI',
      ] : [
        'Aggregation of 12,000+ jobs from 5 major sources',
        'Flags for below minimum wage and suspicious listings',
        'ATS friendly CV builder',
        '35 classes and practice tests for civil service, state companies, and psychometrics',
        'Voice interview practice with the AI assistant Loki',
        '4 subscription plans with Koin Loker credits for AI features',
      ],
      liveUrl: 'https://infoloker.co.id',
    },
    corplex: {
      title: 'Corplex',
      category: 'Legaltech',
      summary: id ? 'Uji tuntas hukum perusahaan di 8 aspek yang berjalan terus menerus.' : 'Continuous legal due diligence across 8 areas of a company.',
      date: id ? 'Juli 2026 s.d. Sekarang' : 'July 2026 to Present',
      role: id ? 'Software Engineer, lalu Technical Project Manager' : 'Software Engineer, then Technical Project Manager',
      overview: id
        ? 'Corplex adalah platform uji tuntas hukum berkelanjutan milik Firma MRWP untuk perusahaan yang ingin tahu keadaan hukumnya setiap hari, bukan setahun sekali. Alurnya terdiri dari 4 tahap, yaitu CATAT untuk mengunggah dokumen, TEMUAN untuk pemeriksaan silang 8 aspek dari korporasi sampai pajak, JAGA untuk hitung mundur tenggat izin, dan JAMIN untuk eskalasi ke advokat. Data setiap perusahaan dipisahkan dengan isolasi 4 lapis termasuk row level security, berkas disimpan privat dengan signed URL, dan setiap perubahan tercatat di audit log yang tidak bisa disunting. Pemeriksaan hukum tetap deterministik, sementara LLM hanya dipakai untuk drafting dan tanya jawab. Risiko hukum pun terlihat jauh sebelum menjadi masalah yang mahal.'
        : 'Corplex is a continuous legal due diligence platform by MRWP law firm for companies that want to know their legal standing every day, not once a year. The flow has 4 stages, namely Record for uploading documents, Findings for cross checks across 8 areas from corporate to tax, Guard for permit deadline countdowns, and Assure for escalation to advocates. Each company\'s data is kept apart with 4 layer isolation including row level security, files are stored privately behind signed URLs, and every change lands in a tamper proof audit log. Legal checks stay deterministic, while LLMs are used only for drafting and Q&A. As a result, company leaders see legal risk early, long before it turns into a costly problem, and advocates step in exactly where they add value.',
      techStack: ['Multi Tenant', 'Row Level Security', 'Signed URL', 'LLM', 'Audit Log'],
      features: id ? [
        'Alur 4 tahap CATAT, TEMUAN, JAGA, dan JAMIN',
        'Pemeriksaan silang 8 aspek dari korporasi sampai pajak',
        'Hitung mundur tenggat izin dari tanggal dokumen',
        'Isolasi data multi tenant 4 lapis dengan row level security',
        'Penyimpanan privat dengan signed URL dan riwayat versi',
        'Audit log yang tidak bisa disunting',
      ] : [
        '4 stage flow of Record, Findings, Guard, and Assure',
        'Cross checks of 8 aspects from corporate to tax',
        'Permit deadline countdown from document dates',
        '4 layer multi tenant isolation with row level security',
        'Private storage with signed URLs and version history',
        'Tamper proof audit log',
      ],
      liveUrl: 'https://corplexsystem.com',
    },
    mrwp: {
      title: 'MRWP Attorneys at Law',
      category: id ? 'Web Hukum' : 'Legal Web',
      summary: id ? 'Website firma hukum dengan 13 bidang praktik di 38 provinsi.' : 'Law firm website with 13 practice areas across 38 provinces.',
      date: '2026',
      role: 'Software Engineer',
      overview: id
        ? 'MRWP Attorneys at Law adalah firma hukum yang berpusat di Cirebon dan mendampingi perorangan maupun perusahaan dalam perkara pidana ekonomi, litigasi, dan hukum korporasi. Website ini memperkenalkan 13 bidang praktik, dari praperadilan, tindak pidana korupsi, dan pencucian uang sampai sengketa tanah, keluarga dan waris, serta corporate retainer. Peta interaktif menunjukkan jangkauan layanan ke 38 provinsi, sementara cara firma menangani perkara dijelaskan dalam 5 tahap dari konsultasi sampai pelaporan. Calon klien bisa langsung mengajukan perkara lewat formulir, melihat paket retainer, atau menghubungi advokat lewat WhatsApp dengan telaah awal tanpa biaya. Semua tampil tenang, jelas, dan terpercaya sejak kunjungan pertama calon klien.'
        : 'MRWP Attorneys at Law is a law firm based in Cirebon that represents individuals and companies in economic crime, litigation, and corporate law. The website introduces 13 practice areas, from pretrial motions, corruption, and money laundering to land disputes, family and inheritance, and corporate retainers. An interactive map shows coverage across 38 provinces, while the way the firm handles a case is laid out in 5 stages from consultation to reporting. Prospective clients can submit a case through a form, browse retainer packages, or reach an advocate on WhatsApp, with the first review free of charge. The whole site is designed to feel calm, clear, and trustworthy, so anyone facing a legal problem knows exactly where and how to start the conversation.',
      techStack: ['Next.js', 'SEO', 'WhatsApp'],
      features: id ? [
        '13 bidang praktik dari pidana ekonomi sampai corporate retainer',
        'Peta interaktif jangkauan layanan ke 38 provinsi',
        'Alur penanganan perkara dalam 5 tahap',
        'Formulir ajukan perkara dan paket retainer',
        'Konsultasi lewat WhatsApp dengan telaah awal gratis',
      ] : [
        '13 practice areas from economic crime to corporate retainers',
        'Interactive coverage map across 38 provinces',
        'Case handling explained in 5 stages',
        'Case submission form and retainer packages',
        'WhatsApp consultation with a free first review',
      ],
      liveUrl: 'https://www.mrwp-law.co.id',
    },
    ranisell: {
      title: 'RANISELL',
      category: 'E-commerce',
      summary: id ? 'Toko iPhone second dengan cek harga instan dan tukar tambah.' : 'Used iPhone store with instant price checks and trade in.',
      date: '2026',
      role: 'Full Stack Developer',
      overview: id
        ? 'RANISELL adalah toko jual beli iPhone second dan baru dengan janji sederhana, second rasa baru. Setiap unit diperiksa sebelum dijual, persentase baterai ditulis jelas, dan unit dengan IMEI terdaftar diberi tanda, sehingga pembeli tahu persis apa yang mereka dapat. Katalog bisa disaring per seri dari iPhone 13 sampai iPhone Duo, lengkap dengan harga mulai. Pemilik iPhone lama bisa memilih model, kapasitas, dan kondisi untuk melihat perkiraan harga jual secara instan, atau memakai kalkulator tukar tambah agar unit lamanya menjadi potongan harga. Artikel edukasi membantu mengecek baterai dan IMEI, dan semua nego berjalan cepat lewat WhatsApp. Hasilnya, membeli iPhone second terasa semudah dan seaman membeli unit yang benar benar baru dari toko.'
        : 'RANISELL is a store for used and new iPhones with a simple promise, used that feels new. Every unit is checked before it is sold, battery health is written clearly, and units with registered IMEI are marked, so buyers know exactly what they get. The catalog filters by series from iPhone 13 to iPhone Duo, each with a starting price. Owners of an old iPhone can pick the model, capacity, and condition to see an instant resale estimate, or use the trade in calculator to turn the old unit into a discount. Guides help buyers check battery and IMEI, and every negotiation moves quickly over WhatsApp. As a result, buying a used iPhone feels as easy and as safe as buying a new one, with clear and honest information at every step from browsing the catalog to the final handover.',
      techStack: ['Full Stack', 'Railway', 'SEO', 'WhatsApp'],
      features: id ? [
        'Katalog iPhone per seri lengkap dengan harga mulai',
        'Baterai, IMEI, dan kondisi tertulis di setiap unit',
        'Perkiraan harga jual instan dari model, kapasitas, dan kondisi',
        'Kalkulator tukar tambah',
        'Artikel edukasi cek baterai, IMEI, dan iPhone second',
        'Nego dan konsultasi lewat WhatsApp',
      ] : [
        'iPhone catalog by series with starting prices',
        'Battery, IMEI, and condition listed for every unit',
        'Instant resale estimate from model, capacity, and condition',
        'Trade in calculator',
        'Guides on checking battery, IMEI, and used iPhones',
        'Negotiation and support on WhatsApp',
      ],
      liveUrl: 'https://web-production-189eeed5.up.railway.app/',
    },
    ferryshop: {
      title: 'Feryshop',
      category: 'Marketplace',
      summary: id ? 'Marketplace akun game dan top up dengan 500+ produk.' : 'Game account marketplace and top up with 500+ products.',
      date: id ? 'Juni s.d. September 2026' : 'June to September 2026',
      role: 'Full Stack Developer',
      overview: id
        ? 'Feryshop adalah marketplace akun game dan layanan top up yang dibangun agar jual beli akun terasa aman. Pembeli bisa menelusuri katalog akun terverifikasi berdasarkan game, rank, skin, dan harga, lalu bertransaksi dengan pendampingan admin dan garansi anti hack back sesuai ketentuan. Di balik layar, sistem mengelola 500+ produk dan 500+ transaksi per bulan lewat inventori dan dashboard operasional, memangkas pekerjaan admin sekitar 40%, dan mempercepat laporan dari 3 jam menjadi kurang dari 1 jam. Situs juga memuat artikel panduan top up, berjalan di server sendiri dengan mail server privat, dan menjaga uptime di atas 99%. Semua alur dirancang agar pembeli baru pun bisa bertransaksi dengan tenang sampai akunnya diterima.'
        : 'Feryshop is a game account marketplace and top up service built to make buying and selling accounts feel safe. Buyers browse a catalog of verified accounts by game, rank, skin, and price, then complete the deal with admin support and an anti hack back guarantee under its terms. Behind the scenes, the system handles 500+ products and 500+ transactions a month through inventory and an operations dashboard, cuts admin work by about 40%, and turns a 3 hour report into less than 1 hour. The site also publishes top up guides, runs on its own servers with a private mail server, and keeps uptime above 99%. Every flow is designed so that even a first time buyer can complete a deal calmly, from choosing an account to receiving it safely and quickly every time.',
      techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Docker', 'Linux VPS', 'GitHub Actions', 'n8n'],
      features: id ? [
        'Katalog akun game terverifikasi dengan filter game, rank, dan harga',
        'Layanan top up game',
        'Transaksi didampingi admin dengan garansi anti hack back',
        'Inventori dan dashboard operasional dengan laporan otomatis',
        'Artikel panduan dan mail server privat',
      ] : [
        'Verified game account catalog with game, rank, and price filters',
        'Game top up service',
        'Admin assisted deals with an anti hack back guarantee',
        'Inventory and operations dashboard with automatic reports',
        'Guides and a private mail server',
      ],
      liveUrl: 'https://feryshop.com',
    },
    'smks-telematika': {
      title: 'SMKS Telematika',
      category: id ? 'Pendidikan' : 'Education',
      summary: id ? 'Website resmi sekolah dengan PPDB online dan artikel dari CMS.' : 'Official school website with online admissions and a CMS.',
      summaryWide: id ? 'Website resmi sekolah dengan PPDB online, halaman program MikroTik, dan artikel dari CMS.' : 'Official school website with online admissions, MikroTik pages, and articles from a CMS.',
      date: id ? 'Maret 2026' : 'March 2026',
      role: 'Full Stack Developer',
      overview: id
        ? 'Website resmi SMKS Telematika Indramayu dibangun ulang dengan Next.js agar sekolah punya wajah digital yang cepat, rapi, dan mudah dikelola. Calon siswa bisa mendaftar PPDB secara online, mempelajari kompetensi Teknik Komputer dan Jaringan, serta melihat program MikroTik Academy yang menyiapkan sertifikasi internasional. Situs juga menampilkan fasilitas seperti lab komputer, ruang server, dan lab MikroTik, deretan prestasi siswa dari tingkat kabupaten sampai nasional, serta artikel yang dikelola langsung dari dashboard admin. Halaman dioptimalkan untuk SEO dan tetap cepat diakses meski jaringan sekolah terbatas saat lonjakan pengunjung di masa PPDB. Kini informasi sekolah bisa diakses kapan saja dari perangkat apa pun oleh siswa dan orang tua.'
        : 'The official website of SMKS Telematika Indramayu was rebuilt with Next.js so the school has a fast, tidy, and easy to manage digital presence. Prospective students can register online, explore the Computer and Network Engineering program, and see the MikroTik Academy that prepares them for international certification. The site also shows facilities such as the computer lab, server room, and MikroTik lab, student achievements from regency to national level, and articles managed straight from an admin dashboard. Pages are tuned for search and stay fast even on the limited school network during the admission season traffic spikes. Now school information can be reached anytime from any device, and the admin team can update content without touching any code.',
      techStack: ['Next.js', 'Tailwind CSS', 'Prisma', 'Vercel'],
      features: id ? [
        'Pendaftaran PPDB online',
        'Halaman program TKJ dan MikroTik Academy',
        'Galeri fasilitas dan prestasi siswa',
        'Artikel dan berita yang dikelola dari dashboard admin',
        'Optimasi SEO untuk pencarian Google',
      ] : [
        'Online student admissions',
        'Networking and MikroTik Academy program pages',
        'Facilities and student achievement gallery',
        'Articles and news managed from an admin dashboard',
        'SEO tuned for Google search',
      ],
      liveUrl: 'https://www.smkti.sch.id',
    },
    'vico-prd-generator': {
      title: 'VICO',
      category: 'AI Tool',
      summary: id ? 'Generator PRD berbasis AI yang mengubah ide jadi spesifikasi teknis.' : 'AI PRD generator that turns an idea into a technical spec.',
      summaryWide: id ? 'Generator PRD AI yang mengubah ide jadi user story, kriteria, dan arsitektur sistem.' : 'AI PRD generator that turns an idea into user stories, criteria, and system architecture.',
      date: id ? 'April 2026' : 'April 2026',
      role: 'Founder & Developer',
      overview: id
        ? 'VICO adalah generator dokumen kebutuhan produk berbasis AI yang mengubah ide mentah menjadi dokumen teknis siap dieksekusi. Pengguna cukup menceritakan idenya, lalu VICO memandu sesi brainstorming untuk mematangkan konsep sebelum menulis apa pun. Dalam satu sesi, VICO menyusun user story, acceptance criteria, dan arsitektur sistem, lengkap dengan koleksi prompt yang dioptimalkan untuk framework modern. Hasilnya bisa diekspor ke Markdown untuk GitHub, Obsidian, atau Notion, dan strukturnya dirancang agar mudah dipahami tim engineer maupun LLM, sehingga perjalanan dari ide ke kode menjadi jauh lebih cepat dan tidak ada kebutuhan penting yang terlewat. Semua cukup diselesaikan dalam satu sesi saja.'
        : 'VICO is an AI powered product requirements generator that turns a raw idea into a technical document ready to build. Users simply describe their idea, and VICO guides a brainstorming session that shapes the concept before anything is written. In a single session it drafts user stories, acceptance criteria, and system architecture, together with a prompt collection tuned for modern frameworks. The output exports to Markdown for GitHub, Obsidian, or Notion, and its structure is designed so both engineers and LLMs understand it, which makes the path from idea to code much faster and keeps important requirements from slipping through. Everything happens in one guided session, so the team can move from a raw idea to building with a clear and complete plan in hand.',
      techStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'AI Integration', 'Vercel'],
      features: id ? [
        'Brainstorming berbantuan AI untuk mematangkan konsep',
        'PRD otomatis lengkap dengan user story dan acceptance criteria',
        'Koleksi prompt yang dioptimalkan untuk framework modern',
        'Ekspor ke Markdown untuk GitHub, Obsidian, atau Notion',
        'Output terstruktur yang mudah dipahami LLM',
      ] : [
        'AI assisted brainstorming to shape raw concepts',
        'Automatic PRDs with user stories and acceptance criteria',
        'Prompt collection optimized for modern frameworks',
        'Markdown export for GitHub, Obsidian, or Notion',
        'Structured output that LLMs understand easily',
      ],
      liveUrl: 'https://vico-black.vercel.app/',
    },
  };
  for (const k of Object.keys(all)) {
    const [problem, solution] = PROBLEM_SOLUTION[k][id ? 'id' : 'en'];
    Object.assign(all[k], { problem, solution });
  }
  return all;
};
