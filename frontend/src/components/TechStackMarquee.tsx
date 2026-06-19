type Technology = {
  name: string;
  href: string;
  icon: string;
  color: string;
};

const technologies: Technology[] = [
  { name: "Next.js", href: "https://nextjs.org/", icon: "nextdotjs", color: "0F172A" },
  { name: "React", href: "https://react.dev/", icon: "react", color: "149ECA" },
  { name: "TypeScript", href: "https://www.typescriptlang.org/", icon: "typescript", color: "3178C6" },
  { name: "Tailwind CSS", href: "https://tailwindcss.com/", icon: "tailwindcss", color: "06B6D4" },
  { name: "Node.js", href: "https://nodejs.org/", icon: "nodedotjs", color: "5FA04E" },
  { name: "NestJS", href: "https://nestjs.com/", icon: "nestjs", color: "E0234E" },
  { name: "MySQL", href: "https://www.mysql.com/", icon: "mysql", color: "4479A1" },
  { name: "PostgreSQL", href: "https://www.postgresql.org/", icon: "postgresql", color: "4169E1" },
  { name: "Firebase", href: "https://firebase.google.com/", icon: "firebase", color: "DD2C00" },
  { name: "Figma", href: "https://www.figma.com/", icon: "figma", color: "F24E1E" },
  { name: "WordPress", href: "https://wordpress.org/", icon: "wordpress", color: "21759B" },
  { name: "UI/UX", href: "https://www.nngroup.com/articles/definition-user-experience/", icon: "materialdesign", color: "2563EB" },
];

const rows = [technologies.slice(0, 6), technologies.slice(6)];

type MarqueeRowProps = {
  items: Technology[];
  reverse?: boolean;
};

function MarqueeRow({ items, reverse = false }: MarqueeRowProps) {
  const repeatedItems = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <div
        className={[
          "tech-marquee-track flex w-max items-center gap-3 py-2 sm:gap-4",
          reverse ? "tech-marquee-track-reverse" : "",
        ].join(" ")}
      >
        {repeatedItems.map((technology, index) => {
          const isDuplicate = index >= items.length;

          return (
            <a
              key={`${technology.name}-${index}`}
              href={technology.href}
              target="_blank"
              rel="noreferrer"
              aria-hidden={isDuplicate}
              tabIndex={isDuplicate ? -1 : 0}
              className="theme-card group flex h-16 min-w-[168px] shrink-0 items-center gap-3 rounded-lg border px-5 text-sm font-bold shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:text-blue-500 hover:shadow-[0_16px_36px_rgba(37,99,235,0.12)] sm:h-[72px] sm:min-w-[190px] sm:px-6 sm:text-base"
            >
              <span className="theme-subtle grid size-9 shrink-0 place-items-center rounded-md border border-[var(--site-border)] transition group-hover:bg-blue-500/10 sm:size-10">
                <img
                  src={`https://cdn.simpleicons.org/${technology.icon}/${technology.color}`}
                  alt=""
                  width={24}
                  height={24}
                  loading="lazy"
                  className="size-5 object-contain sm:size-6"
                />
              </span>
              <span>{technology.name}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function TechStackMarquee() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      className="theme-section-soft relative -mt-px overflow-hidden px-6 pb-24 pt-10 sm:pb-28 sm:pt-12"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(59,130,246,0.07),transparent_34%)]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-blue-600">Tech stack</p>
          <h2 id="tech-stack-title" className="mt-3 text-3xl font-black tracking-[-0.03em] sm:text-4xl">
            Công nghệ chúng tôi sử dụng
          </h2>
          <p className="theme-muted mx-auto mt-4 max-w-xl text-sm leading-6 sm:text-base">
            DFIX TECH xây dựng sản phẩm số bằng những công nghệ hiện đại, linh hoạt và dễ mở rộng.
          </p>
        </div>

        <div className="tech-marquee relative mt-10 space-y-2 overflow-hidden sm:mt-12 sm:space-y-3">
          <div className="tech-marquee-edge-left pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-32" />
          <div className="tech-marquee-edge-right pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-32" />
          <MarqueeRow items={rows[0]} />
          <MarqueeRow items={rows[1]} reverse />
        </div>
      </div>
    </section>
  );
}
