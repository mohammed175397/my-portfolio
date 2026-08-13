import { siteConfig } from '../../data/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-border bg-[#0a0a0a]">
      <div className="section-container flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-semibold text-[#739EC9]">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-i">{siteConfig.role}</p>
        </div>

        <p className="text-sm text-ink-subtle">
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
