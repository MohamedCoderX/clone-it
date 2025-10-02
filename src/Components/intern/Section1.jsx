import React from 'react';
import { CalendarClock, Laptop2, BadgeCheck, ArrowRight, Download } from 'lucide-react';

import meta from '../../assets/course/META.png';
import ibm from '../../assets/course/IBM.png';
import google from '../../assets/course/GOOGLE.png';
import FE1 from '../../assets/course/fullstack.jpg';



const logos = [
  { component: ibm , name: 'IBM' },
  { component: google, name: 'Google' },
  { component: meta, name: 'Meta' },
];
const iconList = [CalendarClock, Laptop2, BadgeCheck];


const Section1 = ({section1Data}) => {
  return (
    <div className="bg-white font-sans text-gray-800 flex items-center justify-center p-4">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="text-center lg:text-left">
            <h1 className="md:text-4xl text-2xl font-semibold text-gray-900 leading-tight">
              {section1Data.heading}
            </h1>
            <p className="mt-6 text-md text-gray-600">
              {section1Data.description}
            </p>

            <ul className="mt-8 space-y-4">
              {section1Data.features.map((feature, index) => {
                const Icon = iconList[index];
                return (
                  <li key={index} className="flex md:items-start items-center md:justify-start justify-center  gap-3">
                    <Icon size={20} style={{color:feature.color}} />
                    <span className="text-gray-700 font-medium md:text-center text-left">{feature.text}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 grid grid-cols-3 max-w-2xl gap-4 items-center">
              {logos.map((logo, index) => (
                <img
                  key={index}
                  src={logo.component}
                  alt={logo.name}
                  className="flex justify-center items-center md:py-3 md:px-10 bg-white border border-gray-200 rounded-lg md:h-20"
                />
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="flex items-center justify-center gap-2 px-8 py-3 font-semibold text-white rounded-lg shadow-lg hover:scale-105 transition-transform duration-300" style={{background:section1Data.features[0].color}}>
                <ArrowRight size={20} />
                {section1Data.buttons.applyNow}
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-3 font-semibold text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <Download size={20} style={{color:section1Data.features[0].color}} />
                {section1Data.buttons.downloadBrochure}
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex items-center justify-center">
            <img 
              src={FE1} 
              alt="3D Illustration of a character holding a laptop" 
              className="w-full h-auto max-w-md lg:max-w-full rounded-lg"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Section1;
