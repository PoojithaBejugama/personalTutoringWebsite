import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { content } from '../config/content';
import logo from '../assets/logo-light.svg';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" aria-label={`${content.brand.name} home`} onClick={() => setOpen(false)}>
          <img src={logo} alt={content.brand.name} className="h-9 w-auto" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {content.nav.links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-navy hover:text-berry">
              {l.name}
            </a>
          ))}
          <a href="#booking" className="btn-primary !py-2">Free trial</a>
        </nav>

        <button
          className="p-2 text-navy md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-navy/10 bg-white px-6 py-4 md:hidden" aria-label="Mobile">
          {content.nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-base font-medium text-navy"
            >
              {l.name}
            </a>
          ))}
          <a href="#booking" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
            Book a free trial
          </a>
        </nav>
      )}
    </header>
  );
}
