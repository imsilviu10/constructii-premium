import Container from "./ui/Container";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 pt-20 pb-10 text-white">
      <Container>
        <div className="grid gap-14 lg:grid-cols-4">
          <div>
            <h2 className="mb-6 text-3xl font-bold">
              Construcții Premium
            </h2>

            <p className="leading-8 text-gray-400">
              Construim locuințe moderne folosind materiale premium,
              tehnologii actuale și o echipă cu experiență.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-bold">Navigare</h3>

            <div className="space-y-3 text-gray-400">
              <p>Acasă</p>
              <p>Servicii</p>
              <p>Proiecte</p>
              <p>Despre</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-bold">Contact</h3>

            <div className="space-y-4 text-gray-400">
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>0722 123 456</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>contact@constructii-premium.ro</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>București, România</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-bold">Urmărește-ne</h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="rounded-xl bg-white/10 p-4 transition hover:bg-yellow-500"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="#"
                className="rounded-xl bg-white/10 p-4 transition hover:bg-yellow-500"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="#"
                className="rounded-xl bg-white/10 p-4 transition hover:bg-yellow-500"
              >
                <FaLinkedinIn size={20} />
              </a>

              <a
                href="https://wa.me/40722123456"
                target="_blank"
                className="rounded-xl bg-green-500 p-4 transition hover:bg-green-600"
              >
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-gray-500">
          © 2026 Construcții Premium. Toate drepturile rezervate.
        </div>
      </Container>
    </footer>
  );
}