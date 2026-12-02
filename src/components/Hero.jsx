import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../config/content';
import Sparkle from './Sparkle';

function GraphArt() {
  return (
    <svg
      className="pointer-events-none absolute right-[-8%] top-1/2 hidden h-[120%] w-[62%] -translate-y-1/2 text-white opacity-[0.1] md:block"
      viewBox="0 0 600 600"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M60 540V60M60 540H560" />
      <path d="M60 340H560M310 60V540" strokeDasharray="4 8" />
      <path d="M110 120C190 560 430 560 510 120" />
      <path d="M60 60l-8 14M60 60l8 14M560 540l-14-8M560 540l-14 8" />
      <circle cx="310" cy="470" r="6" fill="currentColor" />
    </svg>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const h = content.hero;
  const fade = (delay) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } };

  return (
    <section id="home" className="relative overflow-hidden bg-navy pt-16">
      <GraphArt />
      <Sparkle className="absolute right-[10%] top-28 hidden text-berry-bright/80 md:block" size={44} />
      <Sparkle className="absolute right-[24%] top-[62%] hidden text-white/30 md:block" size={20} />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <motion.p {...fade(0)} className="label !text-berry-bright">{h.label}</motion.p>
        <motion.h1
          {...fade(0.1)}
          className="mt-5 max-w-3xl text-4xl !text-white sm:text-6xl lg:text-7xl"
        >
          {h.title}
        </motion.h1>
        <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-lg text-white/80">
          {h.subtitle}
        </motion.p>
        <motion.p {...fade(0.25)} className="mt-4 text-sm font-medium text-white/60">
          {h.credential}
        </motion.p>

        <motion.div {...fade(0.3)} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#booking" className="btn-primary ring-1 ring-berry-bright/50">{h.ctaPrimary}</a>
          <a href="#subjects" className="btn-ghost-dark">{h.ctaSecondary}</a>
        </motion.div>

        <motion.ul
          {...fade(0.4)}
          className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm font-medium text-white/80"
        >
          {h.facts.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <Sparkle className="text-berry-bright" size={12} />
              {f}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
