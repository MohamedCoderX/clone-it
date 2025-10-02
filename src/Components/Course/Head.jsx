import React from "react";
import { Zap, ChevronDown } from "lucide-react";

import grid from "../../assets/Client/grid.png"; // still imported for image path

const Head = ({headData}) => {
  return (
    <div
      className="min-h-1/2 p-6 sm:p-10 lg:mx-20 mt-10 rounded-2xl flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${grid}), ${headData.background.gradient}`,
        backgroundSize: "cover, cover",
        backgroundPosition: "center, center",
      }}
    >
      <div className="relative max-w-5xl w-full text-center z-10">
        {/* Badge */}
        <div
          className="inline-flex items-center px-3 py-1.5 mb-8 rounded-xl font-bold shadow-lg text-xs sm:text-sm"
          style={{
            backgroundColor: headData.colors.badgeBg,
            color: headData.colors.badgeText,
          }}
        >
          <Zap className="w-4 h-4 mr-2" />
          {headData.badge}
        </div>

        {/* Title */}
        <h1
          className="text-2xl sm:text-3xl md:text-4xl font-poppins font-semibold mb-6 leading-tight tracking-tight"
          style={{ color: headData.colors.title }}
          dangerouslySetInnerHTML={{ __html: headData.title }}
        />

        {/* Description */}
        <p
          className="text-sm sm:text-lg mb-4 max-w-3xl mx-auto font-light opacity-90 px-4"
          style={{ color: headData.colors.desc }}
        >
          {headData.description}
        </p>

        {/* Tagline */}
        <p
          className="text-base sm:text-sm mb-4 font-medium"
          style={{ color: headData.colors.tagline }}
        >
         &quot;{headData.tagline}&quot;
        </p>

        {/* Features */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 mx-auto md:max-w-5xl  md:px-4">
          {headData.features.map((feature, i) => (
            <div
              key={i}
              className="flex items-center justify-start py-3 px-3 rounded-lg shadow-md transition duration-300 font-medium text-sm sm:text-base whitespace-nowrap"
              style={{
                backgroundColor: headData.colors.featureBg,
              }}
             
            >
              <Zap
                className="w-4 h-4 mr-2 flex-shrink-0"
                style={{ color: headData.colors.featureIcon }}
              />
              <span className=" text-white" >{feature}</span>
            </div>
          ))}
        </div>

        {/* Button */}
        <button
          className="flex items-center justify-center mx-auto px-6 sm:px-8 py-3 font-semibold rounded-lg shadow-xl transition duration-300 transform hover:scale-105 text-md sm:text-lg"
          style={{
            backgroundColor: headData.colors.buttonBg,
            color: headData.colors.buttonText,
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor =
              headData.colors.buttonHoverBg)
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor =
              headData.colors.buttonBg)
          }
        >
          {headData.buttonText}
          <ChevronDown className="w-5 h-5 ml-2" />
        </button>
      </div>
    </div>
  );
};

export default Head;
