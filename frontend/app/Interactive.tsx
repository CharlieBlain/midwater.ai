"use client";

import { useEffect, useRef, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function Interactive() {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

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
    const menuHandler = () => navLinks?.classList.toggle("open");
    const navClickHandler = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "A") navLinks?.classList.remove("open");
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

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const openHandlers: Array<{ el: Element; fn: (e: Event) => void }> = [];
    document.querySelectorAll("[data-open-modal]").forEach((b) => {
      const fn = (e: Event) => {
        e.preventDefault();
        setSuccess(false);
        setError(null);
        setOpen(true);
      };
      b.addEventListener("click", fn);
      openHandlers.push({ el: b, fn });
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      menuBtn?.removeEventListener("click", menuHandler);
      navLinks?.removeEventListener("click", navClickHandler);
      io.disconnect();
      faqHandlers.forEach((u) => u());
      document.removeEventListener("keydown", onKey);
      openHandlers.forEach(({ el, fn }) => el.removeEventListener("click", fn));
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      setTimeout(() => document.getElementById("f-name")?.focus(), 60);
    }
  }, [open]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      role: String(fd.get("role") || "").trim(),
      vessel: String(fd.get("vessel") || "").trim(),
      port: String(fd.get("port") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      msg: String(fd.get("msg") || "").trim(),
    };
    if (!payload.name || !payload.email || !payload.role) {
      setError("Name, email, and role are required.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/demo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || `Server error (${res.status})`);
      }
      setSuccess(true);
      formRef.current?.reset();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Network error";
      setError(`${msg} — your request didn't reach us. Try again or email hello@midwater.ai.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={`modal-wrap${open ? " open" : ""}`}
      id="modalWrap"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className={`modal${success ? " success-state" : ""}`} id="modal">
        <button
          className="close"
          aria-label="Close"
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
        <form ref={formRef} id="demoForm" noValidate onSubmit={onSubmit}>
          <h3 id="modalTitle">Book a demo</h3>
          <p className="sub">30 minutes with the founder. We&apos;ll come back within a working day.</p>

          <div className="field-row">
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input id="f-name" name="name" type="text" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="f-role">Role</label>
              <select id="f-role" name="role" required defaultValue="">
                <option value="">Select…</option>
                <option>Skipper</option>
                <option>Vessel owner</option>
                <option>Fleet manager</option>
                <option>Producer organisation</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="f-vessel">Vessel / Company</label>
              <input id="f-vessel" name="vessel" type="text" />
            </div>
            <div className="field">
              <label htmlFor="f-port">Home port</label>
              <input id="f-port" name="port" type="text" placeholder="Killybegs" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="f-msg">What would you like to see?</label>
            <textarea id="f-msg" name="msg" placeholder="e.g. catch prediction on autumn mackerel marks" />
          </div>
          {error && <p className="modal-error">{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Sending…" : "Request demo"}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
        </form>
        <div className="modal-success" aria-live="polite">
          <div className="ok">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12l4 4 10-10" />
            </svg>
          </div>
          <h3>Thanks &mdash; we&apos;ll be in touch.</h3>
          <p className="sub">A working day, usually less. If it&apos;s urgent, ring +353&nbsp;74&nbsp;000&nbsp;0000.</p>
        </div>
      </div>
    </div>
  );
}
