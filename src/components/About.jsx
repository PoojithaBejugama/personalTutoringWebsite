import { content } from '../config/content';
import Section from './Section';
import Reveal from './Reveal';
import markDark from '../assets/mark-dark.svg';

export default function About() {
  const a = content.about;
  return (
    <Section id="about" label={a.label} title={a.title} tone="navy">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <Reveal>
          <p className="text-lg leading-relaxed text-white/85">{a.description}</p>
          <p className="mt-5 text-sm font-medium text-white/60">{a.languages}</p>
          <img src={markDark} alt="" aria-hidden="true" className="mt-10 hidden h-28 w-28 opacity-90 lg:block" />
        </Reveal>

        <div className="grid gap-4">
          {a.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <h3 className="text-lg !text-white">{v.title}</h3>
                <p className="mt-2 text-white/75">{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
