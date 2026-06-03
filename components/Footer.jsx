
// File: src/components/Footer.jsx

import React from "react";

import logo from "../assets/logo.png";
import paymentLogo from "../assets/payment logo.png";
import socialLogo from "../assets/social.png";

const Footer = () => {
  return (
    <footer className="bg-white mt-20">

      {/* Top Features Section */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-12 bg-[#FBFBFB]">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">

          {/* Garden Care */}
          <div className="xl:border-r border-[#EAEAEA] pr-6">

            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="GreenShop Logo"
                className="w-10 h-10 object-contain"
              />

              <h3 className="text-lg font-bold text-[#46A358]">
                GREENSHOP
              </h3>
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#3D3D3D]">
              Garden Care
            </h3>

            <p className="mt-3 text-[#727272] leading-7 text-base">
              We are an online plant shop offering a wide range of cheap and trendy plants.
            </p>
          </div>

          {/* Plant Renovation */}
          <div className="xl:border-r border-[#EAEAEA] pr-6">

            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="GreenShop Logo"
                className="w-10 h-10 object-contain"
              />

              <h3 className="text-lg font-bold text-[#46A358]">
                GREENSHOP
              </h3>
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#3D3D3D]">
              Plant Renovation
            </h3>

            <p className="mt-3 text-[#727272] leading-7 text-base">
              We are an online plant shop offering a wide range of cheap and trendy plants.
            </p>
          </div>

          {/* Watering Garden */}
          <div className="xl:border-r border-[#EAEAEA] pr-6">

            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="GreenShop Logo"
                className="w-10 h-10 object-contain"
              />

              <h3 className="text-lg font-bold text-[#46A358]">
                GREENSHOP
              </h3>
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#3D3D3D]">
              Watering Garden
            </h3>

            <p className="mt-3 text-[#727272] leading-7 text-base">
              We are an online plant shop offering a wide range of cheap and trendy plants.
            </p>
          </div>

          {/* Newsletter */}
          <div>

            <h3 className="text-2xl font-bold text-[#3D3D3D]">
              Would you like to join newsletters?
            </h3>

            {/* Input */}
            <div className="flex mt-6 overflow-hidden rounded-md shadow-sm">

              <input
                type="email"
                placeholder="enter your email address..."
                className="w-full px-4 py-3 outline-none text-base border border-[#EAEAEA]"
              />

              <button className="bg-[#46A358] hover:bg-green-600 text-white px-6 text-lg font-medium transition duration-300">
                Join
              </button>
            </div>

            <p className="mt-5 text-[#727272] leading-7 text-base">
              We usually post offers and challenges in newsletter. We're your online houseplant destination.
            </p>
          </div>
        </div>
      </div>

      {/* Green Contact Bar */}
      <div className="bg-[#46A358] py-7">

        <div className="max-w-7xl mx-auto px-5 lg:px-10">

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 items-center gap-8">

            {/* Logo */}
            <div className="flex items-center gap-3">

              <img
                src={logo}
                alt="GreenShop"
                className="w-10 h-10 object-contain"
              />

              <h2 className="text-white text-2xl font-bold tracking-wide">
                GREENSHOP
              </h2>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3">

              <span className="text-white text-xl mt-1">
                📍
              </span>

              <p className="text-white text-sm leading-6 max-w-[180px]">
                70 West Buckingham Ave. Farmingdale, NY 11735
              </p>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">

              <span className="text-white text-xl">
                ✉️
              </span>

              <p className="text-white text-sm">
                contact@greenshop.com
              </p>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3">

              <span className="text-white text-xl">
                📞
              </span>

              <p className="text-white text-sm">
                +88 01911 717 490
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10">

          {/* My Account */}
          <div>

            <h3 className="text-2xl font-bold text-[#3D3D3D] mb-6">
              My Account
            </h3>

            <ul className="space-y-4 text-[#3D3D3D] text-base">
              <li>My Account</li>
              <li>Our stores</li>
              <li>Contact us</li>
              <li>Career</li>
              <li>Specials</li>
            </ul>
          </div>

          {/* Help & Guide */}
          <div>

            <h3 className="text-2xl font-bold text-[#3D3D3D] mb-6">
              Help & Guide
            </h3>

            <ul className="space-y-4 text-[#3D3D3D] text-base">
              <li>Help Center</li>
              <li>How to Buy</li>
              <li>Shipping & Delivery</li>
              <li>Product Policy</li>
              <li>How to Return</li>
            </ul>
          </div>

          {/* Categories */}
          <div>

            <h3 className="text-2xl font-bold text-[#3D3D3D] mb-6">
              Categories
            </h3>

            <ul className="space-y-4 text-[#3D3D3D] text-base">
              <li>House Plants</li>
              <li>Potter Plants</li>
              <li>Seeds</li>
              <li>Small Plants</li>
              <li>Accessories</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>

            <h3 className="text-2xl font-bold text-[#3D3D3D] mb-6">
              Social Media
            </h3>

            <img
              src={socialLogo}
              alt="Social Media"
              className="w-[220px] object-contain"
            />

            <h3 className="text-2xl font-bold text-[#3D3D3D] mt-10 mb-5">
              We accept
            </h3>

            <img
              src={paymentLogo}
              alt="Payment Methods"
              className="w-[220px] object-contain"
            />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#EAEAEA] py-5 text-center">

        <p className="text-[#3D3D3D] text-base">
          © 2021 GreenShop. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
