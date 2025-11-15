"use client";
import React from "react";
import { motion } from "framer-motion";
import { Dumbbell, Activity, Users, Apple } from "lucide-react";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function AboutUsSection() {
  const features = [
    {
      icon: <Activity className="w-8 h-8 text-yellow-300" />,
      title: "برامج تدريب متنوعة",
      desc: "نقدم مجموعة واسعة من البرامج المصممة لتناسب جميع المستويات، من المبتدئين حتى المحترفين.",
    },
    {
      icon: <Dumbbell className="w-8 h-8 text-yellow-300" />,
      title: "أجهزة حديثة",
      desc: "نستخدم أحدث المعدات والتقنيات الرياضية لضمان تجربة تدريب آمنة وفعالة.",
    },
    {
      icon: <Users className="w-8 h-8 text-yellow-300" />,
      title: "مدربون محترفون",
      desc: "فريقنا من المدربين المعتمدين مستعد لمرافقتك خطوة بخطوة نحو تحقيق أهدافك.",
    },
    {
      icon: <Apple className="w-8 h-8 text-yellow-300" />,
      title: "استشارات تغذية وأطعمة صحية",
      desc: "نساعدك في اختيار النظام الغذائي الأمثل لتحقيق نتائج سريعة ومتوازنة.",
    },
  ];

  const images = [
    "/images/image-1.jpg",
    "/images/image-2.jpg",
    "/images/image-3.jpg",
    "/images/image-4.jpg",
    "/images/image-5.jpg",
    "/images/image-6.jpg",
    "/images/image-7.jpg",
    "/images/image-8.jpg",
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    adaptiveHeight: true,
  };

  return (
    <section id="about"
      dir="rtl"
      className="py-20 px-6 bg-linear-to-br from-[#1E3C72] to-[#2A5298] text-white"
    >
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold mb-3">من نحن</h2>
        <p className="text-gray-200 max-w-2xl mx-auto leading-relaxed">
          في <span className="text-yellow-300 font-semibold">يوم اللياقة</span> نؤمن أن التغيير
          يبدأ من لحظة اتخاذ القرار. نحن أكثر من مجرد صالة رياضية – نحن مجتمع من الأبطال الذين يسعون
          لتطوير أنفسهم جسديًا وذهنيًا. هدفنا أن نمنحك الطاقة والثقة لتعيش حياتك بأفضل نسخة منك.
        </p>
      </div>

      {/* Image Slider */}
      <div className="max-w-4xl mx-auto mb-16">
        <Slider {...settings}>
          {images.map((src, index) => (
            <div
              key={index}
              className="relative w-full flex justify-center items-center"
            >
              {/* Desktop: Fill and crop nicely */}
              <div className="hidden md:block relative w-full h-[450px] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={src}
                  alt={`صورة من الصالة ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 800px"
                />
              </div>

              {/* Mobile: Show original image size */}
              <div className="md:hidden w-full overflow-hidden rounded-2xl shadow-md">
                <Image
                  src={src}
                  alt={`صورة من الصالة ${index + 1}`}
                  width={600}
                  height={400}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {features.map((f, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-lg hover:shadow-2xl text-center transition-all"
          >
            <div className="flex justify-center mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold mb-2 text-yellow-300">{f.title}</h3>
            <p className="text-gray-200 leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
