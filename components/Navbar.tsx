"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Acasă", href: "#home" },
  { label: "Servicii", href: "#services" },
  { label: "Proiecte", href: "#projects" },
  { label: "Despre", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = scrolled
    ? "text-zinc-900 hover:text-yellow-500"
    : "text-white hover:text-yellow-400";

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/85 py-4 shadow-lg backdrop-blur-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a
          href="#home"
          className={`text-2xl font-extrabold tracking-tight transition ${
            scrolled ? "text-zinc-950" : "text-white"
          }`}
        >
          Construcții<span className="text-yellow-500"> Premium</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-semibold transition ${linkClass}`}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="rounded-xl bg-yellow-500 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-yellow-600"
          >
            Solicită ofertă
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden ${scrolled ? "text-zinc-950" : "text-white"}`}
        >
          {open ? <X size={34} /> : <Menu size={34} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="md:hidden bg-white shadow-2xl"
          >
            <div className="flex flex-col gap-5 px-6 py-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-lg font-semibold text-zinc-900 hover:text-yellow-500"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-yellow-500 px-6 py-4 text-center font-bold text-white"
              >
                Solicită ofertă
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}