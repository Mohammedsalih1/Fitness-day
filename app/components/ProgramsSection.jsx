"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

export default function ProgramsSection() {
  const programs = [
    {
      title: "🏋️‍♂️ كمال أجسام",
      description:
        "برنامج متكامل لتضخيم العضلات وبناء جسم قوي ومتناسق بإشراف مدربين محترفين.",
        image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "🏋️ رفع أثقال",
      description:
        "صمم لتقوية الجسم وزيادة القدرة على التحمل مع تدريبات متقدمة لرفع الأداء.",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=60",
    },
    {
      title: "💃 زومبا",
      description:
        "رقص وتمارين على إيقاعات حماسية تحرق السعرات وتمنحك طاقة إيجابية وسعادة.",
      image:
        "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=60",
    },
    {
      title: "🎶 أفرو دانس",
      description:
        "أسلوب رقص مميز يجمع بين الإيقاع الأفريقي واللياقة البدنية بطريقة ممتعة.",
      image:
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=60",
    },
    {
      title: "👰 رقص عروس",
      description:
        "برنامج خاص للعروس لتعلم الرقص بثقة وأناقة استعدادًا ليوم الزفاف.",
        image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",

    },
  ];

  return (
    <section id="programs"
      dir="rtl"
      className="py-20 px-6  bg-linear-to-br from-[#1E3C72] to-[#2A5298] text-white"
    >
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold mb-3">🏋️‍♀️ البرامج التدريبية</h2>
        <p className="text-gray-200">
          اختر البرنامج المناسب لهدفك وابدأ رحلة التغيير مع{" "}
          <span className="text-yellow-300 font-semibold">يوم اللياقة</span>
        </p>
      </div>

      {/* Program Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {programs.map((p, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative rounded-2xl overflow-hidden bg-white/10 border border-white/10 shadow-lg hover:shadow-2xl transition-all"
          >
            {p.image && (
              <div className="h-52 w-full overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                    width={400}
  height={250}
                  className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            )}

            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-yellow-300">{p.title}</h3>
              <p className="text-gray-100 leading-relaxed">{p.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
