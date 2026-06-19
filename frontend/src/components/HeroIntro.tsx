"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GravityStarsBackground } from "@/components/animate-ui/components/backgrounds/gravity-stars";
import { RotatingEyebrowText } from "@/components/RotatingEyebrowText";
import { ScrambleText } from "@/components/ScrambleText";
import { ThemeToggle } from "@/components/ThemeToggle";

gsap.registerPlugin(ScrollTrigger);

const HERO_TITLE = "DFIX TECH";

export function HeroIntro() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const washRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    const header = headerRef.current;
    const wash = washRef.current;
    const text = textRef.current;
    const eyebrow = eyebrowRef.current;
    const tagline = taglineRef.current;

    if (!section || !panel || !header || !wash || !text || !eyebrow || !tagline) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.set(text, {
        scale: 0.9,
        opacity: 1,
        transformOrigin: "50% 50%",
      });

      gsap.set([eyebrow, tagline], {
        opacity: 1,
        y: 0,
      });

      gsap.set(header, {
        opacity: 0,
        y: -18,
      });

      gsap.set(wash, {
        opacity: 0,
        yPercent: 18,
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=120%",
            pin: panel,
            pinSpacing: true,
            scrub: 0.95,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .to(
          [eyebrow, tagline],
          {
            y: -28,
            opacity: 0,
            duration: 0.16,
            ease: "power2.out",
          },
          0,
        )
        .to(
          text,
          {
            scale: 3.45,
            duration: 0.66,
            ease: "power3.inOut",
          },
          0.04,
        )
        .to(
          text,
          {
            opacity: 0,
            duration: 0.18,
            ease: "power2.inOut",
          },
          0.56,
        )
        .to(
          wash,
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.44,
            ease: "power2.out",
          },
          0.58,
        )
        .to(
          header,
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
            ease: "power2.out",
          },
          0.82,
        );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#050608]">
      <header
        ref={headerRef}
        className="theme-header fixed left-1/2 top-5 z-[100] flex w-[min(1120px,calc(100vw-32px))] -translate-x-1/2 -translate-y-5 items-center justify-between rounded-lg border px-4 py-3 opacity-0 shadow-[0_18px_70px_rgba(5,6,8,0.14)] backdrop-blur-xl sm:px-5"
      >
        <a className="text-sm font-black uppercase tracking-[0.22em]" href="#">
          DFIX TECH
        </a>
        <nav className="theme-muted hidden items-center gap-6 text-xs font-bold uppercase tracking-[0.16em] md:flex">
          <a className="transition hover:text-[#2563eb]" href="#about">
            About
          </a>
          <a className="transition hover:text-[#2563eb]" href="#services">
            Services
          </a>
            <a className="transition hover:text-[#2563eb]" href="#work">
              Work
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            className="rounded-md bg-blue-700 px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_22px_rgba(29,78,216,0.2)] transition hover:-translate-y-0.5 hover:bg-blue-600"
            href="#contact"
          >
            Liên Hệ
          </a>
        </div>
      </header>

      <div ref={panelRef} className="relative flex h-screen items-center justify-center overflow-hidden px-4">
        <GravityStarsBackground
          className="absolute inset-0 z-0 bg-[#050608] text-cyan-100/80"
          starsCount={250}
          starsSize={2.4}
          starsOpacity={0.68}
          glowIntensity={10}
          movementSpeed={0.18}
          mouseInfluence={130}
          gravityStrength={60}
        />

        <div
          ref={washRef}
          className="hero-transition-wash pointer-events-none absolute inset-0 z-20 translate-y-[18%] opacity-0"
        />

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
          <div className="absolute bottom-8 left-8 hidden h-24 w-px bg-gradient-to-b from-cyan-300/0 via-cyan-300/50 to-cyan-300/0 md:block" />
          <div className="absolute right-8 top-8 hidden h-24 w-px bg-gradient-to-b from-violet-300/0 via-violet-300/50 to-violet-300/0 md:block" />
        </div>

        <div className="relative z-10 flex w-full flex-col items-center gap-6 text-center sm:gap-7">
          <div
            ref={eyebrowRef}
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.3em] text-cyan-100/85 sm:gap-3 sm:text-base sm:tracking-[0.38em]"
          >
            <span className="h-px w-6 bg-cyan-300/70 sm:w-10" />
            <RotatingEyebrowText />
            <span className="h-px w-6 bg-violet-300/70 sm:w-10" />
          </div>

          <ScrambleText
            ref={textRef}
            text={HERO_TITLE}
            duration={1900}
            speed={48}
            className="dfix-hero-title hero-mask-text max-w-[96vw] select-none text-center text-[clamp(3.1rem,11.4vw,10.75rem)] font-black uppercase leading-[0.84] [perspective:900px]"
          />

          <p ref={taglineRef} className="hero-moving-tagline max-w-[92vw] select-none text-[clamp(0.82rem,1.9vw,1.22rem)] font-black uppercase leading-tight tracking-[0.2em] sm:tracking-[0.24em]">
            Your Vision, Our Solution
          </p>
        </div>
      </div>
    </section>
  );
}
