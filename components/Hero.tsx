import Navbar from "./Navbar";

export default function Hero() {
  return (
    <main
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <Navbar />

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">
        <h2 className="text-7xl font-bold mb-8">
          Construim Case Premium
        </h2>

        <p className="text-2xl max-w-3xl mb-10">
          Construim locuințe moderne, durabile și elegante. Fiecare proiect este
          realizat cu atenție la detalii și materiale premium.
        </p>

        <button className="bg-yellow-500 hover:bg-yellow-600 px-10 py-5 rounded-xl text-xl font-semibold transition">
          Vezi proiectele
        </button>
      </div>
    </main>
  );
}