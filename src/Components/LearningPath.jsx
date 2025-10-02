import React from 'react';
import {
  FaUsers,
  FaChalkboardTeacher,
  FaUserCog,
  FaChalkboard,
  FaUsersCog,
  FaCheckCircle,
  FaBriefcase,
  FaArrowUp 
} from 'react-icons/fa';

const learningOptionsData = [
  {
    text: ['Live Training', 'Classes'],
    icon: <FaChalkboardTeacher size={30} />,
  },
  {
    text: ['Self-paced', 'Modules'],
    icon: <FaUserCog size={30} />,
  },
  {
    text: ['Interactive', 'Webinars'],
    icon: <FaChalkboard size={30} />,
  },
  {
    text: ['Hands-On', 'Workshops'],
    icon: <FaUsersCog size={30} />,
  },
  {
    text: ['Certification', 'Booster'],
    icon: <FaCheckCircle size={30} />,
  },
  {
    text: ['Applied', 'Internships'],
    icon: <FaBriefcase size={30} />,
  },
  {
    text: ['Placement', 'Preparation'],
    icon: <FaArrowUp size={30} />,
  },
  {
    text: ['Curated', 'Masterclass'],
    icon: <FaUsers size={30} />,
  },
];

const LearningPath = () => {
  return (
    <section className="bg-white w-full flex flex-col items-center justify-center p-8 font-sans">
      <div className="text-center space-y-4">
        <button className=" rounded-lg px-4 py-1 text-sm text-gray-700  transition-colors" style={{ boxShadow: 'inset 0 0 5px #78a7ee' }}>
          Choose a Starting Point
        </button>

        <h1 className="text-2xl md:text-4xl font-semibold text-gray-800">
          Let's Get Right To It!
        </h1>
        <p className="max-w-4xl mx-auto text-sm text-gray-500 leading-relaxed">
          No matter where you're beginning, every skill you build moves you forward. We'll guide you
          to the learning path that fits your goals — let's map out your next move.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-x-8 gap-y-10 mt-10 max-w-6xl">
        {learningOptionsData.map((option, index) => (
          <div key={index} className="flex items-center group cursor-pointer">

            <div
              className="
          bg-[#0b004a] flex items-center justify-between gap-12
          text-white text-xl font-semibold rounded-full shadow-lg pl-8
          transform transition-all duration-300 ease-in-out
          group-hover:-translate-y-1
          bg-size-[1.5rem_1.5rem]
          bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]
          group-hover:bg-[linear-gradient(to_right,rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.2)_1px,transparent_1px)]
        "
            >
              <div className="md:text-lg text-sm py-4 transition-all duration-300 group-hover:[text-shadow:0_0_8px_rgba(255,255,255,0.7)]">
                {option.text[0]}
                <br />
                {option.text[1]}
              </div>
              <div className="bg-purple-200 text-[#0b004a] rounded-full p-6 m-1 z-10 shadow-lg transform transition-all duration-300 ease-in-out group-hover:bg-purple-300">
                {option.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LearningPath;