export default function Services() {
    const services = [
      {
        icon: "🏡",
        title: "Case la cheie",
        text: "Construim locuințe moderne, eficiente energetic și pregătite pentru predare completă.",
      },
      {
        icon: "🏗️",
        title: "Renovări complete",
        text: "Transformăm case, apartamente și spații comerciale cu finisaje premium.",
      },
      {
        icon: "📐",
        title: "Proiectare",
        text: "Oferim consultanță și proiectare pentru fiecare etapă a construcției.",
      },
    ];
  
    return (
      <section className="bg-white py-24">
        <h2 className="mb-16 text-center text-5xl font-bold">
          Serviciile Noastre
        </h2>
  
        <div className="mx-auto grid max-w-7xl gap-10 px-10 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl bg-gray-100 p-10 shadow-xl transition hover:-translate-y-3 hover:shadow-2xl"
            >
              <div className="mb-6 text-6xl">{service.icon}</div>
  
              <h3 className="mb-4 text-3xl font-bold">{service.title}</h3>
  
              <p className="text-gray-600">{service.text}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }