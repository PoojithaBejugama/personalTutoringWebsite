import { Check } from 'lucide-react';
import { content } from '../config/content';
import Section from './Section';
import Reveal from './Reveal';

export default function Pricing() {
  const p = content.pricing;
  if (!p.show) return null;
  return (
    <Section id="pricing" label={p.label} title={p.title} subtitle={p.subtitle} tone="mist">
      <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
        {p.plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.1}>
            <div className="h-full rounded-2xl bg-white p-8 ring-1 ring-navy/10">
              <h3 className="text-xl">{plan.name}</h3>
              <p className="mt-4">
                <span className="text-5xl font-bold text-navy">{plan.price}</span>
                <span className="ml-2 text-ink/70">{plan.period}</span>
              </p>
              <p className="mt-4 text-ink/80">{plan.description}</p>
              <p className="mt-6 flex items-center gap-2 text-sm font-medium text-berry">
                <Check className="h-4 w-4" aria-hidden="true" /> First 15 minutes free
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6">
        <a href="#booking" className="btn-primary">Book a free trial</a>
      </p>
    </Section>
  );
}
