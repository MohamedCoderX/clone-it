
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCourses, setShowCourses] = useState(false);
  const navigate = useNavigate();

  const courses = [
    { name: "Front End Development", path: "/frontend" },
    { name: "Back End Development", path: "/backend" },
    { name: "Full Stack Development", path: "/fullstack" },
    { name: "UI/UX Design", path: "/courses/uiux" },
    { name: "Digital Marketing with AI", path: "/courses/marketing-ai" },
    { name: "Data Science", path: "/courses/datascience" },
    { name: "Data Engineering", path: "/courses/dataengineering" },
    { name: "MERN Stack Development", path: "/courses/mern" },
    { name: "Artificial Intelligence", path: "/courses/ai" },
    { name: "DevOps", path: "/courses/devops" },
  ];

  return (
    <div className="flex justify-between items-center px-10 py-6 bg-white relative">
      {/* Logo */}
      <div onClick={() => navigate("/")} className="cursor-pointer">
        <h1 className="text-xl font-bold">LOGO</h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-10 text-sm relative">
        <p onClick={() => navigate("/explore")} className="cursor-pointer transition">Explore</p>
        <p onClick={() => navigate("/about")} className="cursor-pointer transition">About Us</p>

        {/* Courses with hover dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setShowCourses(true)}
          onMouseLeave={() => setShowCourses(false)}
        >
          <p className="cursor-pointer transition">Courses ▾</p>

          {showCourses && (
            <div className="absolute top-4 right-10 bg-white rounded-2xl shadow-xl p-6 w-72 z-50">
              <h3 className="text-sm text-gray-500 mb-4">Course Menu</h3>
              <div className="flex flex-col gap-4 text-center">
                {courses.map((course, idx) => (
                  <p
                    key={idx}
                    onClick={() => navigate(course.path)}
                    className="text-gray-800 hover:text-blue-600 transition cursor-pointer"
                  >
                    {course.name}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        <p onClick={() => navigate("/contact")} className="cursor-pointer transition">Contact Us</p>
      </div>

      {/* Mobile Hamburger Menu */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-md flex flex-col items-center gap-6 py-6 md:hidden z-50">
          <p onClick={() => navigate("/explore")} className="cursor-pointer hover:text-blue-600 transition">Explore</p>
          <p onClick={() => navigate("/about")} className="cursor-pointer hover:text-blue-600 transition">About Us</p>

          <div className="flex flex-col gap-4">
            <p className="font-semibold">Courses</p>
            {courses.map((course, idx) => (
              <Link
                key={idx}
                to={course.path}
                className="text-gray-700 hover:text-blue-600 transition cursor-pointer"
              >
                {course.name}
              </Link>
            ))}
          </div>

          <p onClick={() => navigate("/contact")} className="cursor-pointer hover:text-blue-600 transition">Contact Us</p>
        </div>
      )}
    </div>
  );
};

export default Nav;
