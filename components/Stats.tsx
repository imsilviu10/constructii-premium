"use client";

import CountUp from "react-countup";

import FadeIn from "./animations/FadeIn";
import Container from "./ui/Container";

const stats = [
  {
    value: 150,
    suffix: "+",
    label: "Proiecte finalizate",
  },
  {
    value: 20,
    suffix: "+",
    label: "Ani experiență",
  },
  {
    value: 98,
    suffix: "%",
    label: "Clienți mulțumiți",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Suport",
  },
];

export default function Stats() {
  return (
    <section className="bg-yellow-500 py-28">

      <Container>

        <div className="grid gap-12 text-center md:grid-cols-4">

          {stats.map((stat, index) => (

            <FadeIn key={stat.label} delay={index * 0.2}>

              <div>

                <h2 className="text-6xl font-bold text-white">

                  <CountUp
                    end={stat.value}
                    duration={2}
                  />

                  {stat.suffix}

                </h2>

                <p className="mt-5 text-xl text-white">
                  {stat.label}
                </p>

              </div>

            </FadeIn>

          ))}

        </div>

      </Container>

    </section>
  );
}