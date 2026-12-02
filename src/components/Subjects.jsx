import { content } from '../config/content';
import Section from './Section';
import Reveal from './Reveal';

export default function Subjects() {
  const s = content.subjects;
  return (
    <Section id="subjects" label={s.label} title={s.title} subtitle={s.subtitle}>
      <div className="grid gap-6 md:grid-cols-3">
        {s.list.map((subject, i) => (
          <Reveal key={subject.name} delay={i * 0.1}>
            <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-8">
              <p className="label">{subject.grades}</p>
              <h3 className="mt-3 text-2xl">{subject.name}</h3>
              <p className="mt-3 flex-1 text-ink/80">{subject.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {subject.courses.map((c) => (
                  <li key={c} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold tracking-wide text-navy">
                    {c}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
