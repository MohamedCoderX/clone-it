import { Cookie } from 'lucide-react';
import React from 'react';
import { FiArrowUpRight } from "react-icons/fi";

function Section6({color}) {
  return (
    <section className={`text-center py-12 px-4 sm:px-6 `} style={{background:color.color}}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between md:justify-center md:gap-40 text-white">
        
        <div className="text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-2xl md:text-3xl font-medium leading-snug">
            Learn the Skills, Build Your Career
            <br />
            <span className="text-2xl md:text-3xl font-medium">
              Your journey to a job-ready future starts here
            </span>
          </h2>
        </div>

        <div>
          <button className="bg-white  font-bold flex items-center justify-center gap-2 px-6 py-3 rounded-md hover:bg-gray-100 transition" style={{color:color.color}}>
            Download Brochure<FiArrowUpRight />
          </button>
        </div>
        
      </div>
    </section>
  );
}

export default Section6;