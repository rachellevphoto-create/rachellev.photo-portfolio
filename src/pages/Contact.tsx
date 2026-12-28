import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';
import ScrollFadeIn from '../components/ScrollFadeIn';
import { useLang } from '../i18n/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '../data/site';

const fieldClass =
  'mt-2 w-full rounded-sm border border-gray-light bg-white px-4 py-3 text-base text-teal-dark outline-none transition-colors focus:border-coral dark:border-surface-dark dark:bg-surface-dark dark:text-offwhite';
const labelClass = 'block text-xs font-medium uppercase tracking-[0.2em] text-gray-warm';

export default function Contact() {
  const { t } = useLang();
  usePageTitle(t.contact.title);

  const [form, setForm] = useState({ name: '', email: '', phone: '', type: '', date: '', message: '' });
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [honey, setHoney] = useState('');

  // GitHub Pages has no server, so the form is sent by FormSubmit (formsubmit.co),
  // which emails it to EMAIL. The first message ever sent asks to activate the form.
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const subject = `${t.contact.subject}${form.type ? ` – ${form.type}` : ''} – ${form.name}`;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        signal: AbortSignal.timeout(20000),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          [t.contact.name]: form.name,
          email: form.email,
          [t.contact.phoneField]: form.phone,
          [t.contact.type]: form.type,
          [t.contact.date]: form.date,
          [t.contact.message]: form.message,
          _subject: subject,
          _replyto: form.email,
          _template: 'table',
          _honey: honey,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && String(data.success) === 'false')) throw new Error('send failed');
      setStatus('sent');
      setForm({ name: '', email: '', phone: '', type: '', date: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const contactMethods = [
    { icon: Mail, label: t.contact.email, value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Phone, label: t.contact.phone, value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="mx-auto max-w-2xl px-6 py-8 md:px-10">
        <ScrollFadeIn>
          <h1 className="text-center font-serif text-4xl font-semibold text-teal-dark dark:text-offwhite md:text-5xl">
            {t.contact.title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-center text-base leading-relaxed text-gray-warm">
            {t.contact.subtitle}
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn delay={0.1}>
          <form onSubmit={onSubmit} className="mt-14 space-y-6">
            <h2 className="font-serif text-2xl text-teal-dark dark:text-offwhite">{t.contact.formTitle}</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <label className={labelClass}>
                {t.contact.name}
                <input required value={form.name} onChange={set('name')} autoComplete="name" className={fieldClass} />
              </label>
              <label className={labelClass}>
                {t.contact.replyEmail}
                <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" className={fieldClass} dir="ltr" />
              </label>
              <label className={labelClass}>
                {t.contact.phoneField}
                <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" className={fieldClass} dir="ltr" />
              </label>
              <label className={labelClass}>
                {t.contact.date}
                <input type="date" value={form.date} onChange={set('date')} className={fieldClass} />
              </label>
            </div>
            <label className={labelClass}>
              {t.contact.type}
              <select value={form.type} onChange={set('type')} className={fieldClass}>
                <option value="">—</option>
                {t.services.items.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
                <option value={t.contact.typeOther}>{t.contact.typeOther}</option>
              </select>
            </label>
            <label className={labelClass}>
              {t.contact.message}
              <textarea required rows={5} value={form.message} onChange={set('message')} className={fieldClass} />
            </label>
            {/* Spam trap: hidden from people, bots fill it in */}
            <input
              type="text"
              name="_honey"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div className="flex flex-col items-center gap-3">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 rounded-full bg-coral px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-coral-light disabled:cursor-wait disabled:opacity-70"
              >
                <Send size={16} className="rtl:-scale-x-100" />
                {status === 'sending' ? t.contact.sending : t.contact.send}
              </button>
              {status === 'sent' && (
                <p role="status" className="text-center text-sm font-medium text-teal dark:text-teal-light">{t.contact.sent}</p>
              )}
              {status === 'error' && (
                <p role="alert" className="text-center text-sm font-medium text-coral">{t.contact.error}</p>
              )}
            </div>
          </form>
        </ScrollFadeIn>

        <h2 className="mt-16 text-center font-serif text-2xl text-teal-dark dark:text-offwhite">{t.contact.orDirect}</h2>
        <div className="mt-8 space-y-6">
          {contactMethods.map(({ icon: Icon, label, value, href }, i) => (
            <ScrollFadeIn key={label} delay={i * 0.1}>
              <a
                href={href}
                className="group flex items-center gap-6 rounded-sm border border-gray-light p-6 transition-all duration-300 hover:border-coral hover:shadow-sm dark:border-surface-dark dark:hover:border-coral"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-offwhite text-teal transition-colors group-hover:bg-coral group-hover:text-white dark:bg-surface-dark dark:text-teal-light">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-warm">{label}</p>
                  <p className="mt-1 text-base font-medium text-teal-dark dark:text-offwhite md:text-lg" dir="ltr">
                    {value}
                  </p>
                </div>
              </a>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
