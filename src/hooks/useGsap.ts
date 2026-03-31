import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animate all [data-gsap] elements inside a container on scroll.
 * Supports: fade-up, fade-left, fade-right, fade-down, zoom-in, flip-up
 * Add data-gsap="fade-up" data-delay="0.2" to any element.
 */
export function useGsapSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = ref.current;
      if (!el) return;

      const items = el.querySelectorAll("[data-gsap]");
      items.forEach((item) => {
        const anim = (item as HTMLElement).dataset.gsap || "fade-up";
        const delay = parseFloat((item as HTMLElement).dataset.delay || "0");

        const from: gsap.TweenVars = { opacity: 0, duration: 0.8, delay };
        const to: gsap.TweenVars = { opacity: 1, duration: 0.8, delay };

        switch (anim) {
          case "fade-up":
            from.y = 60;
            to.y = 0;
            break;
          case "fade-down":
            from.y = -60;
            to.y = 0;
            break;
          case "fade-left":
            from.x = -80;
            to.x = 0;
            break;
          case "fade-right":
            from.x = 80;
            to.x = 0;
            break;
          case "zoom-in":
            from.scale = 0.8;
            to.scale = 1;
            break;
          case "flip-up":
            from.rotateX = 30;
            from.y = 40;
            to.rotateX = 0;
            to.y = 0;
            break;
        }

        gsap.set(item, from);
        gsap.to(item, {
          ...to,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * Stagger children animation — useful for card grids.
 * Wrap in a parent with ref, children auto-animate staggered.
 */
export function useGsapStagger(stagger = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = ref.current;
      if (!el) return;

      const children = el.querySelectorAll("[data-stagger]");
      if (!children.length) return;

      gsap.set(children, { opacity: 0, y: 50 });
      gsap.to(children, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [stagger]);

  return ref;
}

/**
 * Parallax background effect on a section.
 */
export function useGsapParallax(speed = 0.3) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = ref.current;
      if (!el) return;

      gsap.to(el, {
        backgroundPositionY: `${speed * 100}%`,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [speed]);

  return ref;
}

/**
 * Counter animation using GSAP.
 */
export function useGsapCounter(targets: Record<string, number>, duration = 2) {
  const ref = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<Record<string, { val: number }>>(
    Object.fromEntries(Object.keys(targets).map((k) => [k, { val: 0 }])),
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = ref.current;
      if (!el) return;

      Object.entries(targets).forEach(([key, target]) => {
        const obj = valuesRef.current[key];
        const display = el.querySelector(`[data-counter="${key}"]`);
        if (!display) return;

        gsap.to(obj, {
          val: target,
          duration,
          ease: "power1.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            (display as HTMLElement).textContent = Math.round(
              obj.val,
            ).toString();
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, [targets, duration]);

  return ref;
}
