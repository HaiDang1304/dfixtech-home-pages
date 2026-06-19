import { BadgeDollarSign, Blocks, MonitorCheck, ShieldCheck, Users, WandSparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

type Reason = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const reasons: Reason[] = [
  { title: "Đúng hình ảnh thương hiệu", description: "Giao diện hiện đại nhưng vẫn bám sát cá tính và mục tiêu của bạn.", icon: WandSparkles },
  { title: "Code rõ ràng", description: "Cấu trúc dễ bảo trì và mở rộng khi sản phẩm thực sự cần phát triển.", icon: Blocks },
  { title: "Responsive thực tế", description: "Trải nghiệm được cân chỉnh cho desktop, tablet và điện thoại.", icon: MonitorCheck },
  { title: "Phù hợp ngân sách", description: "Tư vấn phạm vi vừa đủ, ưu tiên phần tạo giá trị trước.", icon: BadgeDollarSign },
  { title: "Linh hoạt đối tượng", description: "Đồng hành cùng cá nhân, sinh viên, freelancer và doanh nghiệp nhỏ.", icon: Users },
  { title: "Không phức tạp hoá", description: "Không xây hệ thống nặng nề khi nhu cầu hiện tại chưa cần đến.", icon: ShieldCheck },
];

export function WhyChooseUsSection() {
  return (
    <section className="theme-section px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <ScrollReveal className="lg:sticky lg:top-28">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-blue-500">Vì sao chọn chúng tôi</p>
          <h2 className="mt-4 max-w-xl text-3xl font-black tracking-[-0.04em] sm:text-5xl">
            Giải pháp vừa đủ để tạo khác biệt
          </h2>
          <p className="theme-muted mt-5 max-w-lg text-base leading-7">
            DFIX TECH ưu tiên hiệu quả sử dụng, khả năng phát triển và trải nghiệm hợp lý cho từng khách hàng.
          </p>
          <div className="mt-9 flex gap-8 border-t border-[var(--site-border)] pt-6">
            <div><strong className="text-2xl font-black text-blue-500">100%</strong><p className="theme-muted mt-1 text-xs">Responsive</p></div>
            <div><strong className="text-2xl font-black text-blue-500">6 bước</strong><p className="theme-muted mt-1 text-xs">Quy trình rõ ràng</p></div>
          </div>
        </ScrollReveal>

        <div className="divide-y divide-[var(--site-border)] border-y border-[var(--site-border)]">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <ScrollReveal key={reason.title} delay={index * 0.055}>
                <article className="group grid gap-4 py-6 transition md:grid-cols-[48px_0.75fr_1.25fr] md:items-center md:gap-6 md:py-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-[var(--site-border)] text-blue-500 transition group-hover:border-blue-400 group-hover:bg-blue-500/10">
                    <Icon size={19} strokeWidth={1.9} />
                  </span>
                  <h3 className="font-black transition group-hover:text-blue-500">{reason.title}</h3>
                  <p className="theme-muted text-sm leading-6">{reason.description}</p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
