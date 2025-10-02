import {
  FaRegFileAlt, FaPencilAlt, FaHtml5, FaCss3Alt, FaChevronRight
} from "react-icons/fa";
import { BsBootstrap } from "react-icons/bs";
import { SiJavascript, SiReact } from "react-icons/si";



// Map JSON "lib" → actual imports
const iconMap = {
  fa: { FaRegFileAlt, FaPencilAlt, FaHtml5, FaCss3Alt, FaChevronRight },
  bs: { BsBootstrap },
  si: { SiJavascript, SiReact }
};

const Section5 = ({modulesData}) => (
  <section className="bg-white text-gray-800 py-8 px-2">
    <div className="max-w-6xl mx-auto">
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-3">
        <div className="flex flex-col items-center">
          <span className="rounded-xl p-5 flex items-center justify-center" style={{background:`${modulesData[0].color}10 `}}>
            <FaRegFileAlt size={32} color={modulesData[0].color} />
          </span>
        </div>
        <div>
          <span
            className=" font-semibold text-xs inline-block mb-2 tracking-wide" style={{color:modulesData[0].color}}
          >
            Industry-approved Curriculum
          </span>
          <h2 className="text-2xl md:text-4xl font-semibold text-gray-800 leading-tight">
            Course Modules - {modulesData[0].Name}
          </h2>
        </div>
      </div>

      {/* MODULE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
        {modulesData.map((mod) => {
          const IconComponent = iconMap[mod.icon.lib][mod.icon.name];
          return (
            <div
              key={mod.label}
              className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm flex flex-col h-full"
            >
              <div className="flex justify-between items-center mb-4 border-b border-dotted border-gray-600 pb-3">
                <span className="text-lg font-semibold " style={{color:mod.color}}>{mod.label}</span>
                <span className="bg-gray-100 rounded-lg p-2">
                  <IconComponent size={24} color={mod.icon.color} />
                </span>
              </div>
              <div className="flex items-start gap-3 mt-4">
                <span
                  className="flex items-center justify-center rounded-full "
                  style={{ width: "22px", height: "22px", marginTop: 2 }}
                >
                  <FaChevronRight size={14} className="" style={{color:mod.icon.color}} />
                </span>
                <p className="text-gray-800 leading-relaxed text-[16px] font-normal font-poppins">
                  {mod.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Section5;
