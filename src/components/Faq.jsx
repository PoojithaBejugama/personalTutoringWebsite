import { ChevronDown } from 'lucide-react';
import { content } from '../config/content';
import Section from './Section';

export default function Faq() {
  const f = content.faq;
  return (
    <Section id="faq" label={f.label} title={f.title}>
      <div className="max-w-3xl divide-y divide-navy/10 border-y border-navy/10">
        {f.list.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown className="h-5 w-5 shrink-0 text-berry transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-3 text-ink/80">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
