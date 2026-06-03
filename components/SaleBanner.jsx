
// File: src/components/SaleBanner.jsx

import React from "react";

import salePlant from "../assets/sale-plant.png";

const SaleBanner = () => {
  return (
    <section className="w-full bg-[#FBFBFB] overflow-hidden">

      <div className="flex justify-center items-center p-6">

        {/* Plant Image */}
        <img
          src={salePlant}
          alt="Sale Plant"
          className="w-[240px] sm:w-[300px] lg:w-[340px] object-contain"
        />
      </div>
    </section>
  );
};

export default SaleBanner;
