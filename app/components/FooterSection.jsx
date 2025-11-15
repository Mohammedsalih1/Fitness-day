"use client";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer id="contact" className="bg-linear-to-br from-[#1E3C72] to-[#2A5298] text-white py-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-14 text-center md:text-right">
        
        {/* Gym Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="text-3xl font-extrabold mb-4">🏋️‍♂️ يوم اللياقة</h2>
          <p className="text-base opacity-90 leading-relaxed">
            صالة رياضية متكاملة تقدم أفضل البرامج التدريبية
            <br /> وأحدث الأجهزة بإشراف مدربين محترفين.
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div dir="ltr"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-5"
        >
          <h3 className="text-2xl font-bold mb-4">📍 تواصل معنا</h3>
          <ul className="space-y-4 text-base font-medium">
            <li className="flex items-center justify-center md:justify-start gap-3">
              <MapPin className="w-5 h-5 text-yellow-200" />
              <span>أمدرمان - شارع الوادي - صينية كبري الحلفايا</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
              <Phone className="w-5 h-5 text-yellow-200" />
              <span>+249 12 303 0668</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
              <Phone className="w-5 h-5 text-yellow-200" />
              <span>+249 96 442 6411</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
              <Mail className="w-5 h-5 text-yellow-200" />
              <span>mo.mohamed789@hotmail.com</span>
            </li>
          </ul>
        </motion.div>

        {/* Social Media */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-5"
        >
          <h3 className="text-2xl font-bold mb-4">📱 تابعنا</h3>
          <div className="flex justify-center md:justify-start gap-5">
            <a
              href="#"
              className="bg-white/15 hover:bg-white/25 p-3 rounded-full transition-all duration-200"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="bg-white/15 hover:bg-white/25 p-3 rounded-full transition-all duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </motion.div> */}
      </div>

      {/* Divider */}
      <div className="border-t border-white/20 mt-14 pt-6 text-center text-sm opacity-80">
        جميع الحقوق محفوظة © {new Date().getFullYear()} يوم اللياقة
      </div>
    </footer>
  );
}
