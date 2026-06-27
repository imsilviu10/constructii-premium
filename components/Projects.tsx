"use client";

import Image from "next/image";

import FadeIn from "./animations/FadeIn";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

const projects = [
  {
    image: "/images/project1.jpg",
    title: "Vilă Modernă",
    location: "București",
  },
  {
    image: "/images/project2.jpg",
    title: "Casă Premium",
    location: "Brașov",
  },
  {
    image: "/images/project3.jpg",
    title: "Locuință Elegantă",
    location: "Cluj-Napoca",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-gray-100 py-28">

      <Container>

        <FadeIn>
          <SectionTitle
            title="Proiectele Noastre"
            subtitle="O parte dintre proiectele realizate cu pasiune și atenție la fiecare detaliu."
          />
        </FadeIn>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          {projects.map((project, index) => (

            <FadeIn key={project.title} delay={index * 0.2}>

              <div className="group relative overflow-hidden rounded-3xl shadow-xl">

                <Image
                  src={project.image}
                  alt={project.title}
                  width={700}
                  height={500}
                  className="h-96 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 transition" />

                <div className="absolute bottom-0 left-0 p-8 text-white">

                  <h3 className="text-3xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-gray-200">
                    {project.location}
                  </p>

                </div>

              </div>

            </FadeIn>

          ))}

        </div>

      </Container>

    </section>
  );
}