"use client";

import FadeIn from "./animations/FadeIn";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div className="max-w-4xl text-center text-white">
          <FadeIn>
            <p className="mb-5 font-semibold uppercase tracking-[6px] text-yellow-400">
              Construcții Premium
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="mb-8 text-6xl font-extrabold leading-tight md:text-8xl">
              Construim viitorul
              <br />
              casei tale.
            </h1>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="mx-auto mb-12 max-w-2xl text-xl leading-9 text-gray-200">
              Construim locuințe moderne, elegante și durabile, folosind
              materiale premium și o echipă cu experiență.
            </p>
          </FadeIn>

          <FadeIn delay={0.6}>
            <div className="flex flex-col justify-center gap-5 sm:flex-row">
              <a
                href="#contact"
                className="rounded-xl bg-yellow-500 px-8 py-4 font-semibold text-white transition hover:bg-yellow-600"
              >
                Solicită ofertă
              </a>

              <a
                href="#projects"
                className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
              >
                Vezi proiectele
              </a>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white">
        <ChevronDown size={38} />
      </div>
    </section>
  );
}