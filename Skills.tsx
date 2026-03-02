export default function Skills() {
  const skills = [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "JavaScript",
    "UI Design",
    "Content Creation",
    "Video Editing",
    "Brand Collaboration",
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-10">My Skills ✨</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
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
  );
}