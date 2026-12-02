import { useState } from 'react';
import { Mail, Instagram } from 'lucide-react';
import { content } from '../config/content';
import Section from './Section';
import Reveal from './Reveal';

const field =
  'mt-2 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-navy outline-none focus:border-berry focus:ring-2 focus:ring-berry/30';

export default function Contact() {
  const c = content.contact;
  const [data, setData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!data.name.trim()) er.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) er.email = 'Please enter a valid email.';
    if (!data.message.trim()) er.message = 'Please write a short message.';
    setErrors(er);
    if (Object.keys(er).length) return;

    // Opens the visitor's email app with the message filled in.
    const subject = encodeURIComponent('Tutoring inquiry');
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
    window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <Section id="contact" label={c.label} title={c.title} subtitle={c.subtitle}>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <form onSubmit={onSubmit} noValidate className="space-y-5">
            {[
              ['name', 'Your name', 'text'],
              ['email', 'Your email', 'email'],
            ].map(([n, label, type]) => (
              <div key={n}>
                <label htmlFor={n} className="text-sm font-semibold text-navy">{label}</label>
                <input id={n} name={n} type={type} value={data[n]} onChange={onChange} className={field} aria-invalid={!!errors[n]} />
                {errors[n] && <p className="mt-1 text-sm text-berry">{errors[n]}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="text-sm font-semibold text-navy">Message</label>
              <textarea
                id="message" name="message" rows="5" value={data.message} onChange={onChange}
                placeholder="Course, grade, and what feels hard right now"
                className={`${field} resize-none`} aria-invalid={!!errors.message}
              />
              {errors.message && <p className="mt-1 text-sm text-berry">{errors.message}</p>}
            </div>
            <button type="submit" className="btn-primary">Send message</button>
            {sent && (
              <p role="status" className="text-sm text-ink/80">
                Your email app should open with the message ready to send. If it does not, email me directly at{' '}
                <a className="font-semibold text-berry underline" href={`mailto:${c.email}`}>{c.email}</a>.
              </p>
            )}
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl bg-mist p-8">
            <h3 className="text-xl">Prefer to reach out directly?</h3>
            <ul className="mt-6 space-y-4 text-navy">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-berry" aria-hidden="true" />
                <a className="font-medium hover:text-berry" href={`mailto:${c.email}`}>{c.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-5 w-5 text-berry" aria-hidden="true" />
                <a
                  className="font-medium hover:text-berry"
                  href={`https://www.instagram.com/${content.instagram.username}/`}
                  target="_blank" rel="noreferrer"
                >
                  @{content.instagram.username}
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
