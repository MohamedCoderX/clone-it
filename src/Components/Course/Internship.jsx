import React from "react";
import * as HiIcons from "react-icons/hi";
import * as FaIcons from "react-icons/fa";
import * as IoIcons from "react-icons/io5";
import * as MdIcons from "react-icons/md";

const iconLibraries = {
  hi: HiIcons,
  fa: FaIcons,
  io: IoIcons,
  md: MdIcons,
};

export default function 
Internship({ featuresData }) {
  return (
    <div className="bg-gray-50 font-sans text-gray-800">
      <div className="mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-20">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-normal text-gray-900">
            Why is Skill Refill Intensive Program the best path to an internship?
          </h1>
          <p className="mt-4 sm:mt-6 text-lg sm:text-xl text-gray-600">
            Well, let me break it down for you... without the corporate yawn-fest.
          </p>
        </div>

        {/* Features Grid */}
        <div className="flex flex-wrap md:flex-row flex-col items-center gap-8 justify-center mt-9">
          {featuresData.map((feature, index) => {
            const { lib, name } = feature.icon;
            const Library = iconLibraries[lib] || HiIcons; // fallback
            const IconComponent = Library[name] || HiIcons.HiOutlineClipboardList; // fallback icon

            return (
              <div
                key={index}
                className="relative overflow-hidden bg-white h-80 p-6 sm:p-8
                           md:w-1/4 w-full rounded-2xl border border-gray-100
                           shadow-sm transition-all hover:shadow-lg hover:-translate-y-1"
              >
                {/* Grid background */}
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

                {/* Content */}
                <div className="relative z-10">
                <div
  className="flex items-center justify-center h-14 w-14 rounded-full"
  style={{ backgroundColor: feature.color/20 || `${feature.color}20` }} // 20 = light transparency
>
                    <IconComponent size={28} style={{ color: feature.color || "#7c3aed" }} />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
