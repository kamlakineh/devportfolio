import SectionTitle from "./SectionTitle";

export default function Skills() {
  const skills = [
    "JavaScript (ES6+)",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "Prisma ORM",
    "PostgreSQL",
    "MySQL",
    "Tailwind CSS",
    "HTML5/CSS3",
    "Git",
    "GitHub",
    "REST APIs",
  ];

  return (
    <section id="skills" className="py-16">
      <SectionTitle title="Skills" />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {skills.map((s) => (
          <div
            key={s}
            className="p-3 bg-white dark:bg-gray-800 shadow rounded text-center"
          >
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}
