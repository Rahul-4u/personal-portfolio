import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteNavigation } from "@/components/portfolio/SiteNavigation";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { Skills } from "@/components/portfolio/Skills";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { Experience } from "@/components/portfolio/Experience";
import { WhyMe } from "@/components/portfolio/WhyMe";
import { Pricing } from "@/components/portfolio/Pricing";
import { Blog } from "@/components/portfolio/Blog";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { HackerLoader } from "@/components/portfolio/HackerLoader";
import { GsapScrollProgress } from "@/components/portfolio/GsapScrollProgress";
import { GsapCursor } from "@/components/portfolio/GsapCursor";
import { ThreeBackground } from "@/components/portfolio/ThreeBackground";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const title = "Rahul Baishnab — Senior Full-Stack Web Developer";
const description =
  "Rahul Baishnab builds modern websites, custom WordPress plugins and themes, and web applications with React, Next.js, Python, Django, PHP, Squarespace and Wix.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "google-site-verification", content: "PmnmM5rBOTHyTDKVhCdhPegl3ELSHriJ6kx6eV6t9AQ" },
      { name: "keywords", content: "Rahul Baishnab, Full Stack Web Developer Bangladesh, Python Django Developer, WordPress Developer Bangladesh, WordPress Plugin Developer, Next.js React Developer, Freelance Web Developer, SEO Expert Bangladesh, SEO Specialist Sylhet, Website SEO Optimization" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (orb1Ref.current) {
        gsap.to(orb1Ref.current, {
          y: 280,
          x: -60,
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        });
      }
      if (orb2Ref.current) {
        gsap.to(orb2Ref.current, {
          y: -240,
          x: 90,
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });
      }
      if (orb3Ref.current) {
        gsap.to(orb3Ref.current, {
          y: 320,
          x: 80,
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 2,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <GsapScrollProgress />
      <GsapCursor />
      {/* Three.js 3D interactive galaxy background */}
      <ThreeBackground />
      <HackerLoader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      {/* Ambient Liquid Glass Background Glow Orbs with GSAP Scroll Scrub */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          ref={orb1Ref}
          className="absolute -top-[10%] left-[10%] size-[620px] rounded-full bg-primary/10 blur-[140px] will-change-transform animate-pulse"
          style={{ animationDuration: '9s' }}
        />
        <div
          ref={orb2Ref}
          className="absolute top-[30%] -right-[10%] size-[700px] rounded-full bg-[oklch(0.6_0.2_240)]/8 blur-[160px] will-change-transform animate-pulse"
          style={{ animationDuration: '12s' }}
        />
        <div
          ref={orb3Ref}
          className="absolute top-[58%] left-[5%] size-[600px] rounded-full bg-[oklch(0.65_0.22_310)]/7 blur-[150px] will-change-transform animate-pulse"
          style={{ animationDuration: '10s' }}
        />
        <div
          className="absolute top-[80%] right-[15%] size-[640px] rounded-full bg-primary/8 blur-[150px] animate-pulse"
          style={{ animationDuration: '11s' }}
        />
      </div>

      <SiteNavigation />
      <div className="relative z-10 overflow-x-clip xl:pl-[290px]">
        <main id="main">
          <Hero />
          <About />
          <Services />
          <Skills />
          <Portfolio />
          <Experience />
          <WhyMe />
          <Pricing />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
      <BackToTop />
    </>
  );
}
