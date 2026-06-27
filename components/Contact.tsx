"use client";

import FadeIn from "./animations/FadeIn";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-white py-28" id="contact">
      <Container>
        <FadeIn>
          <SectionTitle
            title="Solicitați o ofertă"
            subtitle="Completați formularul și vă contactăm pentru o discuție despre proiectul dumneavoastră."
          />
        </FadeIn>

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <FadeIn delay={0.2}>
            <div className="rounded-3xl bg-gray-100 p-10 shadow-xl">
              <h3 className="mb-8 text-3xl font-bold text-gray-900">
                Hai să construim ceva solid.
              </h3>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Phone className="text-yellow-500" size={28} />
                  <span className="text-lg text-gray-700">0722 123 456</span>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="text-yellow-500" size={28} />
                  <span className="text-lg text-gray-700">
                    contact@constructii-premium.ro
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <MapPin className="text-yellow-500" size={28} />
                  <span className="text-lg text-gray-700">
                    București, România
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <form className="rounded-3xl bg-white p-10 shadow-2xl border border-gray-100">
              <div className="grid gap-5">
                <input
                  type="text"
                  placeholder="Nume"
                  className="rounded-xl border border-gray-200 p-5 text-lg outline-none transition focus:border-yellow-500"
                />

                <input
                  type="tel"
                  placeholder="Telefon"
                  className="rounded-xl border border-gray-200 p-5 text-lg outline-none transition focus:border-yellow-500"
                />

                <input
                  type="email"
                  placeholder="Email"
                  className="rounded-xl border border-gray-200 p-5 text-lg outline-none transition focus:border-yellow-500"
                />

                <textarea
                  placeholder="Spuneți-ne câteva detalii despre proiect"
                  rows={6}
                  className="rounded-xl border border-gray-200 p-5 text-lg outline-none transition focus:border-yellow-500"
                />

                <button
                  type="button"
                  className="rounded-xl bg-yellow-500 px-8 py-5 text-lg font-bold text-white transition hover:bg-yellow-600 hover:scale-[1.02]"
                >
                  Trimite solicitarea
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}