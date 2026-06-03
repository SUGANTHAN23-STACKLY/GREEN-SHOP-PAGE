
// File: src/components/Sidebar.jsx

import React from "react";

const categories = [
  ["House Plants", 33],
  ["Potter Plants", 12],
  ["Seeds", 65],
  ["Small Plants", 39],
  ["Big Plants", 23],
  ["Succulents", 17],
  ["Terrariums", 19],
  ["Gardening", 13],
  ["Accessories", 18],
];

const sizes = [
  ["Small", 119],
  ["Medium", 86],
  ["Large", 78],
];

const Sidebar = () => {
  return (
    <aside className="w-full bg-[#FBFBFB] p-8 rounded-sm">

      {/* Categories */}
      <div>
        <h2 className="text-2xl font-bold text-[#3D3D3D] mb-8">
          Categories
        </h2>

        <div className="space-y-5">

          {categories.map(([name, count], index) => (
            <div
              key={index}
              className={`flex items-center justify-between text-[15px] cursor-pointer transition duration-300 ${
                index === 0
                  ? "text-[#46A358] font-semibold"
                  : "text-[#3D3D3D] hover:text-[#46A358]"
              }`}
            >
              <span>{name}</span>

              <span>({count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mt-12">

        <h2 className="text-2xl font-bold text-[#3D3D3D] mb-8">
          Price Range
        </h2>

        {/* Range Bar */}
        <div className="relative h-[6px] bg-[#D7E9D7] rounded-full">

          <div className="absolute left-0 top-0 h-[6px] w-[75%] bg-[#46A358] rounded-full"></div>

          <div className="absolute top-1/2 left-0 w-5 h-5 bg-[#46A358] rounded-full border-4 border-white -translate-y-1/2"></div>

          <div className="absolute top-1/2 left-[75%] w-5 h-5 bg-[#46A358] rounded-full border-4 border-white -translate-y-1/2"></div>
        </div>

        {/* Price */}
        <p className="mt-6 text-[15px] text-[#3D3D3D]">
          Price:{" "}
          <span className="text-[#46A358] font-semibold">
            $39 - $1230
          </span>
        </p>

        {/* Filter Button */}
        <button className="mt-5 bg-[#46A358] hover:bg-green-600 text-white px-7 py-2.5 rounded-md font-medium transition duration-300">
          Filter
        </button>
      </div>

      {/* Size */}
      <div className="mt-12">

        <h2 className="text-2xl font-bold text-[#3D3D3D] mb-8">
          Size
        </h2>

        <div className="space-y-5">

          {sizes.map(([name, count], index) => (
            <div
              key={index}
              className="flex items-center justify-between text-[15px] text-[#3D3D3D]"
            >
              <span>{name}</span>

              <span>({count})</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
