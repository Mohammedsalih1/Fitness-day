"use client";
import React from "react";
import { motion } from "framer-motion";
// import { Clock } from "lucide-react";

export default function WorkingHours() {
  const schedule = [
    {
      days: "السبت - الاثنين - الاربعاء",
      women: "PM 03:00 - AM 09:00",
      men: "PM 09:00 - PM 03:00",
    },
    {
      days: "الاحد - الثلاثاء - الخميس",
      women: "PM 05:00 - AM 11:00",
      men: "PM 09:00 - PM 05:00",
    },
  ];

  return (
    <section
      dir="rtl"
      className="py-16 px-6 bg-gradient-to-br from-[#1E3C72] to-[#2A5298] text-white"
    >
      {/* Title */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h2 className="text-3xl font-bold mb-2">🕒 أوقات العمل</h2>
        <p className="text-gray-200">
          نرحب بكم في يوم اللياقة في الأوقات التالية لكل من الرجال والنساء
        </p>
      </div>

      {/* Schedule Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {schedule.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            whileHover={{ scale: 1.03 }}
            className="relative rounded-2xl p-[2px] bg-gradient-to-r from-pink-500 to-blue-500 hover:from-yellow-400 hover:to-pink-600 transition-all duration-500"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">{item.days}</h3>

                {/* Animated Clock */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                >
                  {/* <Clock className="w-6 h-6 text-yellow-300" /> */}
                </motion.div>
              </div>

              <div className="space-y-3 text-gray-100">
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="font-semibold text-pink-300">👩‍🦰 نساء</p>
                  <p>{item.women}</p>
                </div>

                <div className="bg-white/5 rounded-lg p-3">
                  <p className="font-semibold text-blue-300">👨‍🦱 رجال</p>
                  <p>{item.men}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
