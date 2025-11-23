"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const testimonialCards = [
  {
    // ✅ UPDATED: Icon placeholder color changed to match the theme
    quoteIcon: "/thunderstorm.png",
    text: "Purus maecenas quis elit eu, aliquet. Tellus porttitor ut sollicitudin sit non fringilla. Quam nunc volutpat senectus neque eget amet pharetra, euismod. Tempus, nunc, molestie imperdiet curabitur commodo euismod.",
    avatar: "/p1.jpg",
    name: "Jane Cooper",
  },
  {
    quoteIcon: "/stars.png",
    text: "Vehicula sit sit pharetra bibendum ut risus accumsan. Purus, in metus, enim, ipsum morbi euismod pellentesque. Mattis pharetra accumsan eget est mi enim, id. Sit quam tortor eu tellus non, in euismod integer.",
    avatar: "/p2.jpg",
    name: "Ralph Edwards",
  },
  {
    quoteIcon: "/tower.png",
    text: "Viverra lacus suspendisse elit, adipiscing orci, non turpis etiam sapien. Viverra blandit sem neque pretium. Duis enim semper fermentum consequat aenean libero. Blandit porta leo condimentum dolor, nisi, aliquet ante laoreet.",
    avatar: "/p3.jpg",
    name: "Courtney Henry",
  },
];

export function SectionTwelve() {
  return (
    <section className="w-full py-16 lg:py-24 bg-[#155ADA] text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        
        {/* Header Section */}
        <motion.div 
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Left Side: Text Content */}
          <div className="max-w-3xl">
            <motion.span variants={itemVariants} className="block font-sans font-semibold text-lg tracking-wide mb-4">
              Join other Sun harvesters
            </motion.span>

            <motion.h2 variants={itemVariants} className="font-heading font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight tracking-[-0.02em] mb-6">
              Lorem ipsum dolor sit amet
            </motion.h2>

            <motion.p variants={itemVariants} className="font-sans text-white/90 text-base lg:text-lg leading-relaxed">
              Dui euismod iaculis libero, aliquet vitae et elementum porttitor. Eleifend mi tristique <br className="hidden lg:block" />
              condimentum congue fusce nunc, donec magnis commodo.
            </motion.p>
          </div>

          {/* Right Side: Button */}
          <motion.div variants={itemVariants} className="shrink-0">
            <Button 
              className="bg-white text-black hover:bg-gray-100 font-sans font-bold h-12 px-8 rounded-md transition-all duration-300"
            >
              Lorem Ipsum
            </Button>
          </motion.div>
        </motion.div>

        {/* Card Section */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonialCards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              // ✅ UPDATED: bg-white and text-black
              className="bg-white p-6 lg:p-8 rounded-2xl flex flex-col gap-6 h-full shadow-xl"
            >
              {/* Quote icon */}
              <div className="relative w-8 h-8 shrink-0">
                <Image src={card.quoteIcon} alt="Quote" fill className="object-contain" />
              </div>

              {/* Paragraph text (Dark Color now) */}
              <p className="font-sans text-[#222222]/80 text-sm lg:text-base leading-relaxed flex-grow">
                {card.text}
              </p>

              {/* Bottom User Info */}
              <div className="flex items-center gap-4 pt-2 mt-auto">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gray-200 shrink-0">
                  <Image src={card.avatar} alt={card.name} fill className="object-cover" />
                </div>
                {/* Name (Dark Color) */}
                <span className="font-sans font-bold text-[#222222] text-lg">{card.name}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Left Images Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 lg:gap-6"
        >
          {/* ✅ UPDATED: Removed borders and backgrounds. Just the image container. */}
          <div className="relative w-32 h-12 lg:w-40 lg:h-16">
             <Image src="/Button1.png" alt="Badge 1" fill className="object-contain" />
          </div>
          <div className="relative w-32 h-12 lg:w-40 lg:h-16">
             <Image src="/Button2.png" alt="Badge 2" fill className="object-contain" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}