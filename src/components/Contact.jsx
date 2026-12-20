import React from 'react';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const EMAIL = 'aryasuhendra226@gmail.com';

export default function Contact() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  const icon = (d) => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d={d} /></svg>
  );
  const rows = [
    { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, icon: icon('M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75') },
    { label: 'LinkedIn', value: 'linkedin.com/in/aryasuhendra', href: 'https://www.linkedin.com/in/aryasuhendra', icon: icon('M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244') },
    { label: id ? 'Lokasi' : 'Location', value: id ? 'Jawa Barat, Indonesia. Siap remote.' : 'West Java, Indonesia. Open to remote.', icon: icon('M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z') },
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
        eyebrow="GET IN TOUCH"
        title={id ? 'Mari' : "Let's"}
        accent={id ? 'Berkolaborasi' : 'Collaborate'}
        subtitle={id ? 'Saya terbuka untuk peran remote dan proyek baru di AI, legaltech, dan web full stack.' : 'Open to remote roles and new projects in AI, legaltech, and full stack web.'}
      />

      {/* First version layout: info cards on the left, form on the right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start max-w-5xl mx-auto">
        <div className="space-y-4">
          <h3 className="text-[15px] font-medium text-text-primary mb-5">{id ? 'Informasi kontak' : 'Contact information'}</h3>
          {rows.map((r) => {
            const body = (
              <>
                <span className="tile shrink-0">{r.icon}</span>
                <span className="min-w-0">
                  <span className="block text-[12px] text-text-dim">{r.label}</span>
                  <span className="block text-[15px] text-text-primary break-words">{r.value}</span>
                </span>
              </>
            );
            return r.href ? (
              <a key={r.label} href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="glass-card-interactive p-4 flex items-center gap-4">{body}</a>
            ) : (
              <div key={r.label} className="glass-card p-4 flex items-center gap-4">{body}</div>
            );
          })}
        </div>

        <form onSubmit={onSubmit} className="glass-card p-6 md:p-7 flex flex-col gap-4">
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
          <button type="submit" className="btn-primary w-full mt-1 cursor-pointer">
            {id ? 'Kirim pesan' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
}
