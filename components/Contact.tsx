import React from "react";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 grid grid-cols-1 md:grid-cols-2 gap-8"
    >
      <div>
        <SectionTitle title="Have a project? Let's talk!" />
        <p className="text-gray-300 max-w-lg">
          I’m available for hire and open to interesting projects. Reach out and
          I’ll respond ASAP.
        </p>
      </div>
      <form className="bg-panel p-6 rounded shadow space-y-4">
        <input
          className="w-full bg-transparent border-b border-gray-700 py-2 outline-none"
          placeholder="Name"
        />
        <input
          className="w-full bg-transparent border-b border-gray-700 py-2 outline-none"
          placeholder="Email"
        />
        <textarea
          className="w-full bg-transparent border-b border-gray-700 py-2 outline-none"
          placeholder="Message"
          rows={5}
        />
        <button type="submit" className="bg-primary px-6 py-2 rounded">
          Submit
        </button>
      </form>
      z
    </section>
  );
}
