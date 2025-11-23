"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// Card Data
const cards = [
  {
    id: 1,
    image: "/card-image1_1_1.png"
  },
  {
    id: 2,
    image: "/card-image2_1.png"
  },
  {
    id: 3,
    image: "/card-image3_1.png"
  },
  {
    id: 4,
    image: "/card-image4_1_1.png"
  },
];

export function SectionSix() {
  return (
    <section className="w-full py-16 lg:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col">
        
        {/* Header Section */}
        <motion.div
          className="max-w-3xl mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.span 
            variants={itemVariants}
            className="block font-sans font-semibold text-[#1959AC] text-lg tracking-wide mb-2"
          >
            Lorem ipsum dolor sit amet
          </motion.span>

          <motion.h2 
            variants={itemVariants}
            className="font-heading font-bold text-[#222222] text-3xl md:text-4xl lg:text-[42px] leading-tight tracking-[-0.02em] uppercase mb-6"
          >
            LOREM IPSUM DOLOR SIT
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="font-sans text-[#222222]/80 text-base md:text-lg leading-relaxed"
          >
            Lorem ipsum dolor sit amet consectetur. Amet sodales sociis facilisis donec dui. Mi <br className="hidden lg:block" />
            porttitor ut aliquam mattis maecenas eget integer in nam. Non nisl iaculis at felis <br className="hidden lg:block" />
            aliquet. Hendrerit tellus at purus lectus.
          </motion.p>
        </motion.div>

        {/* Card Section Grid */}
        <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 lg:gap-y-16 max-w-6xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
        >
            {cards.map((card) => (
                <motion.div 
                    key={card.id} 
                    variants={itemVariants}
                    className="flex flex-col group"
                >
                    {/* Card Image */}
{/*  UPDATED: Removed fixed height class 'h-[...]' */}
<div className="w-full rounded-xl overflow-hidden mb-6 bg-gray-50">
    <Image
        src={card.image} 
        alt={`Feature ${card.id}`}
        //  UPDATED: Setting width/height to 0 with sizes="100vw" allows CSS to control dimensions
        width={0}
        height={0}
        sizes="100vw"
        //  UPDATED: 'w-full' forces full width, 'h-auto' adjusts height automatically to show full content
        className="w-full transition-transform duration-500 group-hover:scale-105"
    />
</div>

                    <h3 className="font-sans font-bold text-[#222222] text-xl mb-3">
                        Lorem ipsum dolor sit amet consectetur.
                    </h3>

                    <p className="font-sans text-[#222222]/70 text-sm md:text-base leading-relaxed mb-6">
                        Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi. 
                        Nunc montes molestie a vitae vulputate. Phasellus in pulvinar et vitae. 
                        Mi eget lectus nec et. Libero iaculis diam nam mauris a eget. 
                        Quam nibh rhoncus rhoncus enim venenatis bibendum.
                    </p>

                    <div>
                        <Link 
                            href="#" 
                            className="inline-flex flex-col group/link"
                        >
                            <span className="text-[#1959AC] font-semibold text-base mb-1">
                                Learn more
                            </span>
                            <span className="w-full h-[2px] bg-[#1959AC] origin-left transition-transform duration-300 group-hover/link:scale-x-100"></span>
                        </Link>
                    </div>
                </motion.div>
            ))}
        </motion.div>

      </div>
    </section>
  );
}