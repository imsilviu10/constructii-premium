export default function Projects() {
    const projects = [
      "/images/project1.jpg",
      "/images/project2.jpg",
      "/images/project3.jpg",
    ];
  
    return (
      <section className="bg-gray-100 py-24">
  
        <h2 className="text-center text-5xl font-bold mb-16">
          Proiectele Noastre
        </h2>
  
        <div className="mx-auto max-w-7xl grid gap-8 px-10 md:grid-cols-3">
  
          {projects.map((project, index) => (
  
            <div
              key={index}
              className="overflow-hidden rounded-2xl shadow-xl group cursor-pointer"
            >
  
              <img
                src={project}
                alt=""
                className="h-80 w-full object-cover duration-500 group-hover:scale-110"
              />
  
            </div>
  
          ))}
  
        </div>
  
      </section>
    );
  }