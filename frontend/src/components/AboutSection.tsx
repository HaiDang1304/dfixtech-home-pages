"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowRight, BarChart3, Code2, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const visual = visualRef.current;

    if (!section || !content || !visual) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        content,
        {
          opacity: 0,
          y: 56,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 68%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        visual.querySelectorAll("[data-about-card]"),
        {
          opacity: 0,
          y: 34,
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: "top 62%",
            toggleActions: "play none none reverse",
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
      className="relative -mt-[14vh] scroll-mt-28 overflow-hidden bg-white px-6 pb-24 pt-24 text-[#07111f] sm:pb-32 sm:pt-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(56,189,248,0.12),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.045)_1px,transparent_1px)] bg-[size:48px_48px] opacity-70" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white via-white/95 to-transparent" />

      <div className="relative mx-auto grid min-h-[620px] max-w-6xl items-center gap-14 lg:grid-cols-[0.92fr_1.08fr]">
        <div ref={contentRef}>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 shadow-sm">
            <Sparkles size={14} strokeWidth={2.2} />
            Giai phap cong nghe so
          </div>

          <h2 className="mt-6 max-w-xl text-4xl font-black leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            DFIX Tech bien y tuong so thanh san pham that
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#435169] sm:text-lg">
            Thiet ke website, landing page, portfolio va giai phap giao dien theo yeu cau cho ca nhan,
            thuong hieu va du an can mot trai nghiem ro rang, dep va de phat trien.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-[0_16px_34px_rgba(29,78,216,0.25)] transition hover:-translate-y-0.5 hover:bg-blue-600"
            >
              Nhan tu van mien phi
              <ArrowRight size={17} strokeWidth={2.4} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-md border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#1f2a3d] shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700"
            >
              Xem dich vu
            </a>
          </div>
        </div>

        <div ref={visualRef} className="relative mx-auto h-[430px] w-full max-w-[560px] lg:h-[500px]">
          <div className="absolute inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.12),transparent_42%)]" />

          <div
            data-about-card
            className="about-float-card absolute right-3 top-5 w-[42%] min-w-[180px] rounded-lg border border-slate-200 bg-white/90 p-4 shadow-[0_26px_80px_rgba(15,23,42,0.12)] backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-black text-blue-700">Du an moi</p>
              <span className="text-sm font-black tracking-widest text-slate-400">...</span>
            </div>
            <div className="mt-4 h-24 rounded-md bg-gradient-to-br from-blue-50 to-slate-100" />
            <div className="mt-4 h-3 w-[78%] rounded-full bg-slate-100" />
            <div className="mt-2 h-3 w-[54%] rounded-full bg-slate-100" />
          </div>

          <div
            data-about-card
            className="about-float-card about-float-card-delay absolute left-4 top-[38%] w-[52%] min-w-[230px] rounded-lg border border-slate-200 bg-white/95 p-4 shadow-[0_26px_80px_rgba(15,23,42,0.14)] backdrop-blur"
          >
            <div className="flex items-center gap-3">
              <span className="size-2.5 rounded-full bg-red-500" />
              <span className="size-2.5 rounded-full bg-blue-500" />
              <span className="size-2.5 rounded-full bg-blue-700" />
              <div className="ml-2 flex items-center gap-2 text-xs font-bold text-slate-500">
                <Code2 size={13} />
                Code Snippet
              </div>
            </div>
            <pre className="mt-4 overflow-hidden text-[10px] leading-5 text-slate-600">
{`const createProject = async () => {
  const idea = await getIdea();
  return dfix.build(idea);
};`}
            </pre>
          </div>

          <div
            data-about-card
            className="about-float-card about-float-card-slow absolute bottom-14 right-[14%] w-[38%] min-w-[180px] rounded-lg border border-slate-200 bg-white/95 p-4 shadow-[0_26px_80px_rgba(15,23,42,0.16)] backdrop-blur"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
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

          <div className="absolute bottom-4 left-10 hidden rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm sm:block">
            UI ro rang, code de mo rong
          </div>
        </div>
      </div>
    </section>
  );
}
