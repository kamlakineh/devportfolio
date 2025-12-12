import SectionTitle from "./SectionTitle";

export default function Certifications() {
  return (
    <section id="certs" className="py-16">
      <SectionTitle title="Certifications" />

      <div className="bg-white dark:bg-gray-800 p-6 shadow rounded">
        <h3 className="text-xl font-semibold">
          Full Stack Web Developer – Udacity
        </h3>
        <p className="mt-2 text-gray-700 dark:text-gray-300">
          Completed rigorous coursework in server-side development, database
          management, and professional frontend deployment.
        </p>
      </div>
    </section>
  );
}
