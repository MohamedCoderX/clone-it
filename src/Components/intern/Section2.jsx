import React from "react";
import { UserPen } from 'lucide-react';
import { PanelTopClose } from 'lucide-react';
import { Recycle } from "phosphor-react";




// Map library string → actual icon set

const features = [
    {
      title: "Self-Guided Practice",
      icon: <UserPen/>,
      description:
        "Ready to put your skills to the test? With Skill Refill, you can maintain your momentum through structured self-practice. Take mock tests, build mini-projects, and tackle fun challenges whenever you want on our learning platform.",
    },
    {
      title: "Look Over The Shoulder",
      icon: <Recycle size={26}/>,
      description:
        "Gain valuable experience by working alongside industry professionals on live projects. You'll get a unique opportunity to see how real teams collaborate and solve real-world problems in real time.",
    },
    {
      title: "Active Industry Internship",
      icon: < PanelTopClose/>,
      description:
        "This internship provides the unique opportunity to work on live projects, giving you valuable real-client experience that will significantly enhance your resume.",
    },
  ];


export default function Section2({featuresData}) {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900">
          Intensive Training + Industry Internship in One Course
        </h2>
        <p className="mt-4 md:text-lg  text-gray-600">
          Skill Refill internship program offers what a future in tech really needs —<br />
          expert-led learning, real project work, and industry exposure from day one.
        </p>
      </div>

      <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-3 max-w-6xl mx-auto">
        {features.map((feature, index) => {

          return (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 text-left hover:shadow-3xl border border-gray-200 transition duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full  text-xl mb-4 p-2 " style={{color:"#ffff",background:`${featuresData.color}`}}>
              {feature.icon}
            </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}



