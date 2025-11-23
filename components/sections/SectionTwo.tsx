"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

// Data for the 3 cards
const cardData = [
  {
    img: "/Biker.png",
    text: "Lorem ipsum dolor sit amet consectetur. Vestibulum ornare fermentum feugiat.",
  },
  {
    img: "/HandShake1.png",
    text: "Lorem ipsum dolor sit amet consectetur. Dictum at ac tellus faucibus urna ullamcorper id dui cursus. Venenatis.",
  },
  {
    img: "/HandShake2.png",
    text: "Lorem ipsum dolor sit amet consectetur. Vestibulum nisl morbi metus gravida eu facilisi enim. Ut diam auctor tortor tincidunt.",
  },
];

export function SectionTwo() {
  return (
    <section className="relative w-full bg-white overflow-hidden flex flex-col">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* LEFT COLUMN: Text Content */}
          <motion.div 
            className="w-full lg:w-1/2 flex flex-col gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* 1. Subheading */}
            <motion.span 
              variants={itemVariants}
              className="font-sans font-semibold text-[#1959AC] text-lg tracking-wide"
            >
              Lorem ipsum dolor sit
            </motion.span>

            {/* 2. Heading */}
            <motion.h2 
              variants={itemVariants}
              className="font-heading font-bold text-[#222222] text-4xl lg:text-[42px] leading-tight tracking-[-0.02em]"
            >
              Lorem ipsum <br /> dolor sit amet
            </motion.h2>

            {/* 3. Paragraph */}
            <motion.p 
              variants={itemVariants}
              className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed max-w-xl"
            >
              Lorem ipsum dolor sit amet consectetur. Amet sodales sociis facilisis donec dui. 
              Mi porttitor ut aliquam mattis maecenas eget integer in nam. Non nisl iaculis 
              at felis aliquet. Hendrerit tellus at purus lectus.
            </motion.p>

            {/* 4. Card Section */}
            <motion.div 
              variants={containerVariants} 
              className="flex flex-col gap-6 mt-4 mb-4"
            >
              {cardData.map((card, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants} 
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                >
                  {/* Card Image */}
                  <div className="relative w-[60px] h-[60px] shrink-0 rounded-md overflow-hidden">
                    <Image
                      src={card.img} // Switch to card.img when you have files
                      alt={`Feature ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Card Text */}
                  <p className="font-sans text-[#222222] text-sm sm:text-base leading-relaxed">
                    {card.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* 5. Button & Phone Area */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 mt-2">
              <Button
                className="bg-[#1959AC] hover:bg-[#0546D2] text-white h-12 px-8 font-sans font-semibold text-base"
              >
                Lorem Ipsum
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <div className="flex items-center gap-2 text-[#1959AC] font-sans font-bold text-lg">
                <div className="p-2 rounded-full bg-[#1959AC]/10">
                  <Phone className="h-5 w-5" />
                </div>
                <span>123456789</span>
              </div>
            </motion.div>
          </motion.div>

          {/* 6. RIGHT COLUMN: Large Image */}
          <motion.div 
            className="w-full lg:w-1/2 relative h-[400px] lg:h-[600px]"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
             <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                    src="/Bikes.png" // Replace with "/Bikes.png"
                    alt="Bikes Display"
                    fill
                    className="object-cover"
                />
             </div>
          </motion.div>

        </div>
      </div>

      {/* 7. Bottom Gradient Bar */}
      <div className="w-full h-3 bg-gradient-to-r from-blue-600 via-green-500 to-purple-600"></div>
    </section>
  );
}