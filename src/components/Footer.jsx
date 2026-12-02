import { content } from '../config/content';
import logo from '../assets/logo-dark.svg';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy py-12 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
        <div>
          <img src={logo} alt={content.brand.name} className="h-10 w-auto" />
          <p className="mt-4 text-sm">&copy; {year} {content.brand.name}. Grade 9-12 Math &amp; Physics in Durham Region, Ontario.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm md:items-end">
          <a className="font-medium text-white hover:text-berry-bright" href={`https://www.instagram.com/${content.instagram.username}/`} target="_blank" rel="noreferrer">
            @{content.instagram.username}
          </a>
          <a className="hover:text-white" href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
          <p className="text-xs text-white/50">Not affiliated with the University of Toronto.</p>
        </div>
      </div>
    </footer>
  );
}
