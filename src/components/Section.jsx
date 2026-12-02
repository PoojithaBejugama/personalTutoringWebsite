import Reveal from './Reveal';

export default function Section({ id, label, title, subtitle, tone = 'white', children }) {
  const bg = tone === 'mist' ? 'bg-mist' : tone === 'navy' ? 'bg-navy' : 'bg-white';
  const dark = tone === 'navy';
  return (
    <section id={id} className={`${bg} py-20 sm:py-28`}>
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 max-w-2xl">
          {label && <p className={`label ${dark ? '!text-berry-bright' : ''}`}>{label}</p>}
          <h2 className={`mt-3 text-3xl sm:text-5xl ${dark ? '!text-white' : ''}`}>{title}</h2>
          {subtitle && (
            <p className={`mt-4 text-lg ${dark ? 'text-white/75' : 'text-ink/80'}`}>{subtitle}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
