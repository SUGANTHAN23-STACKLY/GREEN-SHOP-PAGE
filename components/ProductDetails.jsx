import React, { useState } from "react";
import ProductInfo from "./ProductInfo";

import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image6 from "../assets/image6.png";
import image7 from "../assets/image7.png";
import image9 from "../assets/image9.png";

const ProductDetails = ({
  product,
  onBack,
  onProductClick,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("S");

  if (!product) return null;

  const increaseQty = () => setQuantity((prev) => prev + 1);

  const decreaseQty = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    if (!onAddToCart) return;

    onAddToCart(
      {
        ...product,
        size: selectedSize,
      },
      quantity
    );
  };

  const relatedProducts = [
    {
      id: 4,
      image: image4,
      name: "Beach Spider Lily",
      price: 129,
      description:
        "Beach Spider Lily is a tropical ornamental plant known for its striking flowers and lush foliage.",
    },
    {
      id: 5,
      image: image5,
      name: "Blushing Bromeliad",
      price: 139,
      description:
        "Blushing Bromeliad adds vibrant color and tropical beauty to indoor spaces.",
    },
    {
      id: 6,
      image: image6,
      name: "Aluminum Plant",
      price: 179,
      description:
        "Aluminum Plant is admired for its unique silver-patterned leaves.",
    },
    {
      id: 7,
      image: image7,
      name: "Bird's Nest Fern",
      price: 99,
      description:
        "Bird's Nest Fern is a low-maintenance indoor plant with broad green leaves.",
    },
    {
      id: 9,
      image: image9,
      name: "Chinese Evergreen",
      price: 39,
      description:
        "Chinese Evergreen is one of the easiest and most popular houseplants.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-10 py-12">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-8 text-[#46A358] font-semibold hover:underline"
      >
        ← Back to Products
      </button>

      {/* Product Top Section */}
      <div className="grid md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="bg-[#FBFBFB] rounded-lg p-10 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-md object-contain"
          />
        </div>

        {/* Product Info */}
        <ProductInfo
          product={product}
          quantity={quantity}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          handleAddToCart={handleAddToCart}
        />
      </div>

      {/* Product Description */}
      <div className="mt-20">
        <div className="flex items-center gap-12 border-b border-[#46A358]/30">
          <button className="text-[#46A358] font-semibold text-lg pb-4 border-b-2 border-[#46A358]">
            Product Description
          </button>

          <button className="text-[#3D3D3D] text-lg pb-4">
            Reviews (19)
          </button>
        </div>

        <div className="mt-10 text-[#727272] text-[15px] leading-[32px]">
          <p>
            The ceramic cylinder planters come with a wooden stand to help
            elevate your plants off the ground. The ceramic cylinder
            planters come with a wooden stand to help elevate your plants
            off the ground.
          </p>

          <p className="mt-12">
            Pellentesque aliquet, sem eget laoreet ultrices, ipsum metus
            feugiat sem, quis fermentum turpis eros eget velit.
          </p>

          <h3 className="mt-12 font-bold text-[#3D3D3D] text-lg">
            Living Room:
          </h3>

          <p className="mt-3">
            The ceramic cylinder planters come with a wooden stand to help
            elevate your plants off the ground.
          </p>

          <h3 className="mt-12 font-bold text-[#3D3D3D] text-lg">
            Dining Room:
          </h3>

          <p className="mt-3">
            The benefits of houseplants are endless. In addition to
            cleaning the air of harmful toxins, they can help improve
            your mood and reduce stress.
          </p>

          <h3 className="mt-12 font-bold text-[#3D3D3D] text-lg">
            Office:
          </h3>

          <p className="mt-3">
            Houseplants create a healthier and more productive workspace.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-24">
        <h2 className="text-2xl font-bold text-[#46A358]">
          Related Products
        </h2>

        <div className="w-full h-[1px] bg-[#46A358]/30 mt-3 mb-10"></div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {relatedProducts.map((item) => (
            <div
              key={item.id}
              onClick={() => onProductClick(item)}
              className="cursor-pointer group"
            >
              <div className="bg-[#FBFBFB] p-5 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[220px] object-contain transition duration-300 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-4 text-lg font-medium text-[#3D3D3D]">
                {item.name}
              </h3>

              <p className="text-[#46A358] font-bold text-xl">
                ${item.price}.00
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;