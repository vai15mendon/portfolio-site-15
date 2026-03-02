export default function Hero() {
  return (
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
  );
}