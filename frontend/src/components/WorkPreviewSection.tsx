import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const projects = [
  { title: "Website dịch vụ", type: "Website doanh nghiệp", description: "Giới thiệu năng lực và dẫn khách hàng đến hành động tư vấn.", tags: ["Next.js", "UI/UX"], accent: "cyan" },
  { title: "Landing page bán hàng", type: "Tăng chuyển đổi", description: "Bố cục tập trung thông điệp, lợi ích và nút mua hàng rõ ràng.", tags: ["React", "Tailwind"], accent: "blue" },
  { title: "Portfolio cá nhân", type: "Thương hiệu cá nhân", description: "Không gian trình bày dự án, kỹ năng và câu chuyện nghề nghiệp.", tags: ["Next.js", "Motion"], accent: "violet" },
  { title: "Dashboard quản lý", type: "Công cụ nội bộ", description: "Theo dõi dữ liệu và tác vụ quan trọng trong một giao diện gọn.", tags: ["NestJS", "PostgreSQL"], accent: "emerald" },
  { title: "Trang đặt lịch", type: "Tư vấn & dịch vụ", description: "Luồng chọn lịch và gửi nhu cầu nhanh, dễ sử dụng trên mobile.", tags: ["Firebase", "React"], accent: "sky" },
  { title: "Website cửa hàng nhỏ", type: "Kinh doanh online", description: "Trưng bày sản phẩm, thông tin liên hệ và kênh mua hàng phù hợp.", tags: ["WordPress", "Figma"], accent: "amber" },
];

const accentClasses: Record<string, string> = {
  cyan: "from-cyan-400/25 via-cyan-300/5 to-transparent",
  blue: "from-blue-500/25 via-blue-400/5 to-transparent",
  violet: "from-violet-500/25 via-violet-400/5 to-transparent",
  emerald: "from-emerald-400/25 via-emerald-300/5 to-transparent",
  sky: "from-sky-400/25 via-sky-300/5 to-transparent",
  amber: "from-amber-400/25 via-amber-300/5 to-transparent",
};

export function WorkPreviewSection() {
  return (
    <section id="work" className="theme-section-soft scroll-mt-28 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="flex flex-col gap-5 border-b border-[var(--site-border)] pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-300">Dự án tiêu biểu</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-[-0.04em] sm:text-5xl">
              Một số giải pháp có thể triển khai
            </h2>
          </div>
          <p className="theme-muted max-w-md text-sm leading-6">
            Các concept minh hoạ cách DFIX TECH biến mục tiêu kinh doanh thành trải nghiệm số rõ ràng.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.title}
              delay={index * 0.055}
              className={index === 0 ? "md:col-span-2 lg:col-span-7 lg:row-span-2" : index <= 2 ? "lg:col-span-5" : "lg:col-span-4"}
            >
              <article className="theme-card group h-full overflow-hidden rounded-lg border transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-[0_24px_60px_rgba(14,165,233,0.1)]">
                <div className={`relative overflow-hidden bg-gradient-to-br ${accentClasses[project.accent]} ${index === 0 ? "h-64 lg:h-[22rem]" : "h-44"}`}>
                  <div className={`absolute inset-x-5 top-5 rounded-md border border-white/10 bg-[#0b1018]/90 p-3 shadow-2xl transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02] ${index === 0 ? "h-[calc(100%-2.5rem)]" : "h-28"}`}>
                    <div className="flex gap-1.5"><span className="size-1.5 rounded-full bg-white/30" /><span className="size-1.5 rounded-full bg-white/20" /><span className="size-1.5 rounded-full bg-white/15" /></div>
                    <div className="mt-5 h-2 w-1/2 rounded bg-white/20" />
                    <div className="mt-2 h-2 w-4/5 rounded bg-white/10" />
                    <div className="mt-4 flex gap-2"><span className="h-7 w-20 rounded bg-cyan-300/25" /><span className="h-7 w-14 rounded border border-white/10" /></div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300/80">{project.type}</p><h3 className="mt-2 text-xl font-black">{project.title}</h3></div>
                    <ArrowUpRight className="theme-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-400" size={20} />
                  </div>
                  <p className="theme-muted mt-3 text-sm leading-6">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="theme-muted rounded-md border border-[var(--site-border)] px-2.5 py-1 text-xs">{tag}</span>)}</div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
