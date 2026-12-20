import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { useLanguage } from '../components/Navbar';
import imgJagaHukum from '../assets/portfolio_image/project-jagahukum.jpg';
import imgInfoLoker from '../assets/portfolio_image/project-infoloker.jpg';
import imgCorplex from '../assets/portfolio_image/project-corplex.jpg';
import imgVico from '../assets/portfolio_image/project-vico.png';

const projectKeys = ['jagahukum', 'infoloker', 'corplex', 'vico-prd-generator'];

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
        ? 'JagaHukum adalah asisten riset hukum Indonesia berbasis AI yang dirancang bersama advokat, akademisi hukum, dan notaris. Sistem membaca 880.000+ dokumen hukum resmi yang dipecah menjadi 2,95 juta potongan teks terindeks, lalu menjawab pertanyaan dalam waktu di bawah 500 ms dengan kutipan pasal yang bisa diklik ke sumbernya. Pengguna melaporkan riset yang biasanya 2 jam kini selesai dalam 5 menit.'
        : 'JagaHukum is an AI legal research assistant for Indonesian law, designed with advocates, legal academics, and notaries. It reads 880,000+ official legal documents split into 2.95 million indexed text chunks and answers in under 500 ms with clickable article citations. Users report research that used to take 2 hours now takes 5 minutes.',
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
    infoloker: {
      title: 'InfoLoker',
      category: 'CAREER AI',
      date: id ? 'November 2026 s.d. Sekarang' : 'November 2026 to Present',
      role: 'Full Stack Developer',
      image: imgInfoLoker,
      overview: id
        ? 'InfoLoker adalah asisten karier untuk lulusan baru. Platform mengumpulkan 12.000+ lowongan aktif dari LinkedIn, JobStreet, Karirhub Kemnaker, Glints, dan halaman karier perusahaan, lalu menandai lowongan bergaji di bawah UMK atau berindikasi penipuan supaya pencari kerja pertama tidak tertipu.'
        : 'InfoLoker is a career assistant for fresh graduates. It aggregates 12,000+ active jobs from LinkedIn, JobStreet, Karirhub Kemnaker, Glints, and company career pages, then flags listings paying below the regional minimum wage or showing signs of fraud so first time job seekers stay safe.',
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
        ? 'Corplex adalah platform uji tuntas hukum berkelanjutan milik Firma MRWP. Perusahaan mengunggah dokumennya, sistem memeriksa silang 8 aspek hukum, menghitung mundur tenggat izin, lalu meneruskan temuan penting ke advokat. Uji tuntas yang biasanya dikerjakan sekali setahun kini berjalan terus menerus.'
        : 'Corplex is a continuous legal due diligence platform by MRWP law firm. Companies upload their documents, the system cross checks 8 legal aspects, counts down permit deadlines, and escalates key findings to advocates. Due diligence that used to happen once a year now runs continuously.',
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
        ? 'VICO adalah generator dokumen kebutuhan produk (PRD) berbasis AI yang mengubah ide menjadi dokumen teknis siap dieksekusi. VICO menghasilkan user story, acceptance criteria, dan arsitektur sistem dalam satu sesi.'
        : 'VICO is an AI powered Product Requirements Document generator that turns ideas into ready to build technical documents. It produces user stories, acceptance criteria, and system architecture in one session.',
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
  const db = projectDatabase(lang);
  const key = db[id] ? id : projectKeys[0];
  const project = db[key];
  const currentIndex = projectKeys.indexOf(key);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const prevProject = currentIndex > 0 ? projectKeys[currentIndex - 1] : null;
  const nextProject = currentIndex < projectKeys.length - 1 ? projectKeys[currentIndex + 1] : null;

  return (
    <div className="pt-28 pb-20 px-6 max-w-5xl mx-auto min-h-screen relative z-10">
      <div className="glow-blob glow-blob-purple w-[400px] h-[400px] absolute top-[10%] right-[-10%] opacity-[0.07]"></div>

      <Link to="/" className="inline-flex items-center text-text-muted hover:text-accent transition-colors duration-300 mb-8 group" data-hover>
        <svg className="w-3.5 h-3.5 mr-2 transform group-hover:-translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span className="text-xs font-medium">{lang === 'id' ? 'Kembali ke Portofolio' : 'Back to Portfolio'}</span>
      </Link>

      <header className="mb-12">
        <motion.div initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="mb-3">
          <span className="inline-flex px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[9px] font-bold tracking-widest">
            {project.category}
          </span>
        </motion.div>
        <motion.h1 
          initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-2xl md:text-4xl lg:text-[2.5rem] font-bold text-text-primary mb-5 leading-tight"
        >
          {project.title}
        </motion.h1>
        <motion.div 
          initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-5 text-xs text-text-muted border-t border-b border-glass-border py-3"
        >
          <p><strong className="text-text-primary">{lang === 'id' ? 'Peran' : 'Role'}</strong> {project.role}</p>
          <p><strong className="text-text-primary">{lang === 'id' ? 'Periode' : 'Period'}</strong> {project.date}</p>
        </motion.div>
        {project.liveUrl && (
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="inline-flex items-center gap-2 px-6 py-3 mt-4 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] hover:-translate-y-1"
            data-hover
          >
            <span>{lang === 'id' ? 'Kunjungi Website' : 'Visit Website'}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </motion.a>
        )}
      </header>

      <motion.div 
        initial={{ scale: 0.97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4, duration: 0.7 }}
        className="w-full aspect-video md:aspect-21/9 rounded-2xl border border-glass-border overflow-hidden mb-12 relative group shadow-card"
      >
        <img src={project.image} alt={project.title} className="w-full h-full object-cover transform hover:scale-[1.02] transition-transform duration-700" />
        <div className="absolute inset-0 bg-linear-to-t from-bg-primary via-transparent to-transparent pointer-events-none opacity-60"></div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        
        <div className="md:col-span-2">
          <motion.section initial={{ y: 15, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-linear-to-br from-accent/15 to-accent/5 border border-accent/20 flex items-center justify-center" style={{ transform: 'perspective(100px) rotateX(4deg)' }}>
                <svg className="w-2.5 h-2.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              </div>
              {lang === 'id' ? 'Tinjauan Proyek' : 'Project Overview'}
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">{project.overview}</p>
          </motion.section>

          <motion.section initial={{ y: 15, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="mt-8">
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-linear-to-br from-accent/15 to-accent/5 border border-accent/20 flex items-center justify-center" style={{ transform: 'perspective(100px) rotateX(4deg)' }}>
                <svg className="w-2.5 h-2.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
              </div>
              {lang === 'id' ? 'Fitur Utama' : 'Key Features'}
            </h3>
            <ul className="space-y-2">
              {project.features.map((feature, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-2.5 text-sm text-text-muted"
                >
                  <span className="w-4 h-4 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="w-1 h-1 rounded-full bg-accent"></span>
                  </span>
                  {feature}
                </motion.li>
              ))}
            </ul>
          </motion.section>

          <motion.section initial={{ y: 15, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="mt-8">
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-linear-to-br from-accent/15 to-accent/5 border border-accent/20 flex items-center justify-center" style={{ transform: 'perspective(100px) rotateX(4deg)' }}>
                <svg className="w-2.5 h-2.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
              </div>
              {lang === 'id' ? 'Tantangan' : 'Challenges'}
            </h3>
            <div className="glass-card p-4 rounded-xl">
              <p className="text-sm text-text-muted leading-relaxed">{project.challenges}</p>
            </div>
          </motion.section>
        </div>

        <div>
          <motion.section initial={{ y: 15, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>
            <h3 className="text-sm font-bold text-text-primary mb-3">{lang === 'id' ? 'Teknologi' : 'Technology'}</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg glass-card text-accent text-xs font-semibold">{tech}</span>
              ))}
            </div>
          </motion.section>
        </div>
      </div>

      <div className="flex justify-between items-center border-t border-glass-border pt-8">
        {prevProject ? (
          <Link to={`/project/${prevProject}`} className="group flex items-center gap-3 text-text-muted hover:text-accent transition-colors duration-300" data-hover>
            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <div>
              <span className="text-[9px] uppercase tracking-widest text-text-dim block">{lang === 'id' ? 'Sebelumnya' : 'Previous'}</span>
              <span className="text-xs font-semibold">{db[prevProject].title}</span>
            </div>
          </Link>
        ) : <div />}
        
        {nextProject ? (
          <Link to={`/project/${nextProject}`} className="group flex items-center gap-3 text-text-muted hover:text-accent transition-colors duration-300 text-right" data-hover>
            <div>
              <span className="text-[9px] uppercase tracking-widest text-text-dim block">{lang === 'id' ? 'Selanjutnya' : 'Next'}</span>
              <span className="text-xs font-semibold">{db[nextProject].title}</span>
            </div>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}
