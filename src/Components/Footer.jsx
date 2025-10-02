import React from "react";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaYoutube, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-white py-10 px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      
        <div className="ml-2 md:ml-15">
          <h1 className="text-4xl font-extrabold mb-4">Skill Refill</h1>
          <h2 className="text-lg font-bold mb-2">
            Skill Refill - Upskill. Get Certified. Build Your Career.
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Skill Refill is your trusted partner in career-focused learning, offering flexible
            and industry-ready programs designed for students, professionals, and career switchers.
          </p>

          <div className="flex space-x-6">
            <a href="#" className="hover:text-gray-500">
              <FaLinkedinIn className="text-gray-700 text-2xl" />
            </a>
            <a href="#" className="hover:text-gray-500">
              <FaInstagram className="text-gray-700 text-2xl" />
            </a>
            <a href="#" className="hover:text-gray-500">
              <FaFacebookF className="text-gray-700 text-2xl" />
            </a>
            <a href="#" className="hover:text-gray-500">
              <FaYoutube className="text-gray-700 text-2xl" />
            </a>
          </div>
        </div>

     
        <div className="mt-6 md:mt-0 md:ml-70">
         
          <div className="mb-6">
            <div className="flex items-center space-x-3">
              <div className="bg-red-100 p-3 rounded-full">
                <FaPhoneAlt className="text-red-500 text-lg" />
              </div>
              <p className="font-semibold">Contact Number:</p>
            </div>
            <p className="ml-14 text-gray-600">9677301555</p>
          </div>

          
          <div>
            <div className="flex items-center space-x-3">
              <div className="bg-red-100 p-3 rounded-full">
                <MdEmail className="text-red-500 text-lg" />
              </div>
              <p className="font-semibold">Email:</p>
            </div>
            <p className="ml-14 text-gray-600">info.kgisl@skillryt.com</p>
          </div>
        </div>
      </div>

   
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16 md:ml-15">
       
        <div className="p-6 rounded-lg border border-gray-300 border-b-0 pb-6">
          <h3 className="font-bold mb-4 text-xl">Trending Course</h3>
          <div className="grid grid-cols-2 gap-y-2 text-gray-700">
            {[
              "Front End Development",
              "UI/UX Design",
              "Back End Development",
              "Linux",
              "Full Stack Development",
              "Artificial Intelligence",
              "MERN Stack Development",
              "DevOps",
              "Digital Marketing with AI",
              "",
              "Software Testing",
              "",
              "Data Science",
              "",
              "Data Engineering",
            ].map((item, index) => (
              <p
                key={index}
                className="hover:border-b-2 hover:border-black transition duration-300 inline-block cursor-pointer"
              >
                {item}
              </p>
            ))}
          </div>
        </div>

       
        <div className="pb-6 mt-5">
          <h3 className="font-bold mb-4 text-xl">Explore Our Program</h3>
          <div className="space-y-4">
            <div>
              <p className="font-semibold mb-1 inline-block hover:border-b-2 hover:border-black cursor-pointer">
                Internship
              </p>
              <p className="text-gray-700">Hands-On Internship with Industry Project</p>
            </div>
            <div>
              <p className="font-semibold mb-1 inline-block hover:border-b-2 hover:border-black cursor-pointer">
                Instructor-led
              </p>
              <p className="text-gray-700">Advanced Certification Courses</p>
            </div>
            <div>
              <p className="font-semibold mb-1 inline-block hover:border-b-2 hover:border-black cursor-pointer">
                Self-paced
              </p>
              <p className="text-gray-700">Online Professional Certification Courses</p>
            </div>
          </div>
        </div>

       
        <div className="pb-6 mt-5">
          <h3 className="font-bold mb-4 text-lg">Quick Links</h3>
          <ul className="space-y-2 text-gray-700">
            {["Home", "About Us", "Contact Us"].map((link, index) => (
              <li
                key={index}
                className="cursor-pointer px-3 py-2 rounded-md transition duration-300 hover:bg-blue-50"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;