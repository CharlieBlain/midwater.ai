"use client";

import { useEffect } from "react";

/**
 * Small client-side behaviours for the static page:
 * sticky-nav styling, mobile menu, scroll reveals and single-open FAQ.
 * No network requests are made from here.
 */
export default function Interactive() {
  useEffect(() => {
    const nav = document.getElementById("nav");
    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    const menuHandler = () => {
      const open = navLinks?.classList.toggle("open") ?? false;
      menuBtn?.setAttribute("aria-expanded", String(open));
    };
    const navClickHandler = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "A") {
        navLinks?.classList.remove("open");
        menuBtn?.setAttribute("aria-expanded", "false");
      }
    };
    menuBtn?.addEventListener("click", menuHandler);
    navLinks?.addEventListener("click", navClickHandler);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const faqs = document.querySelectorAll<HTMLDetailsElement>(".faq");
    const faqHandlers: Array<() => void> = [];
    faqs.forEach((d) => {
      const h = () => {
        if (d.open) {
          faqs.forEach((o) => {
            if (o !== d) o.open = false;
          });
        }
      };
      d.addEventListener("toggle", h);
      faqHandlers.push(() => d.removeEventListener("toggle", h));
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      menuBtn?.removeEventListener("click", menuHandler);
      navLinks?.removeEventListener("click", navClickHandler);
      io.disconnect();
      faqHandlers.forEach((u) => u());
    };
  }, []);

  return null;
}
