export default function Testimonials() {
    const reviews = [
      {
        name: "Andrei Popescu",
        company: "București",
        text: "Am construit casa împreună cu această echipă și totul a fost impecabil. Recomand cu încredere!",
      },
      {
        name: "Maria Ionescu",
        company: "Ploiești",
        text: "Foarte serioși, au respectat toate termenele și calitatea lucrării a fost excelentă.",
      },
      {
        name: "Cristian Dumitru",
        company: "Brașov",
        text: "Profesioniști adevărați. Comunicarea a fost foarte bună pe tot parcursul proiectului.",
      },
    ];
  
    return (
      <section className="bg-gray-100 py-24">
  
        <div className="mx-auto max-w-7xl px-10">
  
          <h2 className="mb-16 text-center text-5xl font-bold">
            Ce spun clienții noștri
          </h2>
  
          <div className="grid gap-10 md:grid-cols-3">
  
            {reviews.map((review) => (
  
              <div
                key={review.name}
                className="rounded-3xl bg-white p-10 shadow-xl hover:-translate-y-2 transition"
              >
  
                <div className="mb-6 text-yellow-500 text-3xl">
                  ⭐⭐⭐⭐⭐
                </div>
  
                <p className="mb-8 text-gray-600 leading-8">
                  "{review.text}"
                </p>
  
                <h3 className="text-2xl font-bold">
                  {review.name}
                </h3>
  
                <p className="text-gray-500">
                  {review.company}
                </p>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
    );
  }