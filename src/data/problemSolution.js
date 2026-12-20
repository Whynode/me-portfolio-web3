// Problem and solution pair per project, shown as two cards on the detail page.
// Each text is sized to fill exactly 3 justified lines on desktop.
export const PROBLEM_SOLUTION = {
  jagahukum: {
    id: ['Advokat dan peneliti hukum menghabiskan berjam jam mencari pasal dan putusan di ribuan dokumen, dan jawaban AI umum sering tidak menyebut sumber sehingga sulit dipercaya untuk perkara nyata.',
      'Kami membangun RAG di atas 2,95 juta potongan teks resmi dengan kutipan pasal yang bisa diklik, sehingga jawaban muncul di bawah 500 ms dan setiap klaim bisa dicek langsung ke sumber resminya.'],
    en: ['Lawyers and legal researchers spend hours digging through thousands of documents for articles and rulings, and generic AI answers rarely cite a source, so they are hard to trust in a real case or court filing.',
      'We built RAG over 2.95 million official text chunks with clickable article citations, so answers arrive in under 500 ms and every claim can be checked against its original official source in a single click.'],
  },
  juncto: {
    id: ['Berita hukum sering tersebar dan sulit dipahami pembaca awam, sementara regulasi baru terus terbit dan iklan kerap bercampur dengan berita sehingga perlahan mengurangi kepercayaan pembaca.',
      'Kami menyusun portal dengan 5 rubrik, ticker regulasi terbaru, dan asisten JO.AI yang menjelaskan pasal dengan dasar hukumnya, lalu memisahkan iklan ke etalase terpisah yang selalu diberi label.'],
    en: ['Legal news is scattered and hard for everyday readers to follow, new regulations keep coming out, and ads often blend into the news, which slowly erodes the trust that readers place in any legal media outlet.',
      'We built a portal with 5 desks, a live ticker of new regulations, and the JO.AI assistant that explains articles with their legal basis, while every ad lives in a separate, clearly labeled showcase away from the news.'],
  },
  infoloker: {
    id: ['Lulusan baru kesulitan mencari kerja pertama karena lowongan tersebar di banyak situs, banyak yang bergaji di bawah UMK, dan sebagian bahkan berindikasi penipuan yang merugikan pencari kerja.',
      'Kami mengumpulkan 12.000+ lowongan dari 5 sumber, memberi penanda gaji di bawah UMK dan risiko penipuan, lalu menambah CV ramah ATS, latihan tes, dan latihan wawancara suara berbasis AI.'],
    en: ['Fresh graduates struggle to find a first job because listings are spread across many sites, many pay below the minimum wage, and some of them are outright scams that target first time job seekers.',
      'We gather 12,000+ jobs from 5 sources, flag low pay and likely scams, and add an ATS friendly CV builder, practice tests, and voice interview practice with an AI assistant, all in one simple place for graduates.'],
  },
  corplex: {
    id: ['Uji tuntas hukum perusahaan biasanya dikerjakan sekali setahun, sehingga izin yang kedaluwarsa dan risiko di 8 aspek hukum baru ketahuan saat sudah menjadi masalah yang mahal untuk diperbaiki.',
      'Kami membangun pemeriksaan silang 8 aspek yang berjalan setiap hari dengan hitung mundur tenggat izin, isolasi data 4 lapis, dan audit log, sementara LLM hanya membantu drafting dan tanya jawab.'],
    en: ['Corporate legal due diligence usually happens once a year, so expired permits and risks across 8 legal areas only surface once they have already become a real, expensive problem that is hard to fix.',
      'We built daily cross checks across 8 areas with permit deadline countdowns, 4 layer data isolation, and a tamper proof audit log, while LLMs only assist with drafting documents and answering questions.'],
  },
  mrwp: {
    id: ['Calon klien dari luar Cirebon sering ragu menghubungi firma hukum karena tidak tahu bidang yang ditangani, jangkauan layanan, dan cara memulai konsultasi dengan advokat yang tepat untuk perkaranya.',
      'Kami membuat website yang menjelaskan 13 bidang praktik, peta jangkauan 38 provinsi, dan alur 5 tahap, lengkap dengan formulir perkara dan WhatsApp untuk telaah awal tanpa biaya apa pun.'],
    en: ['Prospective clients outside Cirebon often hesitate to contact a law firm because they do not know its practice areas, its reach, or how to start a consultation with the right advocate for their specific case.',
      'We built a site that explains 13 practice areas, a coverage map of 38 provinces, and a 5 stage process, with a case form and WhatsApp for a free first review of any case, wherever the client happens to live.'],
  },
  ranisell: {
    id: ['Membeli iPhone second terasa berisiko karena kondisi baterai, status IMEI, dan harga yang wajar jarang dijelaskan dengan jujur oleh penjual sejak awal transaksi, sehingga pembeli sering ragu dan takut tertipu.',
      'Kami menampilkan baterai, IMEI, dan kondisi di setiap unit, menambah perkiraan harga jual instan dan kalkulator tukar tambah, lalu memindahkan nego ke WhatsApp agar prosesnya tetap cepat.'],
    en: ['Buying a used iPhone feels risky because battery health, IMEI status, and a fair price are rarely explained honestly by sellers from the very start of a deal, so many buyers hesitate and worry about being scammed.',
      'We show battery, IMEI, and condition on every unit, add instant resale estimates and a trade in calculator, and move negotiation to WhatsApp so every deal stays fast, personal, and easy to follow until the end.'],
  },
  ferryshop: {
    id: ['Jual beli akun game rawan penipuan dan hack back, sementara pengelolaan ratusan produk dan transaksi secara manual membuat laporan admin memakan waktu berjam jam setiap minggu.',
      'Kami membangun marketplace dengan akun terverifikasi, pendampingan admin, dan garansi anti hack back, ditambah inventori serta dashboard yang memangkas kerja admin hingga sekitar 40%.'],
    en: ['Trading game accounts is prone to fraud and hack backs, while managing hundreds of products and transactions by hand makes the weekly admin reports take hours of slow manual work to finish.',
      'We built a marketplace with verified accounts, admin assisted deals, and an anti hack back guarantee, plus inventory and an operations dashboard that together cut routine admin work by about 40%.'],
  },
  'smks-telematika': {
    id: ['Website sekolah lama lambat saat lonjakan pengunjung di masa PPDB, sulit diperbarui oleh staf, dan kurang menampilkan program unggulan serta deretan prestasi siswa yang sebenarnya membanggakan.',
      'Kami membangun ulang situs dengan Next.js, PPDB online, halaman program dan prestasi, serta dashboard admin untuk artikel, sehingga situs tetap cepat dan mudah dikelola oleh staf sekolah sendiri.'],
    en: ['The old school site slowed down during admission traffic spikes, was hard for staff to update, and barely showed the school\'s strong programs and the many achievements its students had earned.',
      'We rebuilt it with Next.js, online admissions, program and achievement pages, and an admin dashboard for articles, so it stays fast on any network and easy for school staff to manage without any code.'],
  },
  'vico-prd-generator': {
    id: ['Ide produk sering langsung dikoding tanpa dokumen kebutuhan yang jelas, sehingga fitur penting, edge case, dan batasan teknis baru ketahuan di tengah jalan dan memaksa tim mengulang pekerjaan.',
      'Kami membuat alur AI yang memandu brainstorming lalu menyusun user story, acceptance criteria, dan arsitektur dalam satu sesi, siap diekspor ke Markdown untuk GitHub, Obsidian, atau Notion.'],
    en: ['Product ideas often go straight to code without clear requirements, so key features, edge cases, and technical limits only show up halfway through, forcing the team to redo work they thought was finished.',
      'We built an AI flow that guides brainstorming, then drafts user stories, acceptance criteria, and architecture in one session, ready to export as Markdown for GitHub, Obsidian, or Notion in a single click.'],
  },
};
