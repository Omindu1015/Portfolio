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
        const revealOnce = (
          target: Element,
          options: { y?: number; x?: number; duration?: number; start?: string } = {},
        ) => {
          gsap.from(target, {
            autoAlpha: 0,
            x: options.x ?? 0,
            y: options.y ?? 18,
            duration: options.duration ?? 0.58,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: target,
              start: options.start ?? "clamp(top 86%)",
              once: true,
            },
          });
        };

        const lead = gsap.utils.toArray<HTMLElement>("[data-hero='lead']");
        const support = gsap.utils.toArray<HTMLElement>("[data-hero='support']");
        const routes = gsap.utils.toArray<SVGPathElement>(".map-route");
        const mapNodes = gsap.utils.toArray<SVGElement>(
          ".map-nodes circle, .map-crosshairs path",
        );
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

        if (mapNodes.length) {
          hero.from(
            mapNodes,
            {
              autoAlpha: 0,
              scale: 0.35,
              transformOrigin: "center",
              duration: 0.42,
              stagger: { each: 0.055, from: "random" },
              clearProps: "transform,opacity,visibility",
            },
            0.22,
          );
        }

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          revealOnce(element);
        });

        const projectTabs = scope.current?.querySelector("[data-project-tabs]");
        if (projectTabs) revealOnce(projectTabs, { y: 22, duration: 0.62 });

        gsap.utils.toArray<HTMLElement>("[data-timeline-item]").forEach((item) => {
          revealOnce(item, { x: 16, y: 0, duration: 0.5, start: "clamp(top 88%)" });
        });

        gsap.utils.toArray<HTMLElement>("[data-case-overview]").forEach((item) => {
          revealOnce(item, { y: 14, duration: 0.5 });
        });

        gsap.utils.toArray<HTMLElement>("[data-case-detail]").forEach((item) => {
          revealOnce(item, { x: 14, y: 0, duration: 0.52, start: "clamp(top 88%)" });
        });

        const profile = scope.current?.querySelector(".profile");
        const profileMedia = scope.current?.querySelector("[data-profile-media]");
        const profileCopy = scope.current?.querySelector("[data-profile-copy]");
        if (profile && profileMedia && profileCopy) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: profile,
                start: "clamp(top 78%)",
                once: true,
              },
            })
            .from(profileMedia, {
              autoAlpha: 0,
              y: 24,
              duration: 0.62,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            })
            .from(
              profileCopy,
              {
                autoAlpha: 0,
                y: 18,
                duration: 0.58,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              0.12,
            );
        }

        const contact = scope.current?.querySelector(".contact");
        const contactLead = scope.current?.querySelector("[data-contact-lead]");
        const contactActions = scope.current?.querySelector("[data-contact-actions]");
        const contactRoute = scope.current?.querySelector("[data-contact-route]");
        if (contact && contactLead && contactActions) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: contact,
                start: "clamp(top 76%)",
                once: true,
              },
            })
            .from(contactLead, {
              autoAlpha: 0,
              y: 22,
              duration: 0.62,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            })
            .from(
              contactActions,
              {
                autoAlpha: 0,
                y: 14,
                duration: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              0.12,
            );
        }

        if (contactRoute) {
          gsap.fromTo(
            contactRoute,
            { rotation: -7 },
            {
              rotation: 7,
              ease: "none",
              scrollTrigger: {
                trigger: contactRoute,
                start: "clamp(top bottom)",
                end: "clamp(bottom top)",
                scrub: 0.6,
              },
            },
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

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh, { once: true });
        return () => window.removeEventListener("load", refresh);
      });

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils.toArray<HTMLElement>("[data-project-plate]").forEach((plate) => {
            const meta = plate.querySelector("[data-project-meta]");
            const copy = plate.querySelector("[data-project-copy]");
            const figure = plate.querySelector("[data-project-figure]");
            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: plate,
                start: "clamp(top 74%)",
                once: true,
              },
            });

            if (meta) {
              timeline.from(meta, {
                autoAlpha: 0,
                duration: 0.3,
                clearProps: "opacity,visibility",
              });
            }
            if (copy) {
              timeline.from(
                copy,
                {
                  autoAlpha: 0,
                  y: 22,
                  duration: 0.58,
                  ease: "power3.out",
                  clearProps: "transform,opacity,visibility",
                },
                0.08,
              );
            }
            if (figure) {
              timeline.from(
                figure,
                {
                  autoAlpha: 0,
                  y: 30,
                  duration: 0.64,
                  ease: "power3.out",
                  clearProps: "transform,opacity,visibility",
                },
                0.14,
              );
            }
          });

          const line = scope.current?.querySelector("[data-timeline-line]");
          if (line) {
            gsap.from(line, {
              scaleY: 0,
              transformOrigin: "top",
              ease: "none",
              scrollTrigger: {
                trigger: ".timeline",
                start: "clamp(top 82%)",
                end: "clamp(bottom 68%)",
                scrub: 0.45,
              },
            });
          }
        },
      );

      media.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils
            .toArray<HTMLElement>(
              "[data-project-meta], [data-project-copy], [data-project-figure]",
            )
            .forEach((element) => {
              gsap.from(element, {
                autoAlpha: 0,
                y: 20,
                duration: 0.56,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
                scrollTrigger: {
                  trigger: element,
                  start: "clamp(top 88%)",
                  once: true,
                },
              });
            });

          const line = scope.current?.querySelector("[data-timeline-line]");
          if (line) {
            gsap.from(line, {
              scaleX: 0,
              transformOrigin: "left",
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".timeline",
                start: "clamp(top 85%)",
                once: true,
              },
            });
          }
        },
      );

      media.add("(prefers-reduced-motion: reduce)", () => {
        const staticTargets = gsap.utils.toArray<HTMLElement | SVGPathElement>(
          "[data-hero], .map-route, .map-nodes circle, .map-crosshairs path, [data-parallax] img, [data-reveal], [data-project-tabs], [data-project-meta], [data-project-copy], [data-project-figure], [data-timeline-line], [data-timeline-item], [data-profile-media], [data-profile-copy], [data-contact-lead], [data-contact-actions], [data-contact-route], [data-case-overview], [data-case-detail]",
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
