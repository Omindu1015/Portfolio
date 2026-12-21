"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MotionShell({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const lead = gsap.utils.toArray<HTMLElement>("[data-hero='lead']");
        const support = gsap.utils.toArray<HTMLElement>("[data-hero='support']");
        const routes = gsap.utils.toArray<SVGPathElement>(".map-route");
        const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (lead.length) {
          hero.from(lead, {
            autoAlpha: 0,
            y: 24,
            duration: 0.6,
            clearProps: "transform,opacity,visibility",
          });
        }

        if (support.length) {
          hero.from(
            support,
            {
              autoAlpha: 0,
              y: 14,
              duration: 0.52,
              stagger: 0.08,
              clearProps: "transform,opacity,visibility",
            },
            0.08,
          );
        }

        if (routes.length) {
          hero.fromTo(
            routes,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.05, ease: "power2.out" },
            0.06,
          );
        }

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((mediaFrame) => {
          const image = mediaFrame.querySelector("img");
          if (!image) return;

          gsap.fromTo(
            image,
            { yPercent: -3, scale: 1.04 },
            {
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: mediaFrame,
                start: "clamp(top bottom)",
                end: "clamp(bottom top)",
                scrub: 0.45,
              },
            },
          );
        });
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        const staticTargets = gsap.utils.toArray<HTMLElement | SVGPathElement>(
          "[data-hero], .map-route, [data-parallax] img",
        );
        if (staticTargets.length) {
          gsap.set(staticTargets, { clearProps: "all" });
        }
      });

      return () => media.revert();
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
