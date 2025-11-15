"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { assets } from "@/assets/assets";

export default function NavbarSection() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "الرئيسية", href: "#top" },
    { name: "عنا", href: "#about" },
    { name: "البرامج التدريبية", href: "#programs" },
    { name: " اسعارنا", href: "#pricing" },
    { name: " تواصل معنا" , href: "#contact" },
  ];

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#eee]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <Image
            src={assets.logo}
            alt="يوم اللياقة"
            // width={55}
            // height={55}
            className="w-28 cursor-pointer"
          />
          {/* <h1 className="text-white font-extrabold text-xl tracking-wide">
            يوم اللياقة
          </h1> */}
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-white font-semibold">
          {navLinks.map((link, index) => (
            <motion.li className={scrolled ? "text-[#333]" : "text-white"}
              key={index}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              
            >
              <a
                href={link.href}
                className="hover:text-yellow-300 transition-colors duration-200"
              >
                {link.name}
              </a>
            </motion.li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="text-yellow-500 md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white text-[#DD2476] font-bold shadow-md"
          >
            <ul className="flex flex-col items-center space-y-4 py-6 text-lg">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-[#FF512F] transition-colors duration-200"
                    onClick={() => setOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
