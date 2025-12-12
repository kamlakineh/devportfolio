"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-10">
      <div className="md:col-span-7">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-primary font-semibold"
        >
          Hello.
        </motion.p>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.05 }}
          className="text-4xl md:text-5xl font-extrabold leading-tight mt-2"
        >
          I'm <span className="text-white">Kamlakineh</span>
          <br />{" "}
          <span className="text-3xl md:text-4xl font-extrabold">
            Software Developer
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-gray-300 mt-6 max-w-xl"
        >
          Full Stack web developer focusing on modern JavaScript, TypeScript,
          Next.js and backend systems. I build scalable, maintainable and
          performant web applications.
        </motion.p>

        <div className="mt-8 flex gap-4">
          <a
            href="#contact"
            className="bg-primary px-6 py-3 rounded-md font-semibold"
          >
            Got a project?
          </a>
          <a
            href="/Kamlakineh_Resume_Updated.pdf"
            className="border border-gray-600 px-6 py-3 rounded-md"
          >
            My resume
          </a>
        </div>

        <div className="mt-8 flex gap-4 flex-wrap text-xs text-gray-400">
          <span className="px-3 py-2 rounded bg-[rgba(255,255,255,0.02)]">
            HTML
          </span>
          <span className="px-3 py-2 rounded bg-[rgba(255,255,255,0.02)]">
            CSS
          </span>
          <span className="px-3 py-2 rounded bg-[rgba(255,255,255,0.02)]">
            Javascript
          </span>
          <span className="px-3 py-2 rounded bg-[rgba(255,255,255,0.02)]">
            React
          </span>
          <span className="px-3 py-2 rounded bg-[rgba(255,255,255,0.02)]">
            Node.js
          </span>
          <span className="px-3 py-2 rounded bg-[rgba(255,255,255,0.02)]">
            Git
          </span>
        </div>
      </div>

      <div className="md:col-span-5 flex justify-center md:justify-end">
        <div className="hero-photo w-64 h-64 relative">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at center, rgba(255,107,97,0.18), transparent 45%)",
              filter: "blur(18px)",
            }}
          />
          <img
            src="/placeholder-profile.jpg"
            alt="profile"
            className="w-full h-full object-cover rounded-full relative z-10"
          />
        </div>
      </div>
    </section>
  );
}
