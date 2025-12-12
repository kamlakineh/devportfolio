import React from "react";
import SectionTitle from "./SectionTitle";

const projects = [
  {
    title: "Battleship",
    tags: ["HTML", "CSS", "Javascript", "Node.js"],
    desc: "Rendered components of Javascript to implement basic data structures with a playable Battleship game.",
    repo: "https://github.com/kamlakineh/PPES",
  },
  {
    title: "Movie Titles API",
    tags: ["HTML", "CSS", "Javascript", "API"],
    desc: "Uses a public movie API to build a collection and sorting interface.",
    repo: "https://github.com/kamlakineh/PPES",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16">
      <SectionTitle title="Projects" />
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ title, tags, desc, repo }: any) {
  return (
    <div className="bg-panel p-6 rounded shadow">
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="flex gap-2 mt-3 flex-wrap">
        {tags.map((t: string) => (
          <span
            key={t}
            className="text-xs text-gray-300 bg-[rgba(255,255,255,0.02)] px-3 py-1 rounded"
          >
            {t}
          </span>
        ))}
      </div>
      <p className="text-gray-300 mt-4">{desc}</p>

      <div className="mt-5 flex gap-3">
        <a href={repo} target="_blank" className="bg-primary px-4 py-2 rounded">
          View Github
        </a>
        <a href="#" className="border border-gray-600 px-4 py-2 rounded">
          View project ↗
        </a>
      </div>
    </div>
  );
}
