// File: src/components/MyAccount.jsx

import React, { useState } from "react";

import profileLogo from "../assets/profile logo.png";
import ac1 from "../assets/ac1.png";
import ac2 from "../assets/ac2.png";
import ac3 from "../assets/ac3.png";
import ac4 from "../assets/ac4.png";
import ac5 from "../assets/ac5.png";
import ac6 from "../assets/ac6.png";
import ac7 from "../assets/ac7.png";

const MyAccount = ({
  onLogout,
  onSaveSuccess,
  onAddressClick,
}) => {
  const user = JSON.parse(
    localStorage.getItem("greenshopUser")
  );

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: user?.email || "",
    phone: "",
    username: user?.username || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (!formData.firstName.trim()) {
      alert("First Name is required");
      return;
    }

    if (!formData.lastName.trim()) {
      alert("Last Name is required");
      return;
    }

    if (!formData.email.trim()) {
      alert("Email Address is required");
      return;
    }

    if (!formData.username.trim()) {
      alert("Username is required");
      return;
    }

    if (
      formData.newPassword &&
      formData.newPassword !==
        formData.confirmPassword
    ) {
      alert("Passwords do not match");
      return;
    }

    const updatedUser = {
      ...user,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      username: formData.username,
      password:
        formData.newPassword ||
        user?.password,
    };

    localStorage.setItem(
      "greenshopUser",
      JSON.stringify(updatedUser)
    );

    alert("Profile Updated Successfully");

    if (onSaveSuccess) {
      onSaveSuccess();
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-10 py-10">
      <div className="grid lg:grid-cols-[280px_1fr] gap-10">
        {/* Sidebar */}
        <div className="bg-[#FBFBFB] rounded-md overflow-hidden h-fit">
          <div className="p-6 border-b">
            <h2 className="font-bold text-xl">
              My Account
            </h2>
          </div>

          <div className="py-3">
            <div className="border-l-4 border-[#46A358] bg-white px-6 py-4 flex items-center gap-3 text-[#46A358] font-medium">
              <img
                src={ac1}
                alt=""
                className="w-5 h-5 object-contain"
              />
              Account Details
            </div>

            <div
              onClick={onAddressClick}
              className="px-6 py-4 flex items-center gap-3 text-gray-600 hover:text-[#46A358] cursor-pointer"
            >
              <img
                src={ac2}
                alt=""
                className="w-5 h-5 object-contain"
              />
              Address
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600 hover:text-[#46A358] cursor-pointer">
              <img
                src={ac3}
                alt=""
                className="w-5 h-5 object-contain"
              />
              Orders
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600 hover:text-[#46A358] cursor-pointer">
              <img
                src={ac4}
                alt=""
                className="w-5 h-5 object-contain"
              />
              Wishlist
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600 hover:text-[#46A358] cursor-pointer">
              <img
                src={ac5}
                alt=""
                className="w-5 h-5 object-contain"
              />
              Reports
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600 hover:text-[#46A358] cursor-pointer">
              <img
                src={ac6}
                alt=""
                className="w-5 h-5 object-contain"
              />
              Downloads
            </div>

            <div className="px-6 py-4 flex items-center gap-3 text-gray-600 hover:text-[#46A358] cursor-pointer">
              <img
                src={ac7}
                alt=""
                className="w-5 h-5 object-contain"
              />
              Support
            </div>

            <div className="border-t mt-3">
              <button
                onClick={onLogout}
                className="w-full text-left px-6 py-4 flex items-center gap-3 text-[#46A358] font-medium"
              >
                <img
                  src={ac7}
                  alt=""
                  className="w-5 h-5 object-contain"
                />
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="text-xl font-medium mb-6">
            Personal Information
          </h2>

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

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Username *
              </label>

              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Photo
              </label>

              <div className="flex items-center gap-4">
                <img
                  src={profileLogo}
                  alt="Profile"
                  className="w-14 h-14 rounded-full object-cover border"
                />

                <button
                  type="button"
                  className="bg-[#46A358] text-white px-5 py-2 rounded"
                >
                  Change
                </button>

                <button
                  type="button"
                  className="text-gray-500"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="font-medium text-lg mb-5">
              Password Change
            </h3>

            <div className="space-y-5 max-w-lg">
              <div>
                <label className="block mb-2">
                  Current Password
                </label>

                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  className="w-full border rounded px-4 py-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  New Password
                </label>

                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  className="w-full border rounded px-4 py-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  Confirm New Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full border rounded px-4 py-3"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="mt-10 bg-[#46A358] hover:bg-green-600 text-white px-8 py-3 rounded-md"
          >
            Save Changes
          </button>
        </div>
      </div>
    </section>
  );
};

export default MyAccount;