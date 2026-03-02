export default function App() {
  return (
    <div className="min-h-screen bg-pink-50 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-pink-600">Vaishnavi ✨</h1>
        <div className="space-x-6 text-sm font-medium">
          <a href="#about" className="hover:text-pink-500">About</a>
          <a href="#skills" className="hover:text-pink-500">Skills</a>
          <a href="#projects" className="hover:text-pink-500">Projects</a>
          <a href="#contact" className="hover:text-pink-500">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-6">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
          Hi, I'm <span className="text-pink-500">Vaishnavi</span> 💕
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Frontend Developer & Content Creator who loves building aesthetic,
          modern and beautiful web experiences.
        </p>
        <a
          href="#projects"
          className="bg-pink-500 text-white px-8 py-3 rounded-full shadow-lg hover:bg-pink-600 transition"
        >
          View My Work
        </a>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About Me 🌸</h3>
          <p className="text-gray-600 leading-relaxed">
            I enjoy mixing creativity with clean code. I build responsive
            websites using React, TypeScript and Tailwind CSS. I also love
            creating engaging content and collaborating with brands.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-10">My Skills ✨</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "React",
              "TypeScript",
              "Tailwind CSS",
              "JavaScript",
              "UI Design",
              "Content Creation",
              "Video Editing",
              "Brand Collaboration",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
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

      {/* Contact */}
      <section id="contact" className="py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Contact Me 💌</h3>
        <p className="text-gray-600 mb-6">
          Open for collaborations and creative projects.
        </p>
        <p className="text-pink-600 font-medium">vaishnavi@email.com</p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-gray-500 border-t">
        © {new Date().getFullYear()} Vaishnavi. All rights reserved.
      </footer>
    </div>
  );
}