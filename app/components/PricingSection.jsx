"use client";
import React from "react";
import { motion } from "framer-motion";
import { Dumbbell } from "lucide-react";

export default function PricingSection() {
  const plans = [
    { title: "زيارة", price: "3.000$", details: "زيارة واحدة" },
    { title: "3 أيام في الأسبوع", price: "30.000$", details: "اشتراك شهري" },
    { title: "4 أيام في الأسبوع", price: "40.000$", details: "اشتراك شهري" },
    { title: "يوميًا عدا الجمعة", price: "50.000$", details: "اشتراك شهري" },
    { title: "نساء", price: "25.000$", details: "اشتراك شهري" },
  ];

  return (
    <section id="pricing"
      dir="rtl"
      className="py-20 px-6 bg-gradient-to-br from-[#1E3C72] to-[#2A5298] text-white"
    >
      {/* Section Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold mb-3">💰 الأسعار</h2>
        <p className="text-gray-200">
          اختر الخطة المناسبة لك وابدأ رحلتك نحو اللياقة اليوم!
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center max-w-6xl mx-auto">
        {plans.map((plan, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative rounded-2xl p-[2px] bg-gradient-to-r from-pink-500 to-blue-500 hover:from-yellow-400 hover:to-pink-600 transition-all duration-500"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 text-center shadow-lg hover:shadow-2xl">
              <div className="flex justify-center mb-3">
                <Dumbbell className="w-8 h-8 text-yellow-300" />
              </div>
              <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
              <p className="text-3xl font-extrabold text-yellow-300 mb-3">
                {plan.price}
              </p>
              <p className="text-gray-200 mb-4">{plan.details}</p>

              <button className="w-full mt-3 py-2 bg-yellow-400 text-gray-900 rounded-xl font-semibold hover:bg-yellow-300 transition-all">
                اشترك الآن
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
