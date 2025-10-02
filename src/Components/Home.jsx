import React from 'react'
import img from "../assets/Herosection-Grid.png"
import icon from "../assets/icon.png"
import iconpink from "../assets/icon-pink.png"
import iconyellow from "../assets/icon-yellow.png"

const Home = () => {
  return (
    <div 
      className="bg-contain bg-no-repeat bg-[center_top_80%] flex flex-col items-center justify-center text-center px-4 relative"
      style={{ backgroundImage: `url(${img})` }}
    >
      {/* Floating Avatars */}
      <div className=" md:block hidden absolute bottom-0 right-70 top-100 floatY max-sm:right-10 max-sm:top-auto max-sm:bottom-20">
        <img src={icon} alt="icon" className="w-6" />
        <p className="text-sm relative left-3 -top-2 bg-white border border-blue-300 rounded-lg p-1 shadow-[inset_0_4px_6px_rgba(0,0,255,0.15)]">
          Tamilvalavan
        </p>
      </div>

      <div className="md:block hidden  absolute bottom-0 left-70 top-100 floatX max-sm:left-10 max-sm:top-auto max-sm:bottom-24">
        <img src={icon} alt="icon" className="w-6 scale-x-[-1] relative left-16" />
        <p className="text-sm relative left-3 -top-2 bg-white border border-blue-300 rounded-lg p-1 shadow-[inset_0_4px_6px_rgba(0,0,255,0.15)]">
          Ibrahim
        </p>
      </div>

      <div className="md:block hidden  absolute top-20 right-60 floatY max-sm:top-10 max-sm:right-10">
        <img src={iconpink} alt="icon" className="w-6 relative top-9" />
        <p className="text-sm relative left-3 -top-2 bg-white border border-blue-300 rounded-lg p-1 shadow-[inset_0_4px_6px_rgba(0,0,255,0.15)]">
          Surya
        </p>
      </div>

      <div className="md:block hidden  absolute top-20 left-60 floatXY max-sm:top-10 max-sm:left-10">
        <img src={iconyellow} alt="icon" className="w-6 relative top-9 left-11" />
        <p className="text-sm relative left-3 -top-2 bg-white border border-blue-300 rounded-lg p-1 shadow-[inset_0_4px_6px_rgba(0,0,255,0.15)]">
          Levin
        </p>
      </div>

      <div className="md:block hidden  absolute top-20 floatY max-sm:top-4 max-sm:left-1/2 max-sm:-translate-x-1/2">
        <img src={icon} alt="icon" className="w-6 transform scale-y-[-1] relative top-9" />
        <p className="text-sm relative left-3 -top-2 bg-white border border-blue-300 rounded-lg p-1 shadow-[inset_0_4px_6px_rgba(0,0,255,0.15)]">
          Subha
        </p>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center mx-auto md:pt-40 md:pb-30  max-sm:py-10">
        <div className="bg-white shadow-2xl rounded-4xl p-3 mb-4 text-sm font-semibold max-sm:text-xs">
          Dream Bug. Skill hard. Land Your Future.
        </div>
        <h1 className="text-gray-900 text-5xl font-semibold mb-6 text-center leading-[3.5rem] max-sm:text-2xl max-sm:leading-8">
          Industry-grade programs. Hands- <br className="max-sm:hidden" /> on learning.{" "}
          <span className="text-green-800">
            Certifications that <br className="max-sm:hidden" /> open doors.
          </span>
        </h1>
        <h2 className="text-gray-500 mb-6 max-sm:text-sm">
          Begin your journey toward your ideal tech career, today.
        </h2>
        <button className="bg-blue-950 text-white p-4 rounded-2xl max-sm:p-2 max-sm:text-sm">
          Begin Your Journey With Us
        </button>
      </div>
    </div>
  )
}

export default Home
