import React, { useState } from "react";
import { IoEarthOutline } from "react-icons/io5";


const Page2 = ({coursesData}) => {
  const [activeTab, setActiveTab] = useState(coursesData.tabs[0]);

  const { title, subtitle, tabs, courses, colors } = coursesData;

  return (
    <div className="py-12 px-4 sm:px-6 text-center font-poppins">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center text-center w-full">
        <h2 className="md:text-4xl text-2xl font-semibold">{title}</h2>
        <p className="py-5 max-w-xl text-gray-400 w-full mx-auto mb-8 leading-7 px-4">
          {subtitle}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center flex-wrap gap-x-3 gap-y-3 mb-10 max-w-full mx-auto px-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2  transition-all duration-300 rounded-2xl whitespace-nowrap text-sm sm:text-base`}
            style={{
              backgroundColor:
                activeTab === tab ? colors.activeTabBg : colors.white,
              color:
                activeTab === tab ? colors.activeTabText : colors.inactiveTabText
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Courses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {courses[activeTab]?.map((course, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-xl shadow-md p-6 bg-white hover:shadow-xl transition duration-300 flex flex-col text-left"
          >
            <h3 className="flex items-center gap-2 font-semibold text-xl mb-3">
              <IoEarthOutline className="flex-shrink-0" />
              {course.title}
            </h3>
            <hr className="py-2 text-gray-300" />
            <p className="text-gray-600 text-sm sm:text-base/8 text-justify flex-1">
              {course.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Register Button */}
      <div className="mt-10">
        <button className="px-6 py-3  text-white rounded-lg shadow-mdtransition-all duration-300" style={{backgroundColor:colors.activeTabBg}}>
          Register Now →
        </button>
      </div>
    </div>
  );
};

export default Page2;
