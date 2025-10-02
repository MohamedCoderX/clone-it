import React from "react";
import { motion } from "framer-motion";
import log from "../assets/Client/kncet.png";
import gofs from "../assets/Client/gofs.png";
import nexi from "../assets/Client/nexi.png";
import tvs from "../assets/Client/tvs.jpeg";
import ssm from "../assets/Client/ssm.jpeg";

// Helper component for scrolling rows
const ScrollingRow = ({ logos, reverse = false }) => {
  const duplicated = [...logos, ...logos]; // Duplicate for seamless loop

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex gap-8"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          ease: "linear",
          duration: 12,
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {duplicated.map((company, index) => (
          <div
            key={index}
            className="flex justify-center items-center min-w-[150px] h-20 rounded-lg bg-white"
          >
            <img src={company.logo} className="max-h-12 object-contain" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const CompaniesSection = () => {
  // Each row has exactly 3 logos
  const row1 = [{ logo: log }, { logo: gofs }, { logo: nexi }];
  const row2 = [{ logo: tvs }, { logo: ssm }, { logo: log }];
  const row3 = [{ logo: tvs }, { logo: ssm }, { logo: log }];

  return (
    <div className="max-w-6xl mx-auto px-6 pb-10 pt-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* LEFT TEXT SECTION */}
        <div className="md:col-span-1 col-span-2">
          <h2 className="md:text-5xl text-2xl text-center md:text-left  font-semibold leading-tight mb-4">
            Begin your career in exciting workplaces
          </h2>
          <p className="text-gray-600 md:text-lg md:text-left text-center ">
            Innovative startups, top city firms, and global MNCs.
          </p>
        </div>

        {/* RIGHT SCROLLING LOGOS */}
        <div className="col-span-2 space-y-8">
          <ScrollingRow logos={row1} />         {/* Row 1 - scroll left */}
          <ScrollingRow logos={row2} reverse /> {/* Row 2 - scroll right */}
          <ScrollingRow logos={row3} />         {/* Row 3 - scroll left */}
        </div>
      </div>
    </div>
  );
};

export default CompaniesSection;
