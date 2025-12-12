import SectionTitle from "./SectionTitle";

export default function Education() {
  return (
    <section id="education" className="py-16">
      <SectionTitle title="Education" />

      <div className="bg-white dark:bg-gray-800 p-6 shadow rounded">
        <h3 className="text-xl font-semibold">
          B.Sc. Computer Science and Engineering
        </h3>
        <p className="text-gray-700 dark:text-gray-300">ASTU — Adama</p>
        <p className="text-gray-500">Expected Graduation: 2026</p>
      </div>
    </section>
  );
}
