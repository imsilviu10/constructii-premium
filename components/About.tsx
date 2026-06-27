export default function About() {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-lg font-semibold text-yellow-500">
              Despre noi
            </p>
  
            <h2 className="mb-6 text-5xl font-bold leading-tight text-gray-900">
              Construim cu seriozitate, precizie și atenție la fiecare detaliu.
            </h2>
  
            <p className="mb-6 text-lg leading-8 text-gray-600">
              Suntem o echipă specializată în construcții rezidențiale,
              renovări complete și proiecte premium. Lucrăm organizat,
              respectăm termenele și folosim materiale de calitate.
            </p>
  
            <p className="mb-10 text-lg leading-8 text-gray-600">
              De la fundație până la finisaje, fiecare etapă este atent
              supravegheată pentru ca rezultatul final să fie sigur, durabil
              și elegant.
            </p>
  
            <button className="rounded-xl bg-yellow-500 px-8 py-4 text-lg font-semibold text-white transition hover:bg-yellow-600">
              Află mai multe
            </button>
          </div>
  
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
              src="/images/project1.jpg"
              alt="Echipă construcții"
              className="h-[520px] w-full object-cover"
            />
          </div>
        </div>
      </section>
    );
  }