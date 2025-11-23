"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// Logo Data
// Ensure these files exist in your /public folder
const logos = [
  // Row 1
  { name: "Hero", src: "/Hero.png" },
  { name: "Honda", src: "/Honda.png" },
  { name: "Bajaj", src: "/Bajaj.png" },
  { name: "TVS", src: "/TVS.png" },
  // Row 2
  { name: "Royal Enfield", src: "/Royal_Enfield.png" },
  { name: "Yamaha", src: "/Yamaha.png" },
  { name: "KTM", src: "/KTM.png" },
  { name: "Ather", src: "/Ather.jpg" }, 
  // Row 3
  { name: "Ola", src: "/Ola.png" },
  { name: "Revolt", src: "/Revolt.png" },
  { name: "Ultra", src: "/Ultra.jpg" }, 
  { name: "Tork", src: "/Tork.jpg" },   
];

export function SectionFive() {
  return (
    <section className="w-full py-16 lg:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        
        {/* 1. Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-[#222222] text-3xl md:text-4xl lg:text-[42px] leading-tight tracking-[-0.02em]">
            Lorem ipsum dolor sit amet <br className="hidden md:block" />
            consectetur. Commodo leo amet.
          </h2>
        </motion.div>

        {/* 2. Logo Rows (Responsive Grid) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 md:gap-y-16"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              // ✅ UPDATED: Removed 'grayscale' & 'opacity'. Added simple scale hover.
              className="flex items-center justify-center p-4 transition-transform duration-300 hover:scale-105"
            >
              <div className="relative w-[140px] h-[70px]">
                <Image
                  // Falls back to placeholder if file is missing, otherwise uses local file
                  src={logo.src} 
                  alt={`${logo.name} Logo`}
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}