"use client";

import Navbar from "./Navbar";
import FadeIn from "./animations/FadeIn";
import Button from "./ui/Button";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Navbar */}
    

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6">

        <div className="max-w-4xl text-center text-white">

          <FadeIn>

            <p className="mb-5 text-yellow-400 uppercase tracking-[6px] font-semibold">
              Construcții Premium
            </p>

          </FadeIn>

          <FadeIn delay={0.2}>

            <h1 className="mb-8 text-6xl md:text-8xl font-extrabold leading-tight">
              Construim viitorul
              <br />
              casei tale.
            </h1>

          </FadeIn>

          <FadeIn delay={0.4}>

            <p className="mx-auto mb-12 max-w-2xl text-xl text-gray-200 leading-9">
              Construim locuințe moderne, elegante și durabile,
              folosind materiale premium și o echipă cu experiență.
            </p>

          </FadeIn>

          <FadeIn delay={0.6}>

            <div className="flex flex-col justify-center gap-5 sm:flex-row">

              <Button>
                Solicită ofertă
              </Button>

              <button className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black">
                Vezi proiectele
              </button>

            </div>

          </FadeIn>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce">

        <ChevronDown size={38} />

      </div>

    </section>
  );
}