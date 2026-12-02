import { content } from '../config/content';
import Section from './Section';
import Reveal from './Reveal';

export default function HowItWorks() {
  const s = content.steps;
  return (
    <Section id="how" label={s.label} title={s.title} tone="mist">
      <ol className="grid gap-6 md:grid-cols-3">
        {s.list.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.1}>
            <li className="h-full list-none rounded-2xl bg-white p-8 ring-1 ring-navy/10">
              <span className="text-4xl font-bold text-berry">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 text-xl">{step.title}</h3>
              <p className="mt-3 text-ink/80">{step.description}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
