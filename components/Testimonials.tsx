"use client";

import Image from "next/image";

import FadeIn from "./animations/FadeIn";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

const testimonials = [
  {
    name: "Andrei Popescu",
    city: "București",
    image: "/images/about.jpg",
    text:
      "Am colaborat excelent cu această echipă. Totul a fost organizat, iar casa a fost finalizată înainte de termen.",
  },
  {
    name: "Maria Ionescu",
    city: "Brașov",
    image: "/images/about.jpg",
    text:
      "Profesioniști adevărați! Comunicarea a fost foarte bună și rezultatul final ne-a depășit așteptările.",
  },
  {
    name: "Cristian Dumitru",
    city: "Cluj-Napoca",
    image: "/images/about.jpg",
    text:
      "Calitate excelentă, atenție la detalii și respect pentru client. Recomand cu încredere.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-28">

      <Container>

        <FadeIn>
          <SectionTitle
            title="Ce spun clienții noștri"
            subtitle="Încrederea clienților este cea mai bună recomandare."
          />
        </FadeIn>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials.map((item, index) => (

            <FadeIn key={item.name} delay={index * 0.2}>

              <div className="rounded-3xl bg-white p-10 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

                <div className="mb-6 flex items-center gap-4">

                  <Image
                    src={item.image}
                    alt={item.name}
                    width={70}
                    height={70}
                    className="rounded-full object-cover"
                  />

                  <div>

                    <h3 className="text-xl font-bold">
                      {item.name}
                    </h3>

                    <p className="text-gray-500">
                      {item.city}
                    </p>

                  </div>

                </div>

                <p className="leading-8 text-gray-600">
                  "{item.text}"
                </p>

              </div>

            </FadeIn>

          ))}

        </div>

      </Container>

    </section>
  );
}