
// File: src/components/PlantPromo.jsx

import React from "react";

import leftPlant from "../assets/image5.png";
import rightPlant from "../assets/image3.png";

const PlantPromo = () => {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-10 py-16">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Card 1 */}
        <div className="relative bg-[#FBFBFB] flex flex-col md:flex-row items-center justify-between px-8 py-8 overflow-hidden">

          {/* Circle Decoration */}
          <div className="absolute -bottom-28 -left-20 w-[220px] h-[220px] border-4 border-[#46A358]/30 rounded-full"></div>

          {/* Plant Image */}
          <div className="relative z-10">
            <img
              src={leftPlant}
              alt="Summer Cactus"
              className="w-[250px] object-contain"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center md:text-right max-w-sm">

            <h2 className="text-[30px] leading-[40px] font-extrabold uppercase text-[#3D3D3D]">
              Summer Cactus <br />
              & Succulents
            </h2>

            <p className="text-[#727272] text-lg leading-9 mt-5">
              We are an online plant shop offering a wide range of cheap and trendy plants
            </p>

            <button className="mt-8 bg-[#46A358] hover:bg-green-600 text-white px-8 py-3 rounded-md text-xl font-medium transition duration-300">
              Find More →
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative bg-[#FBFBFB] flex flex-col md:flex-row items-center justify-between px-8 py-8 overflow-hidden">

          {/* Circle Decoration */}
          <div className="absolute -bottom-28 -left-20 w-[220px] h-[220px] border-4 border-[#46A358]/30 rounded-full"></div>

          {/* Plant Image */}
          <div className="relative z-10">
            <img
              src={rightPlant}
              alt="Styling Trends"
              className="w-[250px] object-contain"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center md:text-right max-w-sm">

            <h2 className="text-[30px] leading-[40px] font-extrabold uppercase text-[#3D3D3D]">
              Styling Trends <br />
              & Much More
            </h2>

            <p className="text-[#727272] text-lg leading-9 mt-5">
              We are an online plant shop offering a wide range of cheap and trendy plants
            </p>

            <button className="mt-8 bg-[#46A358] hover:bg-green-600 text-white px-8 py-3 rounded-md text-xl font-medium transition duration-300">
              Find More →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantPromo;
