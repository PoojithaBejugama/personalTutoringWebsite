import { useEffect } from 'react';
import { content } from '../config/content';
import Section from './Section';

export default function InstagramFeed() {
  const { posts = [], username, label, title, subtitle } = content.instagram;

  useEffect(() => {
    if (!posts.length) return;
    let script = document.getElementById('instagram-embed-script');
    if (!script) {
      script = document.createElement('script');
      script.id = 'instagram-embed-script';
      script.async = true;
      script.src = 'https://www.instagram.com/embed.js';
      document.body.appendChild(script);
    }
    window.instgrm?.Embeds?.process?.();
  }, [posts]);

  return (
    <Section id="instagram" label={label} title={title} subtitle={subtitle} tone="mist">
      {posts.length === 0 ? (
        <a
          href={`https://www.instagram.com/${username}/`}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
        >
          Follow @{username}
        </a>
      ) : (
        <div className="grid items-start gap-6 md:grid-cols-2">
          {posts.map((url) => (
            <div key={url} className="rounded-2xl bg-white p-4 ring-1 ring-navy/10">
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={url}
                data-instgrm-version="14"
                style={{ background: '#fff', border: 0, margin: 0, maxWidth: '100%', minWidth: '100%', width: '100%' }}
              />
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
