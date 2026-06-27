"use client";

import FadeIn from "./animations/FadeIn";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

import {
  ShieldCheck,
  Clock3,
  Award,
  Hammer,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Calitate Garantată",
    description:
      "Folosim materiale premium și respectăm cele mai înalte standarde de construcție.",
  },
  {
    icon: Clock3,
    title: "Respectăm Termenele",
    description:
      "Finalizăm proiectele conform calendarului stabilit împreună cu clientul.",
  },
  {
    icon: Award,
    title: "Experiență",
    description:
      "Peste 20 de ani de experiență în construcții rezidențiale și comerciale.",
  },
  {
    icon: Hammer,
    title: "Execuție Premium",
    description:
      "Fiecare detaliu este executat cu atenție pentru un rezultat impecabil.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white py-28">

      <Container>

        <FadeIn>
          <SectionTitle
            title="De ce să ne alegi?"
            subtitle="Construim fiecare proiect ca și cum ar fi propria noastră casă."
          />
        </FadeIn>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn key={item.title} delay={index * 0.15}>

                <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">

                  <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-yellow-500 text-white">

                    <Icon size={40} />

                  </div>

                  <h3 className="mb-4 text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="leading-8 text-gray-600">
                    {item.description}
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