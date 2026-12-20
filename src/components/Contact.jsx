import React from 'react';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const EMAIL = 'aryasuhendra226@gmail.com';

export default function Contact() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  const onSubmit = (e) => {
    e.preventDefault();
    const f = e.target.elements;
    const body = `${id ? 'Dari' : 'From'} ${f.name.value} (${f.email.value})\n\n${f.message.value}`;
    window.open(`mailto:${EMAIL}?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(body)}`, '_self');
  };

  return (
    <section id="contact" className="rail-section">
      <SectionHeader
        title={id ? 'Mari' : "Let's"}
        accent={id ? 'Berkolaborasi' : 'Collaborate'}
        subtitle={id ? 'Terbuka untuk peran remote dan proyek AI baru.' : 'Open to remote roles and new AI projects.'}
      />

      <div className="max-w-2xl mx-auto">
        <form onSubmit={onSubmit} className="glass-card !rounded-[32px] p-5 md:p-7 flex flex-col gap-3.5">
          <div className="grid md:grid-cols-2 gap-3.5">
            <label className="sr-only" htmlFor="c-name">{id ? 'Nama' : 'Name'}</label>
            <input id="c-name" name="name" type="text" required className="field" placeholder={id ? 'Nama' : 'Name'} />
            <label className="sr-only" htmlFor="c-email">Email</label>
            <input id="c-email" name="email" type="email" required className="field" placeholder="Email" />
          </div>
          <label className="sr-only" htmlFor="c-subject">{id ? 'Subjek' : 'Subject'}</label>
          <input id="c-subject" name="subject" type="text" required className="field" placeholder={id ? 'Subjek' : 'Subject'} />
          <label className="sr-only" htmlFor="c-message">{id ? 'Pesan' : 'Message'}</label>
          <textarea id="c-message" name="message" rows={5} required className="field !rounded-[24px] resize-none" placeholder={id ? 'Ceritakan proyek atau peran yang Anda tawarkan' : 'Tell me about the project or role'} />
          <button type="submit" className="btn-primary w-full mt-1 cursor-pointer">
            {id ? 'Kirim pesan' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
}
