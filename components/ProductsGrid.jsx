import React from "react";

import image1 from "../assets/image1.png";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image6 from "../assets/image6.png";
import image7 from "../assets/image7.png";
import image8 from "../assets/image8.jpg";
import image9 from "../assets/image9.png";

const products = [
  { id: 1, image: image1, name: "Barberton Daisy", price: 119 },
  { id: 2, image: image2, name: "Angel Wing Begonia", price: 169 },
  {
    id: 3,
    image: image3,
    name: "African Violet",
    price: 199,
    oldPrice: 229,
    sale: "13% OFF",
  },
  { id: 4, image: image4, name: "Beach Spider Lily", price: 129 },
  { id: 5, image: image5, name: "Blushing Bromeliad", price: 139 },
  { id: 6, image: image6, name: "Aluminum Plant", price: 179 },
  { id: 7, image: image7, name: "Bird's Nest Fern", price: 99 },
  { id: 8, image: image8, name: "Broadleaf Lady Palm", price: 59 },
  { id: 9, image: image9, name: "Chinese Evergreen", price: 39 },
];

const ProductsGrid = ({ onProductClick }) => {
  return (
    <section className="flex-1">

      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

        <div className="flex flex-wrap items-center gap-8">
          <button className="text-[#46A358] font-semibold border-b-2 border-[#46A358] pb-1">
            All Plants
          </button>

          <button className="text-[#3D3D3D] hover:text-[#46A358]">
            New Arrivals
          </button>

          <button className="text-[#3D3D3D] hover:text-[#46A358]">
            Sale
          </button>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#3D3D3D]">
          <span>Sort by:</span>

          <select className="outline-none bg-transparent font-medium">
            <option>Default Sorting</option>
            <option>Newest</option>
            <option>Price Low To High</option>
            <option>Price High To Low</option>
          </select>
        </div>

      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">

        {products.map((product) => (
          <div
            key={product.id}
            className="group cursor-pointer"
            onClick={() => onProductClick(product)}
          >

            <div className="relative bg-[#FBFBFB] overflow-hidden transition-all duration-300 hover:shadow-lg">

              <div className="absolute top-0 left-0 w-full h-[3px] bg-transparent group-hover:bg-[#46A358] transition-all duration-300"></div>

              {product.sale && (
                <span className="absolute top-4 left-4 bg-[#46A358] text-white text-xs font-medium px-3 py-1 z-10">
                  {product.sale}
                </span>
              )}

              <div className="flex items-center justify-center h-[320px] p-6">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />

              </div>

              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">

                <div className="flex items-center gap-3 bg-white shadow-lg rounded-md px-4 py-2">

                  <button
                    type="button"
                    onClick={(e) => e.stopPropagation()}
                    className="text-lg hover:text-[#46A358]"
                  >
                    🛒
                  </button>

                  <button
                    type="button"
                    onClick={(e) => e.stopPropagation()}
                    className="text-lg hover:text-[#46A358]"
                  >
                    ♡
                  </button>

                  <button
                    type="button"
                    onClick={(e) => e.stopPropagation()}
                    className="text-lg hover:text-[#46A358]"
                  >
                    🔍
                  </button>

                </div>

              </div>

            </div>

            <div className="pt-4">

              <h3 className="text-[16px] font-medium text-[#3D3D3D]">
                {product.name}
              </h3>

              <div className="flex items-center gap-3 mt-1">

                <span className="text-[#46A358] text-[18px] font-bold">
                  ${product.price}.00
                </span>

                {product.oldPrice && (
                  <span className="text-[#A5A5A5] line-through text-sm">
                    ${product.oldPrice}.00
                  </span>
                )}

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default ProductsGrid;