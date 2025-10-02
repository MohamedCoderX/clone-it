import React from "react";
import { PiDatabaseDuotone } from "react-icons/pi";
import {
  FaBullhorn, FaUserTie, FaChartBar, FaCubes,
  FaLaptopCode, FaPenNib, FaNetworkWired, FaUserCog,
  FaServer, FaSearch, FaProjectDiagram, FaBrain
} from "react-icons/fa";
import { SiLinuxfoundation } from "react-icons/si";

const roles = [
  { title: "Data Engineer", icon: <PiDatabaseDuotone /> },
  { title: "Digital Marketing Executive", icon: <FaBullhorn /> },
  { title: "Software Tester", icon: <FaUserTie /> },
  { title: "Business Analyst", icon: <FaChartBar /> },
  { title: "Data Analyst", icon: <FaCubes /> },
  { title: "Front-End Developer", icon: <FaLaptopCode /> },
  { title: "Performance Marketing Specialist", icon: <FaProjectDiagram /> },
  { title: "UI/UX Designer", icon: <FaPenNib /> },
  { title: "Data Scientist", icon: <FaSearch /> },
  { title: "Network Administrator", icon: <FaNetworkWired /> },
  { title: "Linux System Administrator", icon: <SiLinuxfoundation /> },
  { title: "DevOps Engineer", icon: <FaServer /> },
  { title: "Full-Stack MERN Developer", icon: <FaLaptopCode /> },
  { title: "AI/ML Engineer", icon: <FaBrain /> },
];

export default function Career({career}) {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold ">
        Career Roles You’ll Be Ready For
      </h2>
      <p className="text-gray-500 mt-2 max-w-2xl mx-auto text-sm sm:text-base">
        After completing any of these programs, you’ll be equipped to step into high-demand roles.
      </p>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-8 md:gap-6 mt-10">
        {roles.map((role, index) => (
          <div
            key={index}
            className="flex items-center gap-2 border border-[#e0e0e0] bg-white text-[#0a0a2f] rounded-xl px-4 py-2 text-sm font-semibold shadow-sm hover:shadow-md transition"
          >
            <span className="text-xl " style={{color:career.color}}>{role.icon}</span>
            <span className="font-bold" style={{color:career.color}}>{role.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}