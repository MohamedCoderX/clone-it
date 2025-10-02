import React from 'react';
import cert1 from "../assets/Home/cer.png";
import cert2 from "../assets/Home/online1.png";
import cert3 from "../assets/Home/online2.png";
import cert4 from "../assets/Home/online3.png";
import cert5 from "../assets/Home/online4.png";
import cert6 from "../assets/Home/online5.png";
import cert7 from "../assets/Home/online6.png";
import cert8 from "../assets/Home/online7.png";
import { Link } from 'react-router';
import { IoIosArrowRoundForward } from "react-icons/io";

function Online() {
  const certificates = [
    { icon: cert2, title: 'MERN Stack Development' },
    { icon:cert3 ,title: 'Front End Development' },
    {icon:cert4,  title: 'Software Testing' },
    { icon:cert5, title: 'Linux' },
    { icon:cert6, title: 'UI/UX' },
    { icon:cert7, title: 'MERN Stack with UI/UX' },
    { icon:cert8, title: 'Digital Marketing with AI' },
  ];

  return (
    <section className='bg-gradient-to-br from-[#ff8809] to-[#9a2700] mt-5 md:m-15 mx-5  rounded-3xl p-6 md:p-10'>
      <div className='flex flex-col md:flex-row gap-6'>
        <img
          src={cert1}
          alt="Online Course"
          className='h-32 w-32 md:h-36 md:w-36 bg-red-700 rounded-xl p-5 mx-auto md:mx-0'
        />
        <div className='space-y-2 text-center md:text-left'>
          <p className='bg-red-700 text-white font-medium w-fit mx-auto md:mx-0 rounded-lg px-4 py-2 text-sm'>
            Online Crash Course
          </p>
          <h1 className='font-bold text-2xl md:text-4xl text-white'>
            Online Professional Certification Program
          </h1>
          <p className='text-gray-300 tracking-wider text-sm md:text-base'>
            Upskill your career and learn practical skills with flexible, online professional <br />
            certification programs you can complete anytime, anywhere.
          </p>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-16 gap-10'>
        {certificates.map((co, index) => (
          <div key={index} className='rounded-xl p-5 w-full bg-red-700'>
                {co.icon && <img src={co.icon} className='w-10 h-10'/>}
            <p className='mt-3 text-lg font-bold text-white'>{co.title}</p>
          </div>
        ))}
      </div>

      <div className='flex flex-col sm:flex-row justify-center md:justify-start mt-10 gap-6'>
        <div className='flex items-center gap-2 bg-white font-bold text-red-700 rounded-xl px-6 py-2'>
          <IoIosArrowRoundForward /><Link to='/Course-2'>Register</Link>
        </div>
        <div className='flex items-center gap-2 bg-transparent border border-white text-white rounded-xl px-6 py-2'>
          <IoIosArrowRoundForward /><a>Explore</a>
        </div>
      </div>
    </section>
  );
}

export default Online;
