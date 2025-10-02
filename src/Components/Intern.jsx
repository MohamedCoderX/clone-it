import React from 'react'
import cert1 from "../assets/Home/intern.png";
import cert2 from "../assets/Home/Group.png";
import cert3 from "../assets/Home/group2.png";
import cert4 from "../assets/Home/group3.png";
import cert5 from "../assets/Home/group4.png";
import cert6 from "../assets/Home/group5.png";
import { BsDatabaseFillGear } from "react-icons/bs";
import { LuDatabaseBackup } from "react-icons/lu";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Link } from 'react-router';

function Intern() {
  const certificates = [
    { icon: cert2, title: 'Frontend Developer' },
    { icon: cert3, title: 'Backend Development' },
    { icon:cert6,title: 'DevOps' },
    { icon:cert5,title: 'Fullstack Developer' },
    { icon:cert4,title: 'UI/UX Design' },
  ];

  return (
    <section className='bg-gradient-to-br from-[#ff08d6] to-[#033dd0] md:m-15 mx-5 rounded-3xl p-6 md:p-10'>
      <div className='flex flex-col md:flex-row gap-6'>
        <img
          src={cert1}
          alt="Internship"
          className='h-32 w-32 md:h-36 md:w-36 bg-[#001b5f] rounded-xl p-5 mx-auto md:mx-0'
        />
        <div className='space-y-2 text-center md:text-left'>
          <p className='bg-[#001b5f] text-white font-medium w-fit mx-auto md:mx-0 rounded-lg px-4 py-2 text-sm'>
            Intern while you learn!
          </p>
          <h1 className='font-bold text-2xl md:text-4xl text-white'>
            Hands-On Internship with Industry Projects
          </h1>
          <p className='text-gray-300 tracking-wider text-sm md:text-base'>
            Jump-start your career with an immersive internship! You'll gain early entry into real<br />
            workplaces, collaborate with experienced professionals on actual client projects, and get<br />
            hands-on experience through intensive training programs—all while you're still learning.
          </p>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-16 gap-10'>
        {certificates.map((co, index) => (
          <div key={index} className='rounded-xl p-4 w-full bg-[#001b5f]'>
            {co.icon && <img src={co.icon} className='w-10 h-10'/>}
            <p className='mt-3 text-lg font-bold text-white'>{co.title}</p>
          </div>
        ))}
      </div>

      <div className='flex flex-col sm:flex-row justify-center md:justify-start mt-10 gap-6'>
        <div className='flex items-center gap-2 bg-white text-[#001b5f] font-bold rounded-xl px-6 py-2'>
          <IoIosArrowRoundForward className='text-[#001b5f]' />
          <Link to='/Course-1'>Register</Link>
        </div>
        <div className='flex items-center gap-2 bg-transparent font-bold border border-white text-white rounded-xl px-6 py-2'>
          <IoIosArrowRoundForward />
          <a>Explore</a>
        </div>
      </div>
    </section>
  );
}

export default Intern;
