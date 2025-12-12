"use client";

import { Home, User, Code, Book, Award, Phone } from "lucide-react";

export default function Sidebar() {
  const links = [
    { name: "Home", icon: <Home size={18} />, href: "#" },
    { name: "About", icon: <User size={18} />, href: "#about" },
    { name: "Skills", icon: <Code size={18} />, href: "#skills" },
    { name: "Projects", icon: <Book size={18} />, href: "#projects" },
    { name: "Education", icon: <Book size={18} />, href: "#education" },
    { name: "Certifications", icon: <Award size={18} />, href: "#certs" },
    { name: "Contact", icon: <Phone size={18} />, href: "#contact" },
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-white dark:bg-gray-800 shadow-xl p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">
        KAMLKINEH
        <br />
        ADIKA
      </h1>

      <nav className="flex flex-col gap-2">
        {links.map((l) => (
          <a
            key={l.name}
            href={l.href}
            className="sidebar-link flex items-center gap-2"
          >
            {l.icon}
            {l.name}
          </a>
        ))}
      </nav>
    </aside>
  );
}
