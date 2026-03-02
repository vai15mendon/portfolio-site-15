export default function projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-10">Projects 💎</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((project) => (
            <div
              key={project}
              className="bg-pink-100 p-6 rounded-2xl shadow hover:scale-105 transition"
            >
              <h4 className="text-xl font-semibold mb-2">Project {project}</h4>
              <p className="text-gray-600 text-sm">
                A modern and responsive web application built with React &
                Tailwind CSS.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}