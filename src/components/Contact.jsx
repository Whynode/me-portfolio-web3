import React from 'react';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const EMAIL = 'aryasuhendra226@gmail.com';

export default function Contact() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  const rows = [
    { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
    { label: 'LinkedIn', value: 'linkedin.com/in/aryasuhendra', href: 'https://www.linkedin.com/in/aryasuhendra' },
    { label: id ? 'Lokasi' : 'Location', value: id ? 'Jawa Barat, Indonesia. Siap remote.' : 'West Java, Indonesia. Open to remote.' },
  ];

  const onSubmit = (e) => {
    e.preventDefault();
    const f = e.target.elements;
    const body = `${id ? 'Dari' : 'From'} ${f.name.value} (${f.email.value})\n\n${f.message.value}`;
    window.open(`mailto:${EMAIL}?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(body)}`, '_self');
  };

  return (
    <section id="contact" className="rail-section">
      <SectionHeader
        eyebrow={id ? 'Kontak' : 'Contact'}
        title={id ? 'Punya produk yang ingin dibangun?' : 'Have a product to build?'}
        subtitle={id ? 'Saya terbuka untuk peran remote dan proyek baru di AI, legaltech, dan web full stack.' : 'Open to remote roles and new projects in AI, legaltech, and full stack web.'}
      />

      <div className="max-w-3xl mx-auto">
        <dl className="grid sm:grid-cols-3 border-y border-glass-border mb-10">
          {rows.map((r) => (
            <div key={r.label} className="py-5 px-3 text-center border-glass-border [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-t-0 sm:[&:not(:first-child)]:border-l">
              <dt className="text-[13px] text-text-dim">{r.label}</dt>
              <dd className="mt-1 text-[15px] text-text-primary break-words">
                {r.href ? (
                  <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    {r.value}
                  </a>
                ) : r.value}
              </dd>
            </div>
          ))}
        </dl>

        <form onSubmit={onSubmit} className="glass-card p-6 md:p-8 flex flex-col gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <label className="sr-only" htmlFor="c-name">{id ? 'Nama' : 'Name'}</label>
            <input id="c-name" name="name" type="text" required className="field" placeholder={id ? 'Nama' : 'Name'} />
            <label className="sr-only" htmlFor="c-email">Email</label>
            <input id="c-email" name="email" type="email" required className="field" placeholder="Email" />
          </div>
          <label className="sr-only" htmlFor="c-subject">{id ? 'Subjek' : 'Subject'}</label>
          <input id="c-subject" name="subject" type="text" required className="field" placeholder={id ? 'Subjek' : 'Subject'} />
          <label className="sr-only" htmlFor="c-message">{id ? 'Pesan' : 'Message'}</label>
          <textarea id="c-message" name="message" rows={5} required className="field resize-none" placeholder={id ? 'Ceritakan proyek atau peran yang Anda tawarkan' : 'Tell me about the project or role'} />
          <button type="submit" className="btn-primary self-center mt-2 cursor-pointer">
            {id ? 'Kirim pesan' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
}
