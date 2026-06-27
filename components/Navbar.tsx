"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <h1
          className={`text-3xl font-bold transition ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          Construcții Premium
        </h1>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {["Acasă", "Servicii", "Proiecte", "Despre", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className={`font-medium transition hover:text-yellow-500 ${
                scrolled ? "text-black" : "text-white"
              }`}
            >
              {item}
            </a>
          ))}

          <button className="bg-yellow-500 hover:bg-yellow-600 transition px-6 py-3 rounded-xl text-white font-semibold">
            Solicită ofertă
          </button>
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-xl">
          <div className="flex flex-col p-6 gap-5">
            {["Acasă", "Servicii", "Proiecte", "Despre", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  onClick={() => setOpen(false)}
                  className="text-lg hover:text-yellow-500"
                >
                  {item}
                </a>
              )
            )}

            <button className="bg-yellow-500 text-white rounded-xl py-3">
              Solicită ofertă
            </button>
          </div>
        </div>
      )}
    </header>
  );
}