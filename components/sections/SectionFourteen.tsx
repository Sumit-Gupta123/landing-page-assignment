"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Animation Variants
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

export function SectionFourteen() {
  return (
    // 1. Background color: #F1F1F1
    // overflow-visible is essential for the images/cards to pop out of the section bounds
    <section className="relative w-full pt-16 lg:pt-24 pb-32 bg-[#F1F1F1] overflow-visible">
      
      {/* 7. Bottom bar (Gradient) - Positioned absolutely at bottom, behind textbox */}
      <div className="absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r from-blue-600 via-green-500 to-purple-600 z-0"></div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* LEFT COLUMN: Content & Textbox */}
          <motion.div 
            className="w-full lg:w-1/2 flex flex-col items-start"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* 2. Heading (#1959AC, Capital Letters) */}
            <motion.h2 
              variants={itemVariants}
              className="font-heading font-bold text-[#1959AC] text-3xl lg:text-[42px] leading-tight tracking-[-0.02em] uppercase mb-6"
            >
              Lorem ipsum dolor sit <br />
              amet consectetur. <br />
              Dignissim tellus.
            </motion.h2>

            {/* 3. Paragraph */}
            <motion.p 
              variants={itemVariants}
              className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed mb-8"
            >
              Lorem ipsum dolor sit amet consectetur. In malesuada morbi mi blandit <br className="hidden lg:block" />
              laoreet urna sapien quam pulvinar. Dolor aliquet est tortor tincidunt <br className="hidden lg:block" />
              ultricies feugiat mauris. Aliquam platea turpis porta nisl felis. Massa in <br className="hidden lg:block" />
              facilisis semper libero eget eu quisque bibendum platea. Tortor fames.
            </motion.p>

            {/* 4. Button */}
            <motion.div variants={itemVariants} className="mb-12">
              <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white font-sans font-bold h-12 px-8 rounded-md flex items-center gap-2 transition-all duration-300">
                Lorem Ipsum
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>

            {/* 5. Textbox (White Card with Shadow) */}
            {/* -mb-20 pushes the bottom part outside the section */}
            <motion.div 
              variants={itemVariants}
              className="relative bg-white shadow-2xl rounded-xl p-8 w-full max-w-lg lg:-mb-48 z-20"
            >
              {/* Top Right Small Image */}
              <div className="absolute top-8 right-8 w-12 h-12">
                <Image 
                   src="/pin.png"
                   alt="Icon"
                   fill
                   className="object-contain"
                />
              </div>

              <div className="flex flex-col gap-4 pr-16">
                {/* Bold Text */}
                <h3 className="font-sans font-bold text-[#222222] text-xl">
                  Lorem ipsum dolor sit
                </h3>

                {/* Paragraphs */}
                <p className="font-sans text-[#222222]/70 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur. Habitant <br className="hidden lg:block" />
                  vestibulum vitae amet habitasse semper.
                </p>
                <p className="font-sans text-[#222222]/70 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur. Egestas <br className="hidden lg:block" />
                  congue mattis ut placerat vitae amet suspendisse <br className="hidden lg:block" />
                  fermentum velit. Nibh dolor nunc id tristique sit.
                </p>
                <p className="font-sans text-[#222222]/70 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur. Hac netus <br className="hidden lg:block" />
                  consectetur amet quisque scelerisque facilisi. Ultrices <br className="hidden lg:block" />
                  lectus viverra pharetra commodo.
                </p>
              </div>
            </motion.div>

          </motion.div>


          {/* 6. RIGHT COLUMN: Image (Overlaps Top) */}
            <motion.div 
                className="w-full lg:w-1/2 relative z-30"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
            >
                {/* ✅ UPDATED: Changed lg:-mt-24 to lg:-mt-48. 
                This is now larger than the section padding (pt-24), forcing the overlap. */}
                <div className="relative w-full h-[400px] lg:h-[600px] rounded-xl overflow-hidden shadow-xl lg:-mt-48 border-4 border-white">
                    <Image
                        src="/scooty.png" 
                        alt="Section Feature"
                        fill
                        className="object-cover"
                    />
                </div>
            </motion.div>

        </div>
      </div>
    </section>
  );
}