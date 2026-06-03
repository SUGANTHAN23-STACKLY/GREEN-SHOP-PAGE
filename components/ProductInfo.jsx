import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

const ProductInfo = ({
  product,
  quantity,
  selectedSize,
  setSelectedSize,
  increaseQty,
  decreaseQty,
  handleAddToCart,
}) => {
  const sizes = ["S", "M", "L", "XL"];

  return (
    <div>
      {/* Product Name */}
      <h1 className="text-[42px] font-bold text-[#3D3D3D]">
        {product.name}
      </h1>

      {/* Price + Reviews */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between border-b border-[#46A358] pb-4 mt-4">
        <div>
          <p className="text-[28px] font-bold text-[#46A358]">
            ${product.price}.00
          </p>

          {product.oldPrice && (
            <p className="mt-2 text-lg text-gray-400 line-through">
              ${product.oldPrice}.00
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 mt-4 lg:mt-0">
          <span className="text-yellow-500 text-xl">★★★★☆</span>

          <span className="text-[#727272] text-sm">
            19 Customer Reviews
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="mt-6">
        <h3 className="font-medium text-[#3D3D3D] text-lg">
          Short Description:
        </h3>

        <p className="mt-4 text-[#727272] leading-8">
          {product.description}
        </p>
      </div>

      {/* Size Selection */}
      <div className="mt-8">
        <h3 className="font-medium text-[#3D3D3D] mb-4">
          Size:
        </h3>

        <div className="flex gap-4">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-10 h-10 rounded-full font-semibold transition ${
                selectedSize === size
                  ? "border-2 border-[#46A358] text-[#46A358]"
                  : "border border-gray-300 text-[#3D3D3D]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity + Buttons */}
      <div className="flex flex-wrap items-center gap-5 mt-10">
        <div className="flex items-center gap-5">
          <button
            onClick={decreaseQty}
            className="w-9 h-9 rounded-full bg-[#46A358] text-white text-2xl"
          >
            -
          </button>

          <span className="text-xl font-medium">
            {quantity}
          </span>

          <button
            onClick={increaseQty}
            className="w-9 h-9 rounded-full bg-[#46A358] text-white text-2xl"
          >
            +
          </button>
        </div>

        <button className="bg-[#46A358] hover:bg-green-600 text-white px-10 py-3 rounded-md font-semibold transition">
          BUY NOW
        </button>

        <button
          onClick={handleAddToCart}
          className="border border-[#46A358] text-[#46A358] hover:bg-[#46A358] hover:text-white px-10 py-3 rounded-md font-semibold transition"
        >
          ADD TO CART
        </button>

        <button className="w-12 h-12 border border-[#46A358] rounded-md flex items-center justify-center text-[#46A358] hover:bg-[#46A358] hover:text-white transition">
          <FaHeart />
        </button>
      </div>

      {/* Meta */}
      <div className="mt-10 space-y-3 text-[#727272]">
        <p>
          <span className="font-medium">SKU:</span>{" "}
          1995751877966
        </p>

        <p>
          <span className="font-medium">Categories:</span>{" "}
          Potter Plants
        </p>

        <p>
          <span className="font-medium">Tags:</span>{" "}
          Home, Garden, Plants
        </p>
      </div>

      {/* Share */}
      <div className="flex items-center gap-5 mt-8">
        <span className="font-semibold text-[#3D3D3D]">
          Share this product:
        </span>

        <button className="hover:text-[#46A358] transition">
          <FaFacebookF />
        </button>

        <button className="hover:text-[#46A358] transition">
          <FaTwitter />
        </button>

        <button className="hover:text-[#46A358] transition">
          <FaLinkedinIn />
        </button>

        <button className="hover:text-[#46A358] transition">
          <FaEnvelope />
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;