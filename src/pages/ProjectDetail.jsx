import React, { useEffect } from 'react';
import Footer from '../components/Footer';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { useLanguage } from '../components/Navbar';
import imgJagaHukum from '../assets/portfolio_image/project-jagahukum.jpg';
import imgInfoLoker from '../assets/portfolio_image/project-infoloker.jpg';
import imgCorplex from '../assets/portfolio_image/project-corplex.jpg';
import imgVico from '../assets/portfolio_image/project-vico.png';
import imgJuncto from '../assets/portfolio_image/project-juncto.jpg';

const projectKeys = ['jagahukum', 'juncto', 'infoloker', 'corplex', 'vico-prd-generator'];

const projectDatabase = (lang) => {
  const id = lang === 'id';
  return {
    jagahukum: {
      title: 'JagaHukum',
      category: 'LEGAL AI',
      date: id ? 'Juni 2026 s.d. Sekarang' : 'June 2026 to Present',
      role: id ? 'Web Developer, lalu AI Engineer' : 'Web Developer, then AI Engineer',
      image: imgJagaHukum,
      overview: id
        ? 'JagaHukum adalah asisten riset hukum Indonesia berbasis AI yang dirancang bersama advokat, akademisi hukum, dan notaris. Sistem membaca 880.000+ dokumen hukum resmi yang dipecah menjadi 2,95 juta potongan teks terindeks, lalu menjawab di bawah 500 ms dengan kutipan pasal yang bisa diklik ke sumbernya. Riset yang biasanya berjam jam kini selesai dalam hitungan menit.'
        : 'JagaHukum is an AI legal research assistant for Indonesian law, designed together with advocates, legal academics, and notaries. It reads 880,000+ official legal documents split into 2.95 million indexed text chunks, then answers in under 500 ms with article citations that link back to the source. Research that used to take hours is now done in a matter of minutes.',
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
      challenges: id
        ? 'Menjaga setiap jawaban tetap akurat dan bersumber di atas korpus jutaan potongan teks, sambil mempertahankan waktu respons di bawah 500 ms.'
        : 'Keeping every answer accurate and sourced over a corpus of millions of text chunks while holding response time under 500 ms.',
      liveUrl: 'https://jagahukum.com',
    },
    juncto: {
      title: 'Juncto Media',
      category: id ? 'MEDIA HUKUM' : 'LEGAL MEDIA',
      date: id ? 'Juni 2026 s.d. Sekarang' : 'June 2026 to Present',
      role: 'Project Manager',
      image: imgJuncto,
      overview: id
        ? 'Juncto Media adalah portal berita dan informasi hukum Indonesia yang menghubungkan fakta, regulasi, dan keadilan dari pusat sampai kabupaten dan kota. Berita disusun dalam 5 rubrik dan dilengkapi pencarian regulasi dan putusan, forum hukum, langganan Juncto+, serta asisten JO.AI yang menjawab pertanyaan pasal dan putusan lengkap dengan dasar hukumnya.'
        : 'Juncto Media is an Indonesian legal news and information portal that connects facts, regulation, and justice from the capital down to every regency and city. News is organized into 5 desks, with regulation and court ruling search, a legal forum, the Juncto+ subscription, and the JO.AI assistant that answers questions on articles and rulings with their legal basis.',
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
      challenges: id
        ? 'Menjaga redaksi tetap cepat dan akurat di banyak rubrik sekaligus, sambil memastikan iklan selalu berlabel dan tidak bercampur dengan berita.'
        : 'Keeping the newsroom fast and accurate across many desks while making sure ads are always labeled and never mixed with news.',
      liveUrl: 'https://juncto.pages.dev',
    },
    infoloker: {
      title: 'InfoLoker',
      category: 'CAREER AI',
      date: id ? 'November 2026 s.d. Sekarang' : 'November 2026 to Present',
      role: 'Full Stack Developer',
      image: imgInfoLoker,
      overview: id
        ? 'InfoLoker adalah asisten karier untuk lulusan baru. Platform mengumpulkan 12.000+ lowongan aktif dari LinkedIn, JobStreet, Karirhub Kemnaker, Glints, dan halaman karier perusahaan, lalu menandai lowongan bergaji di bawah UMK atau berindikasi penipuan. Pengguna juga mendapat CV builder ramah ATS, 35 kelas latihan tes, dan latihan wawancara suara bersama asisten AI.'
        : 'InfoLoker is a career assistant for fresh graduates. It gathers 12,000+ active jobs from LinkedIn, JobStreet, Karirhub Kemnaker, Glints, and company career pages, then flags listings that pay below the regional minimum wage or show signs of fraud. Users also get an ATS friendly CV builder, 35 practice test classes, and voice interview practice with an AI assistant.',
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
      challenges: id
        ? 'Menyatukan data lowongan dari banyak sumber dengan format berbeda, lalu menyaring lowongan palsu tanpa membuang lowongan asli.'
        : 'Unifying job data from many sources with different formats, then filtering out fake listings without dropping real ones.',
      liveUrl: 'https://infoloker.co.id',
    },
    corplex: {
      title: 'Corplex',
      category: 'LEGALTECH',
      date: id ? 'Juli 2026 s.d. Sekarang' : 'July 2026 to Present',
      role: id ? 'Software Engineer, lalu Technical Project Manager' : 'Software Engineer, then Technical Project Manager',
      image: imgCorplex,
      overview: id
        ? 'Corplex adalah platform uji tuntas hukum berkelanjutan milik Firma MRWP. Perusahaan mengunggah dokumennya, sistem memeriksa silang 8 aspek hukum, menghitung mundur tenggat izin, lalu meneruskan temuan penting ke advokat. Data setiap perusahaan dipisahkan dengan isolasi 4 lapis. Uji tuntas yang biasanya dikerjakan sekali setahun kini berjalan terus menerus setiap hari.'
        : 'Corplex is a continuous legal due diligence platform by MRWP law firm. Companies upload their documents, the system cross checks 8 legal areas, counts down permit deadlines, and escalates key findings to advocates. Each company\'s data is kept apart with 4 layer isolation. Due diligence that used to happen once a year now runs continuously, every single day.',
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
      challenges: id
        ? 'Menjamin data rahasia setiap perusahaan benar benar terpisah, dan memakai LLM hanya untuk drafting sementara pemeriksaan hukum tetap deterministik.'
        : 'Guaranteeing each company\'s confidential data stays fully isolated, and using LLMs only for drafting while legal checks stay deterministic.',
      liveUrl: 'https://corplexsystem.com',
    },
    'vico-prd-generator': {
      title: 'VICO | PRD Generator',
      category: 'AI TOOL',
      date: id ? 'April 2026' : 'April 2026',
      role: 'Founder & Developer',
      image: imgVico,
      overview: id
        ? 'VICO adalah generator dokumen kebutuhan produk berbasis AI yang mengubah ide menjadi dokumen teknis siap dieksekusi. Dalam satu sesi, VICO menyusun user story, acceptance criteria, dan arsitektur sistem, lalu mengekspornya ke Markdown untuk GitHub, Obsidian, atau Notion. Hasilnya terstruktur sehingga mudah dipahami tim engineer maupun LLM untuk mulai membangun.'
        : 'VICO is an AI powered product requirements generator that turns a raw idea into a technical document ready to build. In a single session it drafts user stories, acceptance criteria, and system architecture, then exports them to Markdown for GitHub, Obsidian, or Notion. The output is structured so both engineers and LLMs can understand it and start building right away.',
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
      challenges: id
        ? 'Merancang alur percakapan AI yang ringkas namun tetap menangkap fitur kritis, edge case, dan batasan teknis.'
        : 'Designing a concise AI conversation flow that still captures critical features, edge cases, and technical constraints.',
      liveUrl: 'https://vico-black.vercel.app/',
    },
  };
};

export default function ProjectDetail() {
  const { id } = useParams();
  const { lang } = useLanguage();
  const isId = lang === 'id';
  const db = projectDatabase(lang);
  const key = db[id] ? id : projectKeys[0];
  const project = db[key];
  const idx = projectKeys.indexOf(key);
  const prev = idx > 0 ? projectKeys[idx - 1] : null;
  const next = idx < projectKeys.length - 1 ? projectKeys[idx + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const H = ({ children }) => <h2 className="text-[17px] font-medium text-text-primary mb-3">{children}</h2>;

  // Layout of the first version: header, wide image, then a 2 plus 1 column body.
  return (
    <>
      <section className="relative px-6 md:px-12 pt-28 pb-16">
        <Link to="/#portfolio" className="inline-flex items-center gap-2 text-[14px] text-text-muted hover:text-text-primary transition-colors">
          <span aria-hidden>←</span> {isId ? 'Kembali ke portofolio' : 'Back to portfolio'}
        </Link>

        <motion.header initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-10 mb-10">
          <h1 className="text-4xl md:text-[52px] font-medium text-text-primary tracking-[-0.035em] leading-[1.05]">{project.title}</h1>
          {/* Role, period and the site button share one ruled row. */}
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 py-3 border-y border-glass-border text-[14px]">
            <p><span className="text-text-dim">{isId ? 'Peran' : 'Role'}</span> <span className="ml-2 text-text-primary">{project.role}</span></p>
            <p><span className="text-text-dim">{isId ? 'Periode' : 'Period'}</span> <span className="ml-2 text-text-primary">{project.date}</span></p>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !px-5 sm:ml-auto">
              {isId ? 'Kunjungi website' : 'Visit website'} <span aria-hidden>↗</span>
            </a>
          </div>
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }} className="glass-card p-2 mb-14">
          <img src={project.image} alt={project.title} className="w-full aspect-video md:aspect-[21/9] object-cover object-top rounded-[13px]" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-10">
            <div>
              <H>{isId ? 'Tinjauan proyek' : 'Project overview'}</H>
              <p className="text-[15.5px] text-text-muted leading-relaxed text-justify">{project.overview}</p>
            </div>
            <div>
              <H>{isId ? 'Fitur utama' : 'Key features'}</H>
              <ul className="space-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] text-text-muted leading-relaxed">
                    <span className="mt-[9px] w-1.5 h-1.5 rounded-[2px] bg-accent shrink-0" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <H>{isId ? 'Tantangan' : 'Challenge'}</H>
              <div className="glass-card p-5">
                <p className="text-[15px] text-text-muted leading-relaxed">{project.challenges}</p>
              </div>
            </div>
          </div>

          <aside>
            <div className="glass-card p-5 md:sticky md:top-24">
              <H>{isId ? 'Teknologi' : 'Technology'}</H>
              <ul className="space-y-2">
                {project.techStack.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-[14.5px] text-text-primary">
                    <span className="w-1.5 h-1.5 rounded-[2px] bg-accent shrink-0" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <nav className="rail-section !py-10 flex justify-between gap-6">
        {prev ? (
          <Link to={`/project/${prev}`} className="group">
            <span className="block text-[13px] text-text-dim">{isId ? 'Sebelumnya' : 'Previous'}</span>
            <span className="text-[17px] text-text-primary group-hover:text-accent transition-colors">← {db[prev].title}</span>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/project/${next}`} className="group text-right">
            <span className="block text-[13px] text-text-dim">{isId ? 'Selanjutnya' : 'Next'}</span>
            <span className="text-[17px] text-text-primary group-hover:text-accent transition-colors">{db[next].title} →</span>
          </Link>
        ) : <span />}
      </nav>
      <Footer />
    </>
  );
}
