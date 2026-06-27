export default function Stats() {
    const stats = [
      {
        number: "150+",
        text: "Proiecte finalizate",
      },
      {
        number: "20+",
        text: "Ani experiență",
      },
      {
        number: "98%",
        text: "Clienți mulțumiți",
      },
      {
        number: "24/7",
        text: "Suport",
      },
    ];
  
    return (
      <section className="bg-yellow-500 py-24">
  
        <div className="mx-auto max-w-7xl grid gap-12 px-10 text-center md:grid-cols-4">
  
          {stats.map((stat) => (
  
            <div key={stat.text}>
  
              <h2 className="text-6xl font-bold text-white">
                {stat.number}
              </h2>
  
              <p className="mt-5 text-xl text-white">
                {stat.text}
              </p>
  
            </div>
  
          ))}
  
        </div>
  
      </section>
    );
  }