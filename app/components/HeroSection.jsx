"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      dir="rtl"
      className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1728486144678-95cb7c5f7463?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
          alt="Bodybuilder lifting weights"
          fill
          priority
          className="object-cover object-center aspect-square"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-12 max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
        >
          اكتشف <span className="text-yellow-400">قوة يومك </span>  
           في <span className="text-yellow-400"> يوم اللياقة   </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8"
        >
          لا تبحث عن أعذار، بل عن نتائج. في{" "}
          <span className="text-yellow-300 font-semibold">يوم اللياقة</span>،
          نمنحك بيئة مثالية، مدربين محترفين، وبرامج مصممة لتصنع منك النسخة الأقوى من نفسك.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="flex flex-col md:flex-row justify-center items-center gap-4"
        >
          <a
            href="#pricing"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg transition-all shadow-lg hover:shadow-yellow-400/50"
          >
            ابدأ الآن
          </a>
          <a
            href="#programs"
            className="border border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black font-bold py-3 px-8 rounded-full text-lg transition-all shadow-lg"
          >
            تعرف على برامجنا
          </a>
        </motion.div>
      </div>

      {/* Floating Decorative Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-10 text-7xl font-black italic text-yellow-400 select-none hidden md:block"
      >
        FITNESS
      </motion.div>
    </section>
  );
}
