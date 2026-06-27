"use client";

import FadeIn from "./animations/FadeIn";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

import {
  Home,
  Hammer,
  PenTool,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Case la cheie",
    description:
      "Construim locuințe moderne și durabile, folosind materiale premium și finisaje impecabile.",
  },
  {
    icon: Hammer,
    title: "Renovări complete",
    description:
      "Transformăm locuințele existente în spații moderne, elegante și eficiente.",
  },
  {
    icon: PenTool,
    title: "Proiectare",
    description:
      "Realizăm proiecte personalizate împreună cu arhitecți și ingineri specializați.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-white">

      <Container>

        <FadeIn>

          <SectionTitle
            title="Serviciile Noastre"
            subtitle="Tot ce ai nevoie pentru construirea casei perfecte."
          />

        </FadeIn>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <FadeIn key={service.title} delay={index * 0.2}>

                <div className="group rounded-3xl border border-gray-200 bg-white p-10 shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">

                  <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-yellow-500 text-white transition group-hover:scale-110">

                    <Icon size={38} />

                  </div>

                  <h3 className="mb-4 text-2xl font-bold">
                    {service.title}
                  </h3>

                  <p className="leading-8 text-gray-600">
                    {service.description}
                  </p>

                </div>

              </FadeIn>
            );
          })}

        </div>

      </Container>

    </section>
  );
}