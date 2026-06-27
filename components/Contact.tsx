export default function Contact() {
    return (
      <section className="bg-white py-24">
  
        <div className="mx-auto max-w-5xl px-10">
  
          <h2 className="mb-6 text-center text-5xl font-bold">
            Solicitați o ofertă
          </h2>
  
          <p className="mb-16 text-center text-gray-600 text-xl">
            Completați formularul și vă vom contacta în cel mai scurt timp.
          </p>
  
          <form className="space-y-6">
  
            <input
              type="text"
              placeholder="Nume"
              className="w-full rounded-xl border p-5 text-lg"
            />
  
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-xl border p-5 text-lg"
            />
  
            <input
              type="tel"
              placeholder="Telefon"
              className="w-full rounded-xl border p-5 text-lg"
            />
  
            <textarea
              placeholder="Mesaj"
              rows={6}
              className="w-full rounded-xl border p-5 text-lg"
            />
  
            <button
              className="rounded-xl bg-yellow-500 px-10 py-5 text-xl font-semibold text-white hover:bg-yellow-600 transition"
            >
              Trimite solicitarea
            </button>
  
          </form>
  
        </div>
  
      </section>
    );
  }