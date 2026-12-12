"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollAnimationEngine() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, isMobile, reduceMotion } = context.conditions as {
          isDesktop: boolean;
          isMobile: boolean;
          reduceMotion: boolean;
        };

        if (reduceMotion) {
          gsap.set("[data-fly], [data-fly-card], [data-jelly]", {
            clearProps: "all",
            opacity: 1,
          });
          return;
        }

        // 1. Flying-in section & element animations
        const flyElements = gsap.utils.toArray<HTMLElement>("[data-fly]");
        flyElements.forEach((el) => {
          const direction = el.dataset.fly || "up";
          const delay = Number(el.dataset.flyDelay || "0");
          const distance = isMobile ? 24 : 52;

          const fromVars: gsap.TweenVars = {
            opacity: 0,
            scale: isMobile ? 0.97 : 0.92,
            transformPerspective: 1200,
          };

          if (direction === "left") {
            fromVars.x = -distance;
            fromVars.rotationY = isMobile ? 0 : 8;
          } else if (direction === "right") {
            fromVars.x = distance;
            fromVars.rotationY = isMobile ? 0 : -8;
          } else if (direction === "zoom") {
            fromVars.scale = isMobile ? 0.95 : 0.86;
            fromVars.y = isMobile ? 16 : 28;
          } else {
            fromVars.y = distance;
            fromVars.rotationX = isMobile ? 0 : 7;
          }

          gsap.fromTo(el, fromVars, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotationX: 0,
            rotationY: 0,
            duration: isMobile ? 0.55 : 0.85,
            delay,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        // 2. Staggered card groups
        const flyGroups = gsap.utils.toArray<HTMLElement>("[data-fly-group]");
        flyGroups.forEach((group) => {
          const cards = group.querySelectorAll<HTMLElement>("[data-fly-card]");
          if (!cards.length) return;

          gsap.fromTo(
            cards,
            {
              opacity: 0,
              y: isMobile ? 20 : 42,
              scale: isMobile ? 0.97 : 0.92,
              rotationX: isMobile ? 0 : 6,
              transformPerspective: 1100,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotationX: 0,
              duration: isMobile ? 0.45 : 0.72,
              stagger: isMobile ? 0.04 : 0.075,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: group,
                start: "top 84%",
                once: true,
              },
            }
          );
        });

        // 3. Persistent scroll-linked 3D floating book (Desktop)
        if (isDesktop) {
          const zone = document.getElementById("book-flight-zone");
          const carrier = document.getElementById("floating-book-carrier");
          const book3d = document.getElementById("floating-book-3d");

          if (zone && carrier) {
            const getTravelDistance = () => {
              const zoneHeight = zone.offsetHeight;
              const carrierHeight = carrier.offsetHeight || 480;
              return Math.max(0, zoneHeight - carrierHeight - 80);
            };

            gsap.fromTo(
              carrier,
              { y: 0 },
              {
                y: () => getTravelDistance(),
                ease: "none",
                scrollTrigger: {
                  trigger: zone,
                  start: "top 88px",
                  end: "bottom 75%",
                  scrub: 0.55,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          if (zone && book3d) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: zone,
                start: "top 88px",
                end: "bottom 75%",
                scrub: 0.65,
              },
            });

            tl.to(book3d, {
              rotateY: 16,
              rotateX: -5,
              rotateZ: 2.5,
              scale: 0.95,
              ease: "sine.inOut",
              duration: 0.5,
            }).to(book3d, {
              rotateY: -14,
              rotateX: 4,
              rotateZ: -1.5,
              scale: 1.02,
              ease: "sine.inOut",
              duration: 0.5,
            });
          }

          // Secondary scroll-linked 3D tilts for Purchase & Final CTA books
          ["purchase-book-3d", "final-book-3d"].forEach((id, idx) => {
            const target = document.getElementById(id);
            if (!target) return;
            gsap.fromTo(
              target,
              {
                y: 36,
                rotateY: idx === 0 ? -24 : 20,
                rotateX: 8,
              },
              {
                y: -28,
                rotateY: idx === 0 ? -10 : -16,
                rotateX: -4,
                ease: "none",
                scrollTrigger: {
                  trigger: target,
                  start: "top 95%",
                  end: "bottom 15%",
                  scrub: 0.6,
                },
              }
            );
          });
        }

        // 4. Keep adjacent typography steady (no horizontal jelly shift on scroll)
        gsap.set("[data-jelly]", { clearProps: "x,skewX,scaleX" });
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
