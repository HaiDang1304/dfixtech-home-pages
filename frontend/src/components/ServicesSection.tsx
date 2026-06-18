import { BadgeCheck, ContactRound, FileCode2, Layers3, MonitorSmartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    title: "Website theo yêu cầu",
    description: "Thiết kế và phát triển website phù hợp mục tiêu, ngành nghề và nhận diện riêng.",
    icon: MonitorSmartphone,
  },
  {
    title: "Landing Page",
    description: "Trang bán hàng, giới thiệu sản phẩm hoặc chiến dịch với bố cục tập trung chuyển đổi.",
    icon: Layers3,
  },
  {
    title: "Portfolio cá nhân",
    description: "Không gian trình bày năng lực, dự án và phong cách cá nhân một cách chuyên nghiệp.",
    icon: ContactRound,
  },
  {
    title: "Bio Link chuyên nghiệp",
    description: "Một trang link-in-bio gọn, đẹp, nhanh và nhất quán với hình ảnh thương hiệu.",
    icon: BadgeCheck,
  },
  {
    title: "Hỗ trợ đồ án",
    description: "Đồng hành xây dựng giao diện, demo sản phẩm và hoàn thiện trải nghiệm trình bày.",
    icon: FileCode2,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-28 bg-[#050608] px-6 py-24 pt-32 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">Services</p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
              Thiết kế số có định hướng, không chỉ là giao diện đẹp.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/55">
            Mỗi sản phẩm được xây theo mục tiêu sử dụng thực tế: rõ thông điệp, mượt trải nghiệm,
            dễ mở rộng khi thương hiệu phát triển.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group rounded-lg border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/[0.07]"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="grid size-12 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200 transition duration-300 group-hover:scale-105 group-hover:bg-cyan-300/20">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <span className="font-mono text-sm text-white/25">0{index + 1}</span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/55">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
