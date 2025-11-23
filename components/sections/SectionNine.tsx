"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function SectionNine() {
  return (
    // 1. Background color: #F3F3F3
    <section className="w-full py-16 lg:py-24 bg-[#F3F3F3] overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* LEFT COLUMN: Content */}
          <motion.div 
            className="w-full lg:w-1/2 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* 2. Subheading */}
            <motion.span 
              variants={itemVariants}
              className="font-sans font-semibold text-[#1959AC] text-lg tracking-wide mb-2"
            >
              Lorem Ipsum
            </motion.span>

            {/* 3. Heading */}
            <motion.h2 
              variants={itemVariants}
              className="font-heading font-bold text-[#222222] text-4xl lg:text-[42px] leading-tight tracking-[-0.02em] mb-6"
            >
              Lorem ipsum Dolor <br /> Sit Amet
            </motion.h2>

            {/* 4. Paragraph */}
            <motion.p 
              variants={itemVariants}
              className="font-sans text-[#222222]/80 text-base lg:text-lg leading-relaxed mb-10 max-w-lg"
            >
              Lorem ipsum dolor sit amet consectetur. Vulputate amet <br className="hidden lg:block" />
              aliquet morbi suspendisse convallis. Urna a urna lectus donec <br className="hidden lg:block" />
              felis risus duis pellentesque. Pellentesque ultricies ipsum.
            </motion.p>

            {/* Buttons Container */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              {/* 5. Get it on Google Play Image Button */}
              <a 
                href="#" 
                className="hover:opacity-80 transition-opacity duration-300 shadow-md rounded-lg overflow-hidden block"
              >
                 <Image
                  src="/google-play.png" 
                  alt="Get it on Google Play"
                  width={180} 
                  height={53} 
                  // Fixed height ensures buttons match in size
                  className="w-auto h-[53px] object-contain"
                />
              </a>

              {/* 6. Download on the App Store Image Button */}
              <a 
                href="#" 
                className="hover:opacity-80 transition-opacity duration-300 shadow-md rounded-lg overflow-hidden block"
              >
                 <Image
                  src="/apple-store.png" 
                  alt="Download on the App Store"
                  width={180} 
                  height={53} 
                  className="w-auto h-[53px] object-contain"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* 7. Right Column: Image */}
          <motion.div 
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="relative w-full max-w-md h-[400px] lg:h-[500px]">
              <Image
                // Replace this URL with "/mobile-in-hand.png" once you add the file to /public
                src="/mobile-in-hand.png" 
                alt="Mobile Application Preview"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}