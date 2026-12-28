"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { PillLink } from "@/components/ui/Editorial";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const primaryNav = site.nav.filter((item) => item.href !== "/contact");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled || open
            ? "border-b border-line bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1800px] items-center justify-between px-5 py-5 md:px-10"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 font-serif-display text-2xl tracking-[0.18em] text-bone"
            aria-label="NOCTIS Studio — home"
          >
            <span className="h-2 w-2 rounded-full bg-ember" aria-hidden />
            NOCTIS
          </Link>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
            {primaryNav.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-active={isActive(item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="link-line flex items-baseline gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-bone/75 transition-colors hover:text-bone"
                >
                  <span className="text-[9px] tracking-normal text-ash">
                    0{index + 1}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <PillLink
              href="/contact"
              variant="dark"
              className="hidden md:inline-flex"
            >
              Start a Project
            </PillLink>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/25 text-bone transition-colors hover:border-bronze lg:hidden"
            >
              <Menu size={17} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[110] flex flex-col bg-ink/98 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between px-5 py-5 md:px-10">
              <span className="flex items-center gap-2.5 font-serif-display text-2xl tracking-[0.18em] text-bone">
                <span className="h-2 w-2 rounded-full bg-ember" aria-hidden />
                NOCTIS
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/25 text-bone transition-colors hover:border-bronze"
              >
                <X size={17} />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-8">
              <ul className="space-y-2">
                {site.nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.45 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="font-serif-display flex items-baseline gap-4 py-3 text-5xl font-light text-bone transition-colors hover:text-bronze"
                    >
                      <span className="text-[10px] tracking-[0.2em] text-ember">
                        0{i + 1}
                      </span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-10 border-t border-line pt-7"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-ash">
                  New business
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="font-serif-display mt-2 block text-2xl italic text-bone"
                >
                  {site.email}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
