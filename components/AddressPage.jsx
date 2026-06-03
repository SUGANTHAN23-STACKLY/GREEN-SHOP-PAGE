// File: src/components/AddressPage.jsx

import React, { useState } from "react";

import ac1 from "../assets/ac1.png";
import ac2 from "../assets/ac2.png";
import ac3 from "../assets/ac3.png";
import ac4 from "../assets/ac4.png";
import ac5 from "../assets/ac5.png";
import ac6 from "../assets/ac6.png";
import ac7 from "../assets/ac7.png";

const AddressPage = ({ onBack }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    country: "",
    city: "",
    address1: "",
    address2: "",
    state: "",
    zip: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem(
      "billingAddress",
      JSON.stringify(formData)
    );

    alert("Address Saved Successfully");
  };

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-10 py-10">
      <div className="grid lg:grid-cols-[260px_1fr] gap-10">
        {/* Sidebar */}
        <div className="bg-[#FBFBFB] h-fit">
          <div className="p-6 border-b">
            <h2 className="font-bold text-xl">
              My Account
            </h2>
          </div>

          <div className="py-3">
            <div
              onClick={onBack}
              className="px-6 py-4 flex items-center gap-3 text-gray-600 cursor-pointer"
            >
              <img
                src={ac1}
                alt=""
                className="w-5 h-5"
              />
              Account Details
            </div>

            <div className="border-l-4 border-[#46A358] bg-white px-6 py-4 flex items-center gap-3 text-[#46A358] font-medium">
              <img
                src={ac2}
                alt=""
                className="w-5 h-5"
              />
              Address
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600">
              <img
                src={ac3}
                alt=""
                className="w-5 h-5"
              />
              Orders
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600">
              <img
                src={ac4}
                alt=""
                className="w-5 h-5"
              />
              Wishlist
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600">
              <img
                src={ac5}
                alt=""
                className="w-5 h-5"
              />
              Reports
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600">
              <img
                src={ac6}
                alt=""
                className="w-5 h-5"
              />
              Downloads
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600">
              <img
                src={ac7}
                alt=""
                className="w-5 h-5"
              />
              Support
            </div>
          </div>
        </div>

        {/* Form */}
        <div>
          <div className="flex justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold">
                Billing Address
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                The following addresses will be used
                on the checkout page by default.
              </p>
            </div>

            <button className="text-[#46A358] font-medium">
              Add
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2">
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Country / Region *
              </label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              >
                <option value="">
                  Select a country
                </option>
                <option>India</option>
                <option>USA</option>
                <option>UK</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">
                Town / City *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2">
                Street Address *
              </label>

              <input
                type="text"
                name="address1"
                placeholder="House number and street name"
                value={formData.address1}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3 mb-3"
              />

              <input
                type="text"
                name="address2"
                placeholder="Apartment, suite, unit, etc. (optional)"
                value={formData.address2}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                State *
              </label>

              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              >
                <option value="">
                  Select a state
                </option>
                <option>Tamil Nadu</option>
                <option>Karnataka</option>
                <option>Kerala</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">
                Zip *
              </label>

              <input
                type="text"
                name="zip"
                value={formData.zip}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Phone Number *
              </label>

              <div className="flex gap-2">
                <select className="border rounded px-3 py-3">
                  <option>+91</option>
                </select>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="flex-1 border rounded px-4 py-3"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="mt-8 bg-[#46A358] text-white px-8 py-3 rounded"
          >
            Save Address
          </button>

          <div className="mt-16">
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold text-lg">
                  Shipping Address
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  You have not set up this type of
                  address yet.
                </p>
              </div>

              <button className="text-[#46A358] font-medium">
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddressPage;