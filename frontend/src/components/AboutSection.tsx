"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowRight, BarChart3, Code2, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backgroundRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;
    const content = contentRef.current;
    const visual = visualRef.current;

    if (!section || !background || !content || !visual) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        background,
        {
          opacity: 0,
          yPercent: 12,
        },
        {
          opacity: 1,
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            end: "top 2%",
            scrub: 1.15,
          },
        },
      );

      gsap.fromTo(
        content,
        {
          opacity: 0,
          y: 110,
        },
        {
          opacity: 1,
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 38%",
            end: "top 8%",
            scrub: 0.8,
          },
        },
      );

      gsap.fromTo(
        visual,
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 32%",
            end: "top 4%",
            scrub: 0.85,
          },
        },
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="theme-section relative z-30 -mt-[105vh] scroll-mt-28 px-6 pb-8 pt-24 sm:pb-10 sm:pt-28"
    >
      <div ref={backgroundRef} className="pointer-events-none absolute inset-x-0 -top-[62vh] bottom-0">
        <div className="about-theme-background absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_42%,rgba(56,189,248,0.13),transparent_30%)]" />
        <div className="theme-grid absolute inset-x-0 bottom-0 top-[46%] bg-[size:48px_48px] opacity-70 [mask-image:linear-gradient(to_bottom,transparent,black_24%)]" />
      </div>

      <div className="relative">
        <div className="mx-auto grid min-h-[500px] max-w-6xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div ref={contentRef}>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 shadow-sm">
            <Sparkles size={14} strokeWidth={2.2} />
            Giải Pháp Công Nghệ Số
          </div>

          <h2 className="mt-6 max-w-xl text-4xl font-black leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            DFIX TECH
          </h2>

          <p className="theme-muted mt-6 max-w-xl text-base leading-7 sm:text-xl">
            Tầm nhìn của bạn, giải pháp của chúng tôi 
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-[0_16px_34px_rgba(29,78,216,0.25)] transition hover:-translate-y-0.5 hover:bg-blue-600"
            >
              Nhận tư vấn miễn phí
              <ArrowRight size={17} strokeWidth={2.4} />
            </a>
            <a
              href="#services"
              className="theme-card inline-flex items-center rounded-md border px-5 py-3 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-500"
            >
              Xem dịch vụ
            </a>
          </div>
          </div>

          <div ref={visualRef} className="relative mx-auto h-[390px] w-full max-w-[560px] lg:h-[430px]">
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[clamp(4rem,10vw,8rem)] font-black tracking-[0.08em] text-blue-950/[0.035]">
              DFIX TECH
            </div>
            <div className="absolute inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.16),transparent_44%)] blur-2xl" />

          <div
            data-about-card
            className="theme-card about-float-card absolute right-3 top-5 w-[42%] min-w-[180px] rounded-lg border p-4 shadow-[0_26px_80px_rgba(15,23,42,0.12)] backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-black text-blue-700">Bắt đầu dự án ngay</p>
              <span className="theme-muted text-sm font-black tracking-widest">...</span>
            </div>
            <div className="theme-subtle mt-4 h-24 rounded-md" />
            <div className="theme-subtle mt-4 h-3 w-[78%] rounded-full" />
            <div className="theme-subtle mt-2 h-3 w-[54%] rounded-full" />
          </div>

          <div
            data-about-card
            className="theme-card about-float-card about-float-card-delay absolute left-4 top-[38%] w-[52%] min-w-[230px] rounded-lg border p-4 shadow-[0_26px_80px_rgba(15,23,42,0.14)] backdrop-blur"
          >
            <div className="flex items-center gap-3">
              <span className="size-2.5 rounded-full bg-red-500" />
              <span className="size-2.5 rounded-full bg-blue-500" />
              <span className="size-2.5 rounded-full bg-blue-700" />
              <div className="theme-muted ml-2 flex items-center gap-2 text-xs font-bold">
                <Code2 size={13} />
                Code Snippet
              </div>
            </div>
            <pre className="theme-muted mt-4 overflow-hidden text-[10px] leading-5">
{`const createProject = async () => {
  const idea = await getIdea();
  return dfix.build(idea);
};`}
            </pre>
          </div>

          <div
            data-about-card
            className="theme-card about-float-card about-float-card-slow absolute bottom-14 right-[14%] w-[38%] min-w-[180px] rounded-lg border p-4 shadow-[0_26px_80px_rgba(15,23,42,0.16)] backdrop-blur"
          >
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="grid size-5 place-items-center rounded bg-cyan-50 text-cyan-700">
                <BarChart3 size={13} />
              </span>
              Analytics
            </div>
            <div className="mt-5 flex h-20 items-end gap-3">
              {[32, 48, 66, 88].map((height, index) => (
                <div
                  key={height}
                  className="flex-1 rounded-t bg-blue-600"
                  style={{
                    height: `${height}%`,
                    opacity: 0.32 + index * 0.18,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="theme-card absolute bottom-4 left-10 hidden rounded-full border px-4 py-2 text-xs font-bold text-blue-500 shadow-sm sm:block">
            UI ro rang, code de mo rong
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
