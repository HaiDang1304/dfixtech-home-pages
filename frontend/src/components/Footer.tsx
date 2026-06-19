const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="theme-section px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <a href="#" className="text-lg font-black uppercase tracking-[0.22em]">DFIX TECH</a>
          <p className="theme-muted mt-4 max-w-md text-sm leading-6">Thiết kế website và sản phẩm số rõ ràng, hiện đại, phù hợp nhu cầu thực tế.</p>
        </div>
        <nav aria-label="Footer navigation" className="theme-muted flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold">
          {links.map((link) => <a key={link.href} href={link.href} className="transition hover:text-cyan-200">{link.label}</a>)}
        </nav>
      </div>
      <div className="theme-muted mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-[var(--site-border)] pt-6 text-xs opacity-70 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} DFIX TECH. All rights reserved.</p>
        <p>Thiết kế và phát triển tại Việt Nam.</p>
      </div>
    </footer>
  );
}
