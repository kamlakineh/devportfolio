"use client";

import React from "react";
import Image from "next/image";
import Head from "next/head";
import { Github, Linkedin, Mail, MapPin, Phone, Terminal } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans selection:bg-orange-500 selection:text-white">
      {/* --- NAVBAR --- */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-white tracking-wider">
          Kamlakineh<span className="text-orange-500">.</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#home" className="hover:text-orange-500 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-orange-500 transition-colors">
            About
          </a>
          <a
            href="#projects"
            className="hover:text-orange-500 transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-orange-500 transition-colors"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section
        id="home"
        className="px-8 pt-20 pb-32 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center"
      >
        <div className="space-y-6">
          <p className="text-orange-500 font-medium tracking-wide">Hello •</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            I'm Kamlakineh <br />
            <span className="text-slate-400">Web And Mobile app Developer</span>
          </h1>
          <p className="max-w-md text-slate-400 leading-relaxed">
            I’m a passionate developer with hands-on experience in React,
            Node.js, and TypeScript.
          </p>

          <div className="flex gap-4 pt-4">
            <a
              href="#contact"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md font-medium transition-all shadow-lg shadow-orange-500/20"
            >
              Got a project?
            </a>
            <button className="border border-slate-600 hover:border-orange-500 hover:text-orange-500 px-8 py-3 rounded-md font-medium transition-all">
              My resume
            </button>
          </div>

          {/* Tech Stack Icons (replacing generic icons) */}
          <div className="pt-12 flex gap-6 text-xs font-mono text-slate-500 uppercase tracking-widest border-t border-slate-800 mt-12">
            <span>TypeScript</span> • <span>Next.js</span> • <span>Prisma</span>{" "}
            • <span>Node.js</span>
          </div>
        </div>

        {/* Profile Image Area */}
        <div className="relative flex justify-center">
          {/* Decorative Circles */}
          <div className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full border-2 border-orange-500/20 animate-pulse"></div>
          <div className="absolute w-80 h-80 md:w-[28rem] md:h-[28rem] rounded-full border border-slate-700 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>

          {/* Placeholder for your photo */}
          <div className="relative z-10 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-b from-slate-700 to-slate-900 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl flex items-center justify-center">
            <img src="/image1.jpg" />
            <span className="text-slate-500"></span>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="bg-[#0f1629] py-24 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Stats Column */}
          <div className="space-y-12">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-slate-800 rounded-lg text-orange-500">
                <Terminal size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">
                  Full Stack Expertise
                </h3>
                <p className="text-slate-400 text-sm mt-1">
                  Specialized in React, Next.js, and Node.js ecosystems.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 border-t border-slate-800 pl-20 pt-8">
              <div>
                <div className="text-3xl font-bold text-white">5+</div>
                <div className="text-xs text-slate-500 uppercase mt-1">
                  Projects
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-xs text-slate-500 uppercase mt-1">
                  Commitment
                </div>
              </div>
            </div>
          </div>

          {/* Bio Column */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">About me</h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              I am a Computer Science and Engineering student at{" "}
              <strong className="text-white">ASTU</strong> with a strong
              foundation in web development.
            </p>
            <p className="text-slate-400 leading-relaxed">
              My journey involves a deep dive into the{" "}
              <strong className="text-orange-500">JavaScript ecosystem</strong>.
              I have demonstrated the ability to deliver complex solutions, such
              as full evaluation systems using Next.js & Prisma. I am currently
              looking for opportunities to grow in a collaborative engineering
              team.
            </p>
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="pt-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-white">Projects</h2>
          <div className="w-1 h-12 bg-orange-500 mx-auto mt-4"></div>
        </div>

        {/* Project 1: PPES */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl font-bold text-white mb-4">
              Plan & Progress Evaluation System
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-mono">
                Next.js
              </span>
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-mono">
                TypeScript
              </span>
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-mono">
                Prisma
              </span>
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-mono">
                MySQL
              </span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              A full-stack application built for tracking progress and
              evaluation metrics. Implemented TypeScript across the full
              development lifecycle to ensure type safety and managed complex
              relational data schemas using Prisma ORM.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/kamlakineh/PPES"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded text-sm font-medium transition-colors"
              >
                View Github
              </a>
              <button className="text-white flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                View Code Details ↗
              </button>
            </div>
          </div>

          {/* Code Snippet Visual (Like the image) */}
          <div className="order-1 md:order-2 bg-[#1e293b] rounded-lg p-6 font-mono text-xs shadow-2xl border border-slate-700 relative">
            <div className="absolute top-4 right-4 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-slate-500 mb-4 border-b border-slate-700 pb-2">
              /lib/prisma.ts
            </div>
            <div className="space-y-1">
              <p>
                <span className="text-purple-400">import</span> &#123;
                PrismaClient &#125;{" "}
                <span className="text-purple-400">from</span>{" "}
                <span className="text-green-400">'@prisma/client'</span>;
              </p>
              <p>&nbsp;</p>
              <p>
                <span className="text-purple-400">const</span> prisma ={" "}
                <span className="text-purple-400">new</span>{" "}
                <span className="text-yellow-300">PrismaClient</span>();
              </p>
              <p>&nbsp;</p>
              <p>
                <span className="text-purple-400">async function</span>{" "}
                <span className="text-blue-400">main</span>() &#123;
              </p>
              <p>
                &nbsp;&nbsp;
                <span className="text-slate-500">// Connect the client</span>
              </p>
              <p>
                &nbsp;&nbsp;<span className="text-purple-400">await</span>{" "}
                prisma.$connect();
              </p>
              <p>
                &nbsp;&nbsp;console.<span className="text-blue-400">log</span>(
                <span className="text-green-400">'DB Connected'</span>);
              </p>
              <p>&#125;</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects2" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="w-1 h-12 bg-orange-500 mx-auto mt-4"></div>
        </div>

        {/* Project 1: PPES */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
          {/* Code Snippet Visual (Like the image) */}
          <div className="order-1 md:order-2 bg-[#1e293b] rounded-lg p-6 font-mono text-xs shadow-2xl border border-slate-700 relative">
            <div className="absolute top-4 right-4 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className=" overflow-hidden ">
              <img
                src="/screenshott.png"
                className=" w-[600px] h-[300px] "
                alt="Think App Screenshot"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h3 className="text-2xl font-bold text-white mb-4">Think</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-mono">
                Next.js
              </span>
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-mono">
                TypeScript
              </span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              A static web application designed for a social media advertising
              agency, enabling clear tracking of performance metrics, campaign
              progress, and evaluation data. Built with Next.js and TypeScript
              to ensure a fast, reliable, and fully client-side experience.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/kamlakineh/think"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded text-sm font-medium transition-colors"
              >
                View Github
              </a>
              <button className="text-white flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                View Code Details ↗
              </button>
            </div>
          </div>
        </div>

        {/* Project 2: Placeholder for Udacity or Personal Project */}
        <div className="grid md:grid-cols-1 gap-12 items-center">
          <div className="w-full px-[30%] flex-col flex items-center justify-center">
            <h3 className="text-[40px] font-bold text-white mb-4">
              Certifications
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              Frontend Web Developer – Udacity
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Completed rigorous coursework in professional frontend deployment
            </p>
          </div>
          {/* Visual Side */}
          <div className=" rounded-lg h-64 flex items-center justify-center">
            <img src="certi.png" className="w-[70%] h-[400px]" />
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section
        id="contact"
        className="bg-[#0f1629] py-24 px-8 border-t border-slate-800"
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <p className="text-orange-500 font-medium mb-2">Contacts</p>
            <h2 className="text-4xl font-bold text-white mb-4">
              Have a project? <br /> Let's talk!
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <form
              className="space-y-6"
              onSubmit={async (e) => {
                e.preventDefault();

                const form = e.currentTarget;
                const data = {
                  name: form.name.value,
                  email: form.email.value,
                  message: form.message.value,
                };

                const res = await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(data),
                });

                if (res.ok) {
                  alert("Message sent successfully.");
                  form.reset();
                } else {
                  alert("Failed to send message.");
                }
              }}
            >
              <div>
                <label className="block text-xs text-slate-500 uppercase mb-2">
                  Name
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  className="w-full bg-transparent border-b border-slate-700 focus:border-orange-500 outline-none text-white py-2 transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 uppercase mb-2">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full bg-transparent border-b border-slate-700 focus:border-orange-500 outline-none text-white py-2 transition-colors"
                  placeholder="Your Email"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 uppercase mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  className="w-full bg-transparent border-b border-slate-700 focus:border-orange-500 outline-none text-white py-2 h-32 resize-none transition-colors"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button className="bg-orange-500 text-white px-10 py-3 rounded hover:bg-orange-600 transition-all font-medium">
                Submit
              </button>
            </form>

            {/* Contact Info */}
            <div className="space-y-8 mt-8 md:mt-0">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-slate-400">
                  <Mail size={20} className="text-orange-500" />
                  <span>kamlakinehadik@gmail.com</span>
                </div>
                <div className="flex items-center gap-4 text-slate-400">
                  <Phone size={20} className="text-orange-500" />
                  <span>+251 972 710 314</span>
                </div>
                <div className="flex items-center gap-4 text-slate-400">
                  <MapPin size={20} className="text-orange-500" />
                  <span>sidama,Hawassa</span>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-800">
                <p className="text-slate-500 text-sm mb-4">
                  Connect on Socials
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/kamlakineh"
                    className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 hover:text-white transition-all text-slate-400"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kamlakineh-adika-00162728a/"
                    className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 hover:text-white transition-all text-slate-400"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-8 text-center text-slate-600 text-sm bg-[#0B1120]">
        <p>Designed with Next.js & Tailwind • Kamlakineh Adika © 2026</p>
      </footer>
    </div>
  );
}
