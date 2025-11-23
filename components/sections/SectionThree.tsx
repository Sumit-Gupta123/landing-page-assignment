"use client";

import Image from "next/image";
import { motion } from "framer-motion";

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

// Data for the 3 identical cards
const cardData = [1, 2, 3].map((id) => ({
  id,
  logo: "/logo1.png", // Replace with your local path later
  placeholderLogo: "https://placehold.co/50x50/png?text=L1",
  title: "Lorem ipsum dolor sit amet consectetur. Volutpat hac morbi egestas.",
  text: "Lorem ipsum dolor sit amet consectetur. Eros egestas et arcu eu non viverra. Risus quam mattis senectus vitae interdum odio ornare gravida vestibulum. Donec turpis nulla felis mauris eu donec. Ipsum sit ut tortor.",
}));

export function SectionThree() {
  return (
    <section className="relative w-full bg-white overflow-hidden flex flex-col">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          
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
              className="font-sans font-semibold text-[#1959AC] text-lg tracking-wide uppercase"
            >
              Lorem ipsum dolor sit amet
            </motion.span>

            {/* 2. Heading */}
            <motion.h2 
              variants={itemVariants}
              className="font-heading font-bold text-[#222222] text-4xl lg:text-[42px] leading-tight tracking-[-0.02em]"
            >
              Lorem ipsum dolor sit <br />
              amet consectetur. Eu <br />
              elit.
            </motion.h2>

            {/* 3. Paragraph */}
            <motion.p 
              variants={itemVariants}
              className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed max-w-xl"
            >
              Lorem ipsum dolor sit amet consectetur. Mauris ullamcorper etiam leo eleifend 
              condimentum in vitae faucibus. Amet massa malesuada sit pretium. Donec 
              pharetra erat lacus suspendisse ornare.
            </motion.p>

            {/* 4. Card Section */}
            <motion.div 
              variants={containerVariants} 
              className="flex flex-col gap-8 mt-6"
            >
              {cardData.map((card, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants} 
                  className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300 border border-transparent hover:border-gray-100"
                >
                  {/* Card Logo (Left) */}
                  <div className="shrink-0">
                    <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden bg-gray-100">
                      <Image
                        src={card.logo}
                        alt="Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Card Content (Right) */}
                  <div className="flex flex-col gap-2">
                    {/* Bold Title */}
                    <h3 className="font-sans font-bold text-[#222222] text-lg leading-snug">
                      {card.title}
                    </h3>
                    {/* Paragraph */}
                    <p className="font-sans text-[#222222]/70 text-sm sm:text-base leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* 5. RIGHT COLUMN: Large Image */}
          <motion.div 
            className="w-full lg:w-1/2 relative h-[500px] lg:h-[800px] mt-8 lg:mt-0"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
             <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                <Image
                    src="/conversation.png" 
                    alt="Conversation Scene"
                    fill
                    className="object-cover"
                />
             </div>
          </motion.div>

        </div>
      </div>

      {/* 6. Bottom Gradient Bar */}
      <div className="w-full h-3 bg-gradient-to-r from-blue-600 via-green-500 to-purple-600"></div>
    </section>
  );
}