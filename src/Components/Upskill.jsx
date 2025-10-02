import React from 'react';
import cert1 from "../assets/Home/vector1.png";
import cert2 from "../assets/Home/skill1.png";
import cert3 from "../assets/Home/skill2.png";
import cert4 from "../assets/Home/skill3.png";
import cert5 from "../assets/Home/skill4.png";
import cert6 from "../assets/Home/skill5.png";
import cert7 from "../assets/Home/skill6.png";
import cert8 from "../assets/Home/skill7.png";
import cert9 from "../assets/Home/skill8.png";
import cert10 from "../assets/Home/skill9.png";
import { IoIosArrowRoundForward } from "react-icons/io";

import { Link } from 'react-router';
function Upskill() {
  const certificates = [
    { icon:cert2, title: 'Data Engineering' },
    { icon:cert3 , title: 'Data Science' },
    { icon:cert4 ,  title: 'DevOps' },
    {  icon:cert5 , title: 'Data Analytics' },
    {  icon:cert6 , title: 'Artificial Intelligence' },
    {  icon:cert7 , title: 'MERN Stack with UI/UX' },
    {  icon:cert8 , title: 'Digital Marketing with AI' },
    {  icon:cert9 , title: 'Business Analytics' },
    {  icon:cert10 , title: 'Banking & Financial Services' },
  ];

  return (
    <section className='bg-gradient-to-br from-[#006214] to-[#7d3838] mt-5 md:m-15 mx-5  rounded-3xl p-6  md:p-16'>
      <div className='flex flex-col md:flex-row gap-6'>
        <img
          src={cert1}
          alt="Upskill"
          className='h-32 w-32 md:h-36 md:w-36 bg-[#00971e] rounded-xl p-5 mx-auto md:mx-0'
        />
        <div className='space-y-2 text-center md:text-left'>
          <p className='bg-[#00971e] text-white font-medium w-fit mx-auto md:mx-0 rounded-lg px-4 py-2 text-sm'>
            Upskill with a guide!
          </p>
          <h1 className='font-bold text-2xl md:text-4xl text-white'>
            Advanced Professional Certification Program
          </h1>
          <p className='text-gray-300 tracking-wider text-sm md:text-base'>
            Sharpen your skills and advance your career with job-ready certification programs<br />
            built for today's competitive world.
          </p>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-16 gap-10'>
        {certificates.map((co, index) => (
          <div key={index} className='rounded-xl p-5 w-full bg-[#00971e]'>
             {co.icon && <img src={co.icon} className='w-10 h-10'/>}
            <p className='mt-3 text-lg font-bold text-white'>{co.title}</p>
          </div>
        ))}
      </div>

      <div className='flex flex-col sm:flex-row justify-center md:justify-start mt-10 gap-6'>
        <div className='flex items-center gap-2 bg-white font-bold text-[#00971e] rounded-xl px-6 py-2'>
          <IoIosArrowRoundForward />
          <Link to='/Course-3'>Register</Link>
        </div>
        <div className='flex items-center gap-2 bg-transparent border border-white text-white rounded-xl px-6 py-2'>
          <IoIosArrowRoundForward /><a>Explore</a>
        </div>
      </div>
    </section>
  );
}

export default Upskill;
