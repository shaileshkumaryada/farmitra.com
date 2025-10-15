import React from 'react';
import { LuMilk } from "react-icons/lu";
import { GiMachineGun, GiChipsBag } from "react-icons/gi";
import { FaCloud } from "react-icons/fa";
import { TbTruckDelivery } from "react-icons/tb";
import { LiaKhandaSolid } from "react-icons/lia";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';




const features = [
  {
    title: "New product development",
    icon: <LuMilk />,
  },
  {
    title: "Custom Sortex",
    icon: <GiMachineGun />,
  },
  {
    title: "Carbon-efficient supply chain",
    icon: <FaCloud />,
  },
  {
    title: "Traceable supply chain",
    icon: <TbTruckDelivery />,
  },
  {
    title: "AI powered Quality Checks",
    icon: <LiaKhandaSolid />,
  },
  {
    title: "Branding and packaging solutions",
    icon: <GiChipsBag />,
  },
];

const stats = [
  {
    value: "80+",
    label: "Commodities",
  },
  {
    value: "4.5M+",
    label: "Farmers",
  },
  {
    value: "40+",
    label: "Food processing units",
  },
];

const StatsSection = () => {
  useEffect(() => {
  AOS.init({
    duration: 6000,
    easing: 'ease-out-cubic',
    once: true, // animation occurs only once
  });
}, []);
  return (
    <div className="bg-[#fef3c7] text-[#003320] py-16">
      
      {/* Features Section */}
      <div className="bg-[#0f3d3e] text-white rounded-bl-4xl rounded-tr-4xl p-4 lg:p-10 gap-4 flex flex-wrap justify-between text-center mx-auto max-w-5xl">

        {features.map((feature, idx) => (
          
            <div key={idx} className="flex-1 min-w-[120px] flex flex-col items-center justify-center text-center">

            <div className="text-6xl mb-2 text-[#facc15] mx-auto ">
              {feature.icon}
            </div>
            <p className="text-sm">{feature.title}</p>
          </div>
        ))}
      </div>

      {/* Description Section */}
      <div className="text-center mt-12 px-6 max-w-4xl mx-auto text-lg leading-relaxed text-[#1f3b3a]">
        We provide digital infrastructure, market linkages, and financial capital to our vast network
        of food producers, processors, and enterprises. This enables us to build supply chains that are resilient,
        reliable, and rewarding for humanity.
      </div>

      {/* Stats Section */}
      <div
  className="flex flex-col md:flex-row justify-around text-center mt-12 px-4 bg-white max-w-6xl mx-auto rounded-xl shadow-xl p-8"
  data-aos="flip-left"     // or flip-right
  data-aos-easing="ease-out-cubic"
  data-aos-duration="1500"
>

        {stats.map((item, idx) => (
          <div
            key={idx}
            className={`mb-8 md:mb-0 ${idx === 1 ? 'md:border-l md:border-r px-8 border-gray-400' : ''}`}
          >
            <h3 className="text-5xl font-bold text-green-900">{item.value}</h3>
            <p className="text-brown-700 mt-2 text-xl">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsSection;
