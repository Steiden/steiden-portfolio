"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contactLinks } from "@/shared/config/contacts";
import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";

type ContactSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  name: string;
  buttonLabel: string;
  telegramLabel: string;
  vkLabel: string;
  emailLabel: string;
};

export function ContactSection({
  eyebrow,
  title,
  description,
  name,
  buttonLabel,
  telegramLabel,
  vkLabel,
  emailLabel,
}: ContactSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // The contact menu dismisses on outside click and Escape, just like the header menu.
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-[120px]"
    >
      <div className="contact-panel relative isolate mx-auto flex min-h-[440px] w-full max-w-[1200px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-[#10121d] px-6 py-20 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="contact-glow absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_20%,rgba(113,103,248,0.42),transparent_42%),radial-gradient(ellipse_at_82%_78%,rgba(83,216,245,0.22),transparent_40%),linear-gradient(135deg,#10121d_10%,#17152a_55%,#10121d)]"
        />
        <div
          aria-hidden="true"
          className="contact-wave contact-wave-top absolute -top-32 left-[-10%] -z-10 h-72 w-[120%] rotate-[-8deg] rounded-[50%] border border-white/10 opacity-60"
        />
        <div
          aria-hidden="true"
          className="contact-wave contact-wave-bottom border-cyan/20 absolute -bottom-48 left-[-12%] -z-10 h-80 w-[124%] rotate-[7deg] rounded-[50%] border opacity-70"
        />
        <p className="text-cyan font-mono text-xs tracking-[0.2em]">{eyebrow}</p>
        <h2
          id="contact-title"
          className="mt-6 max-w-[760px] text-3xl leading-tight font-semibold tracking-[-0.05em] text-white sm:text-5xl"
        >
          {title}
        </h2>
        <p className="mt-5 max-w-[560px] text-base leading-7 text-white/65 sm:text-lg">
          {description}
        </p>
        <p className="mt-9 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {name}
          <span className="text-cyan">.</span>
        </p>
        <div ref={dropdownRef} className="relative mt-8">
          <button
            type="button"
            ref={triggerRef}
            aria-expanded={isOpen}
            aria-controls={isOpen ? "contact-menu" : undefined}
            onClick={() => setIsOpen((open) => !open)}
            className="button-sheen inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 text-sm font-semibold text-[#171927] transition-[background-color,box-shadow] duration-300 hover:bg-[#f2f0ff] hover:shadow-[0_10px_30px_rgba(255,255,255,0.16)] focus-visible:outline-offset-4"
          >
            {buttonLabel}
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className={`transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
            />
          </button>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                id="contact-menu"
                role="group"
                aria-label={buttonLabel}
                initial={{ opacity: 0, y: 7, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.97 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                style={{ transformOrigin: "bottom center", x: "-50%" }}
                className="border-border bg-surface absolute bottom-full left-1/2 z-10 mb-3 flex min-w-52 origin-bottom flex-col gap-1 rounded-2xl border p-2 text-left shadow-2xl"
              >
                <a
                  href={contactLinks.telegram}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="text-muted hover:bg-background-secondary hover:text-accent flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors"
                >
                  <Send size={16} aria-hidden="true" />
                  {telegramLabel}
                </a>
                <a
                  href={contactLinks.vk}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="text-muted hover:bg-background-secondary hover:text-accent flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  {vkLabel}
                </a>
                <a
                  href={`mailto:${contactLinks.email}`}
                  onClick={() => setIsOpen(false)}
                  className="text-muted hover:bg-background-secondary hover:text-accent flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors"
                >
                  <Mail size={16} aria-hidden="true" />
                  {emailLabel}
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
