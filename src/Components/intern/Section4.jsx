import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Monitor,
  Server,
  Layout,
  Code,
  Database,
  Brain,
  Globe,
  Zap,
  BarChart,
  DollarSign,
  Users,
  Briefcase,
} from "lucide-react";

// Hook to detect screen size
function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addListener(listener);
    return () => media.removeListener(listener);
  }, [matches, query]);

  return matches;
}

const programs = [
  {
    id: 1,
    boxtext: "Intern while you learn",
    boxbg: "bg-indigo-950",
    title: "Hands-On Internship with Industry Projects",
    description:
      "Jump-start your career with an immersive internship! Gain early entry into real workplaces, collaborate with professionals on client projects, and get hands-on experience through training programs—all while still learning.",
    icon: <Briefcase className="w-20 h-20 text-white" />,
    buttons: [
      { icon: <Monitor size={35} />, label: "Frontend Developer" },
      { icon: <Server size={35} />, label: "DevOps" },
      { icon: <Code size={35} />, label: "Full Stack Developer" },
      { icon: <Layout size={35} />, label: "UI/UX Design" },
      { icon: <Database size={35} />, label: "Backend Development" },
    ],
    gradient: "from-pink-500 to-violet-700",
    bgColor: "bg-indigo-50",
    link: "/Course-1",
  },
  {
    id: 2,
    boxtext: "Level Up Your Career",
    boxbg: "bg-green-950",
    title: "Advanced Professional Certification Program",
    description:
      "Sharpen your skills and advance your career with job-ready certification programs built for today’s competitive world.",
    icon: <Users className="w-8 h-8 text-white" />,
    buttons: [
      { icon: <Database size={35} />, label: "Data Engineering" },
      { icon: <Brain size={35} />, label: "Data Science" },
      { icon: <Server size={35} />, label: "DevOps" },
      { icon: <BarChart size={35} />, label: "Data Analytics" },
      { icon: <Zap size={35} />, label: "Artificial Intelligence" },
      { icon: <Layout size={35} />, label: "MERN Stack with UI/UX" },
      { icon: <Globe size={35} />, label: "Digital Marketing with AI" },
      { icon: <BarChart size={35} />, label: "Business Analytics" },
      { icon: <DollarSign size={35} />, label: "Banking & Financial Services" },
    ],
    gradient: "from-green-600 to-orange-800",
    bgColor: "bg-pink-50",
    link: "/Course-3",
  },
  {
    id: 3,
    boxtext: "Future Ready Skills",
    boxbg: "bg-red-800",
    title: "Emerging Technology Training Program",
    description:
      "Stay ahead of the curve with specialized programs in cutting-edge technologies, tailored to prepare you for tomorrow’s challenges.",
    icon: <Zap className="w-8 h-8 text-white" />,
    buttons: [
      { icon: <Brain size={35} />, label: "Machine Learning" },
      { icon: <Globe size={35} />, label: "Web3 & Blockchain" },
      { icon: <Server size={35} />, label: "Cloud Computing" },
      { icon: <Database size={35} />, label: "Big Data" },
      { icon: <Layout size={35} />, label: "AR/VR Development" },
    ],
    gradient: "from-orange-500 to-orange-800",
    bgColor: "bg-green-50",
    link: "/Course-2",
  },
];

export default function Section4() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <section className="relative w-full overflow-y-auto md:overflow-visible">
      {programs.map((prog) => {
        const Content = (
          <div
            className="w-full max-w-6xl mx-auto rounded-2xl p-4 sm:p-6 relative"
            key={prog.id}
          >
            <div
              className={`w-full h-full rounded-2xl shadow-xl p-4 sm:p-8 bg-gradient-to-b ${prog.gradient}`}
            >
              <div className="relative px-3 py-4 sm:p-6 text-white flex flex-col justify-center h-full">
                {/* Top Content */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
                  <div
                    className={`inline-flex items-center justify-center p-2 w-fit rounded-lg ${prog.boxbg}`}
                  >
                    {prog.icon}
                  </div>
                  <div>
                    <h1
                      className={`${prog.boxbg} text-white py-1 px-3 rounded-lg font-semibold text-sm w-fit mb-2`}
                    >
                      {prog.boxtext}
                    </h1>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                      {prog.title}
                    </h2>
                    <p className="text-gray-300 text-sm sm:text-base pt-3 mb-6">
                      {prog.description}
                    </p>
                  </div>
                </div>

                {/* Buttons Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-3 mb-8">
                  {prog.buttons.map((btn, i) => (
                    <div
                      key={i}
                      className="relative flex items-center gap-2 px-3 py-2 rounded-lg font-medium shadow-sm overflow-hidden transition md:flex-row flex-col"
                    >
                      <div
                        className="absolute inset-0 z-0"
                        style={{
                          backgroundImage: `
                            linear-gradient(to right, #f1f5f9 1px, transparent 1px),
                            linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)
                          `,
                          backgroundSize: "24px 24px",
                          maskImage:
                            "radial-gradient(ellipse 80% 50% at 100% 0%, black 40%, transparent 100%)",
                          WebkitMaskImage:
                            "radial-gradient(ellipse 80% 50% at 100% 0%, black 40%, transparent 100%)",
                        }}
                      />
                      <div className={`${prog.boxbg} absolute inset-0 transition`} />
                      <div className="relative flex md:flex-col items-start gap-2 text-white px-4 py-3">
                        {btn.icon}
                        <span className="text-xs sm:text-lg">{btn.label}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
                  <Link to={prog.link}>
                    <button className="px-5 py-2 bg-white text-gray-900 rounded-lg font-semibold shadow-md hover:shadow-lg transition hover:scale-105 text-sm sm:text-base">
                      Register Now
                    </button>
                  </Link>
                  <button className="px-5 py-2 rounded-lg font-semibold shadow-md text-white border border-white hover:bg-white hover:text-gray-900 transition hover:scale-105 text-sm sm:text-base">
                    Explore First
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

        // Mobile view: return static divs
        if (isMobile) {
          return <div key={prog.id} className="mb-10">{Content}</div>;
        }

        // Desktop view: return motion.div with animation + sticky
        return (
          <motion.div
            key={prog.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`w-full h-auto md:h-screen flex items-center justify-center px-4 sm:px-8 lg:px-16 sticky top-0`}
          >
            {Content}
          </motion.div>
        );
      })}
    </section>
  );
}
