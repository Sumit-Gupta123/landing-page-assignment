import { HeroSection } from "@/components/sections/HeroSection";
import { SectionTwo } from "@/components/sections/SectionTwo";
import { SectionThree } from "@/components/sections/SectionThree";
import { SectionFour } from "@/components/sections/SectionFour";
import { SectionFive } from "@/components/sections/SectionFive";
import { SectionSix } from "@/components/sections/SectionSix";
import { SectionSeven } from "@/components/sections/SectionSeven";
import { SectionEight } from "@/components/sections/SectionEight";
import { SectionNine } from "@/components/sections/SectionNine";
import { SectionTen } from "@/components/sections/SectionTen";
import { SectionEleven } from "@/components/sections/SectionEleven";
import { SectionTwelve } from "@/components/sections/SectionTwelve";
import { SectionThirteen } from "@/components/sections/SectionThirteen";
import { SectionFourteen } from "@/components/sections/SectionFourteen";
import { SectionFifteen } from "@/components/sections/SectionFifteen";
import { SectionSixteen } from "@/components/sections/SectionSixteen";
import { SectionSeventeen } from "@/components/sections/SectionSeventeen";
import { SectionEighteen } from "@/components/sections/SectionEighteen";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between relative">
      <HeroSection />
      <SectionTwo />
      <SectionThree />
      <div className="w-full h-20 bg-white"></div>
      <SectionFour />
      <SectionFive />
      <SectionSix />
      <SectionSeven />
      <SectionEight />
      <SectionNine />
      <SectionTen />
      {/* ✅ Increased spacer to accommodate the overlapping image from Section 11 */}
      <div className="w-full h-32 bg-white"></div>

      {/* ✅ Added Section 11 */}
      <SectionEleven />

      <div className="w-full h-24 bg-white"></div>
      <SectionTwelve />
      
      <div className="w-full h-24 bg-white"></div>
      <SectionThirteen />

      <div className="w-full h-24 bg-white"></div>
      <SectionFourteen />
      
      <div className="w-full h-24 bg-white"></div>
      <SectionFifteen />

      <SectionSixteen />

      <SectionSeventeen />

      <SectionEighteen />

      
    </main>
  );
}