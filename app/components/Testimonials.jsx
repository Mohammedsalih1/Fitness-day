"use client";
import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "أحمد الامين",
      role: "عضو منذ 6 أشهر",
      message:
        "صالة يوم اللياقة غيرت حياتي فعلاً! المدربين محترفين والأجواء تحفّزك كل يوم على التمرين.",
    },
    {
      name: "سارة محمد",
      role: "عضوة منذ 3 أشهر",
      message:
        "أحب النظام والنظافة في الصالة، والأوقات المخصصة للنساء ممتازة جدًا ومريحة.",
    },
    {
      name: "عبدالله خالد",
      role: "عضو منذ سنة",
      message:
        "أفضل صالة رياضية تعاملت معها. الأسعار مناسبة والمعدات حديثة، والتجربة رائعة من البداية للنهاية.",
    },
  ];

  return (
    <section
      dir="rtl"
      className="py-20 px-6 bg-gradient-to-br from-[#1E3C72] to-[#2A5298] text-white"
    >
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold mb-3">💬 آراء عملائنا</h2>
        <p className="text-gray-200">
          ما يقوله أبطالنا عن تجربتهم في <span className="text-yellow-300">يوم اللياقة</span>
        </p>
      </div>

      {/* Testimonials */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            whileHover={{ scale: 1.03 }}
            className="relative rounded-2xl p-[2px] bg-gradient-to-r from-pink-500 to-blue-500 hover:from-yellow-400 hover:to-pink-600 transition-all duration-500"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-right border border-white/10 shadow-lg hover:shadow-2xl">
              <Quote className="w-8 h-8 text-yellow-300 mb-3" />
              <p className="text-gray-100 leading-relaxed mb-4">“{t.message}”</p>
              <h3 className="text-lg font-bold text-white">{t.name}</h3>
              <p className="text-sm text-gray-300">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
