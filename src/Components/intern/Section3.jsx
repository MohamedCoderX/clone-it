import React from 'react';
import { Users, Download } from 'lucide-react';
import fs1 from "../../assets/course/fs.png";
import { IoIosArrowDroprightCircle } from "react-icons/io";

export default function Section3({data}) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">

   
      <nav className="flex items-center gap-6 text-gray-600 md:mb-10 text-sm font-semibold flex-wrap">
        <div className="flex items-center gap-6">
          <span>Why FSD</span>
          <span className="border-l border-gray-300 h-4"></span>
          <span>Learning Journey</span>
          <span className="border-l border-gray-300 h-4"></span>
          <span>Course Curriculum</span>
        </div>

        <div className="flex-grow"></div>
        <div className="items-center gap-6 hidden md:flex">
          <a
            href="/brochure.pdf"
            download
            className="flex items-center  font-semibold hover:underline" style={{color:data.color}}
          >
            Brochure
            <Download className="ml-1 w-4 h-4" style={{color:data.color}} />
          </a>
          <button className=" text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition" style={{background:data.color}}>
            Book Now
          </button>
        </div>
      </nav>


      <div className="flex flex-col md:flex-row items-center md:items-start gap-12">

  
        <div className="flex-1 max-w-xl">
          <div className="inline-flex items-center gap-4 mb-4">
            <div className=" p-3 rounded-lg " style={{backgroundColor:`${data.color}10`}}>
              <Users className="w-8 h-8" style={{color:data.color}}/>
            </div>
            <span className="bg-pink-100 text-blue-900 px-3 py-2 rounded-md text-sm font-semibold">
              Why Learn FSD?
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 leading-tight mb-6 text-center md:text-left">
           {data.title}
          </h2>

          <ul className="space-y-5 pt-3 text-gray-600 text-base">
            {data.features.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <IoIosArrowDroprightCircle className="text-white min-w-[20px] h-5 mt-1" style={{color:data.color}} />
                <p>{point}</p>
              </li>
            ))}
          </ul>
        </div>


        <div className="flex-1 w-full">
          <img
            src={fs1}
            alt="Full Stack Development"
            className="rounded-lg shadow-lg w-full max-w-full h-auto object-cover"
          />
        </div>
        <div className="flex items-center gap-6 md:hidden">
          <a
            href="/brochure.pdf"
            download
            className="flex items-center  font-semibold hover:underline" style={{color:data.color}}
          >
            Brochure
            <Download className="ml-1 w-4 h-4" style={{color:data.color}} />
          </a>
          <button className=" text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition" style={{background:data.color}}>
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
}