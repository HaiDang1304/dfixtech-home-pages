"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MessageSquareText, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export function ContactCTASection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="theme-section scroll-mt-28 px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <ScrollReveal>
          <p className="text-sm font-black uppercase tracking-[0.28em] text-blue-600">Bắt đầu dự án</p>
          <h2 className="mt-4 max-w-xl text-4xl font-black tracking-[-0.045em] sm:text-5xl">
            Bạn có ý tưởng cần triển khai?
          </h2>
          <p className="theme-muted mt-6 max-w-xl text-base leading-7 sm:text-lg">
            DFIX TECH có thể giúp bạn biến ý tưởng thành website, landing page hoặc sản phẩm số chỉn chu hơn.
          </p>

          <div className="theme-muted mt-8 space-y-3 text-sm">
            <p className="flex items-center gap-3"><Mail size={18} className="text-blue-600" /> Trao đổi yêu cầu rõ ràng</p>
            <p className="flex items-center gap-3"><Phone size={18} className="text-blue-600" /> Tư vấn phạm vi phù hợp ngân sách</p>
            <p className="flex items-center gap-3"><MessageSquareText size={18} className="text-blue-600" /> Phản hồi trực tiếp, không vòng vo</p>
          </div>

          <a href="#services" className="mt-9 inline-flex items-center gap-2 text-sm font-black text-blue-700 transition hover:gap-3">
            Xem lại các dịch vụ <ArrowRight size={17} />
          </a>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <form onSubmit={handleSubmit} className="theme-card rounded-lg border p-6 shadow-[0_24px_70px_rgba(15,23,42,0.1)] sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold">Họ và tên<input required name="name" className="theme-input mt-2 h-11 w-full rounded-md border px-3 font-normal outline-none transition" placeholder="Nguyễn Văn A" /></label>
              <label className="text-sm font-bold">Email hoặc số điện thoại<input required name="contact" className="theme-input mt-2 h-11 w-full rounded-md border px-3 font-normal outline-none transition" placeholder="email@example.com" /></label>
            </div>

            <label className="mt-5 block text-sm font-bold">Dịch vụ quan tâm<select name="service" className="theme-input mt-2 h-11 w-full rounded-md border px-3 font-normal outline-none transition"><option>Website theo yêu cầu</option><option>Landing page</option><option>Portfolio / Bio cá nhân</option><option>Phần mềm quản lý nhỏ</option><option>Tư vấn UI/UX</option></select></label>

            <label className="mt-5 block text-sm font-bold">Nội dung cần tư vấn<textarea required name="message" rows={5} className="theme-input mt-2 w-full resize-none rounded-md border p-3 font-normal outline-none transition" placeholder="Mô tả ngắn về mục tiêu và thời gian bạn mong muốn..." /></label>

            <button type="submit" className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-blue-700 px-5 text-sm font-black text-white shadow-[0_14px_30px_rgba(29,78,216,0.22)] transition hover:-translate-y-0.5 hover:bg-blue-600">
              Gửi yêu cầu tư vấn <ArrowRight size={17} />
            </button>

            {submitted && <p className="mt-4 flex items-center gap-2 text-sm font-bold text-emerald-700"><CheckCircle2 size={17} /> Đây là bản demo UI. DFIX TECH sẽ kết nối xử lý form ở bước triển khai backend.</p>}
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
