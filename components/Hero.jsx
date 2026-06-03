
// File: src/components/Hero.jsx

import React from "react";
import heroPlant from "../assets/hero-plant.png";

const Hero = () => {
  return (
    <section className="w-full bg-[#F5F5F5] py-6 lg:py-10">
      
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        
        <div className="relative overflow-hidden bg-[#FBFBFB] rounded-sm">
          
          <div className="grid lg:grid-cols-2 items-center gap-10 px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
            
            {/* Left Content */}
            <div className="z-10">
              
              <p className="uppercase tracking-[3px] text-xs sm:text-sm text-[#3D3D3D] mb-4 font-medium">
                Welcome to Greenshop
              </p>

              <h1 className="text-[42px] sm:text-[55px] lg:text-[70px] leading-tight lg:leading-[80px] font-extrabold text-[#3D3D3D]">
                LET'S MAKE A <br />
                BETTER{" "}
                <span className="text-[#46A358]">
                  PLANET
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-base leading-7 text-[#727272] max-w-xl">
                We are an online plant shop offering a wide range of cheap and
                trendy plants. Use our plants to create a unique Urban Jungle.
                Order your favorite plants!
              </p>

              <button className="mt-8 bg-[#46A358] hover:bg-green-600 text-white px-8 py-3 rounded-md font-semibold transition duration-300">
                SHOP NOW
              </button>
            </div>

            {/* Right Image */}
            <div className="relative flex justify-center lg:justify-end">
              
              {/* Main Plant */}
              <img
                src={heroPlant}
                alt="Plant"
                className="w-[280px] sm:w-[380px] lg:w-[500px] object-contain"
              />

              {/* Small Plant */}
              <img
                src={heroPlant}
                alt="Small Plant"
                className="absolute bottom-2 left-0 sm:left-10 w-20 sm:w-28 opacity-95"
              />
            </div>
          </div>

          {/* Slider Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#46A358]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9EBD9]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9EBD9]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
