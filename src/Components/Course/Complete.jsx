import React from 'react';
import { FaCertificate, FaProjectDiagram, FaTools, FaRedoAlt } from 'react-icons/fa';

const Complete = ({roless}) => {
  const icons = [FaCertificate, FaProjectDiagram, FaTools, FaRedoAlt];
  const titles = [
    <>Recognized<br />Certificate of <br />Completion</>,
    <>Portfolio of Real <br />Projects</>,
    <>Hands-On Tools and<br />Software Experience</>,
    <>Unlimited Revisit<br />(If Subscribed)</>,
  ];

  return (
    <div className="max-w-6xl mx-auto my-16 p-6 rounded-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-3 text-center">
        What Happens After You Complete the Course?
      </h2>
      <p className="text-center text-gray-500 mb-10 mx-auto">
        Completing a Skillryt course isn’t just a personal achievement—it’s the launchpad for your professional growth. We <br />make sure the journey doesn’t stop once the modules end.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-10">
        {icons.map((Icon, idx) => (
          <>
          
          <div
            key={idx}
            className="rounded-lg flex flex-col items-start space-y-3 border-1 px-3 py-4 relative"
            style={{ borderColor: roless.color, borderWidth: '2px' }}
          >
            <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, #f1f5f9 1px, transparent 1px),
              linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 80% 50% at 100% 0%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 50% at 100% 0%, black 40%, transparent 100%)",
          }}
        />
            <Icon className="w-8 h-8 " style={{color:roless.color}} />
            <div className="flex flex-row items-stretch w-full  rounded-md p-3">
              <div className="border-l-2  h-25 mr-3" style={{color:roless.color}}></div>
              <h3 className="font-bold  text-lg mt-3" style={{color:roless.color}}>{titles[idx]}</h3>
            </div>
          </div>
          </>
        ))}
      </div>
    </div>
  );
};

export default Complete;