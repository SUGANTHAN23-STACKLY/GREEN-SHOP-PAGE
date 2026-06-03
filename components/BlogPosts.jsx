
// File: src/components/BlogPosts.jsx

import React from "react";

// Blog Images
import image10 from "../assets/image10.jpg";
import image11 from "../assets/image11.jpg";
import image12 from "../assets/image12.jpg";
import image13 from "../assets/image13.jpg";

const blogs = [
  {
    id: 1,
    image: image10,
    date: "September 12",
    readTime: "Read in 6 minutes",
    title: "Cactus & Succulent Care Tips",
    description:
      "Cacti are succulents are easy care plants for any home or patio.",
  },

  {
    id: 2,
    image: image11,
    date: "September 13",
    readTime: "Read in 2 minutes",
    title: "Top 10 Succulents for Your Home",
    description:
      "Best in hanging baskets. Prefers medium to high light.",
  },

  {
    id: 3,
    image: image12,
    date: "September 15",
    readTime: "Read in 3 minutes",
    title: "Cacti & Succulent Care Tips",
    description:
      "Cacti and succulents thrive in containers and because most are..",
  },

  {
    id: 4,
    image: image13,
    date: "September 15",
    readTime: "Read in 2 minutes",
    title: "Best Houseplants Room By Room",
    description:
      "The benefits of houseplants are endless. In addition to..",
  },
];

const BlogPosts = () => {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-10 py-16">

      {/* Heading */}
      <div className="text-center mb-14">

        <h2 className="text-3xl lg:text-4xl font-bold text-[#3D3D3D]">
          Our Blog Posts
        </h2>

        <p className="mt-4 text-[#727272] text-base">
          We are an online plant shop offering a wide range of cheap and trendy plants.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">

        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-[#FBFBFB] overflow-hidden group"
          >

            {/* Blog Image */}
            <div className="overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-[250px] object-cover transition duration-300 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-5">

              {/* Date */}
              <p className="text-[#46A358] font-medium text-sm">
                {blog.date} | {blog.readTime}
              </p>

              {/* Title */}
              <h3 className="mt-3 text-[20px] leading-[32px] font-bold text-[#3D3D3D]">
                {blog.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-[#727272] text-base leading-7">
                {blog.description}
              </p>

              {/* Read More */}
              <button className="mt-5 text-[#3D3D3D] hover:text-[#46A358] font-medium text-base transition duration-300">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogPosts;
