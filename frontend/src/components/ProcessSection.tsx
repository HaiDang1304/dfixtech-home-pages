import { Code2, FlaskConical, LifeBuoy, Lightbulb, PenTool, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

type ProcessStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: ProcessStep[] = [
  { title: "Tiếp nhận ý tưởng", description: "Lắng nghe mục tiêu, đối tượng và phạm vi bạn đang cần.", icon: Lightbulb },
  { title: "Phân tích nhu cầu", description: "Chọn giải pháp vừa đủ, phù hợp ngân sách và thời gian.", icon: Search },
  { title: "Thiết kế giao diện", description: "Xây bố cục, phong cách và luồng sử dụng rõ ràng.", icon: PenTool },
  { title: "Phát triển sản phẩm", description: "Hiện thực giao diện bằng code sạch và cấu trúc dễ mở rộng.", icon: Code2 },
  { title: "Kiểm thử & bàn giao", description: "Kiểm tra responsive, nội dung và các luồng tương tác chính.", icon: FlaskConical },
  { title: "Hỗ trợ sau hoàn thành", description: "Hướng dẫn sử dụng và đồng hành khi cần điều chỉnh hợp lý.", icon: LifeBuoy },
];

export function ProcessSection() {
  return (
    <section id="process" className="theme-section-soft px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="max-w-2xl">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-blue-600">Quy trình</p>
          <h2 className="mt-4 text-3xl font-black tracking-[-0.04em] sm:text-5xl">
            Quy trình triển khai rõ ràng
          </h2>
          <p className="theme-muted mt-5 text-base leading-7 sm:text-lg">
            Mỗi giai đoạn đều có mục tiêu cụ thể để bạn dễ theo dõi và chủ động trong quyết định.
          </p>
        </ScrollReveal>

        <div className="relative mt-16">
          <div className="absolute bottom-0 left-[21px] top-0 w-px bg-gradient-to-b from-blue-400/60 via-blue-300/30 to-transparent lg:bottom-auto lg:left-0 lg:right-0 lg:top-[22px] lg:h-px lg:w-auto" />
          <ol className="grid gap-10 lg:grid-cols-6 lg:gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <ScrollReveal key={step.title} delay={index * 0.06}>
                <li className="group relative grid grid-cols-[44px_1fr] gap-5 lg:block">
                  <div className="relative z-10">
                    <span className="grid size-11 place-items-center rounded-full border border-blue-300 bg-[var(--site-surface-soft)] text-blue-500 shadow-[0_0_0_6px_var(--site-surface-soft)] transition duration-300 group-hover:-translate-y-1 group-hover:bg-blue-500 group-hover:text-white">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="lg:mt-7">
                    <span className="font-mono text-xs font-black text-blue-500/70">0{index + 1}</span>
                    <h3 className="mt-2 text-base font-black lg:text-lg">{step.title}</h3>
                    <p className="theme-muted mt-2 text-sm leading-6">{step.description}</p>
                  </div>
                </li>
              </ScrollReveal>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
