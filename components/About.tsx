"use client";

import Image from "next/image";

import FadeIn from "./animations/FadeIn";
import Container from "./ui/Container";

export default function About() {
  return (
    <section id="about" className="bg-white py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <FadeIn>
            <div className="relative h-[520px] w-full overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/about.jpg"
                alt="Despre noi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority={false}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mb-4 font-semibold uppercase tracking-[4px] text-yellow-500">
              Despre noi
            </p>

            <h2 className="mb-8 text-5xl font-bold leading-tight text-gray-900">
              Construim locuințe
              <br />
              care rezistă în timp.
            </h2>

            <p className="mb-8 text-lg leading-9 text-gray-600">
              De peste 20 de ani transformăm proiectele clienților în case
              moderne, elegante și eficiente energetic. Fiecare lucrare este
              realizată cu atenție la detalii și materiale de cea mai bună
              calitate.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <p>Materiale premium certificate</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <p>Echipă cu peste 20 de ani experiență</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <p>Garanție pentru fiecare proiect</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <p>Respectarea termenelor stabilite</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}