import React from "react";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
    >
      <div className="md:col-span-5">
        <div className="border-l-2 border-primary pl-4">
          <h3 className="text-2xl font-bold">About me</h3>
        </div>

        <div className="mt-6 text-gray-300">
          I started my software journey at ASTU. I love creating from scratch
          and building robust web applications. I specialize in modern
          JavaScript stacks and backend services.
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <Stat number="120+" label="Completed Projects" />
          <Stat number="95%" label="Client satisfaction" />
          <Stat number="3+" label="Years of experience" />
        </div>
      </div>

      <div className="md:col-span-7">
        <SectionTitle title="What I do" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Service
            title="Website Development"
            desc="Modern responsive websites using React and Next.js."
          />
          <Service
            title="App Development"
            desc="Node.js backends, RESTful APIs and database design."
          />
          <Service
            title="Website Hosting"
            desc="Deploy and operate apps on Vercel and cloud providers."
          />
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="bg-[rgba(255,255,255,0.02)] p-4 rounded">
      <div className="text-2xl font-bold text-white">{number}</div>
      <div className="text-sm text-gray-400">{label}</div>
    </div>
  );
}

function Service({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-panel p-5 rounded shadow">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-gray-400 text-sm mt-2">{desc}</p>
    </div>
  );
}
