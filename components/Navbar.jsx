// File: src/components/Navbar.jsx

import React, {
  useState,
  useEffect,
} from "react";

import logo from "../assets/logo.png";
import LoginModal from "./LoginModal";

const Navbar = ({ activePage = "home" }) => {
  const [showLogin, setShowLogin] =
    useState(false);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(
      localStorage.getItem("greenshopUser")
    );

    if (savedUser) {
      setUser(savedUser);
    }

    const handleLoginSuccess = () => {
      const loggedUser = JSON.parse(
        localStorage.getItem(
          "greenshopUser"
        )
      );

      setUser(loggedUser);
    };

    window.addEventListener(
      "loginSuccess",
      handleLoginSuccess
    );

    return () => {
      window.removeEventListener(
        "loginSuccess",
        handleLoginSuccess
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem(
      "greenshopUser"
    );

    setUser(null);

    window.location.reload();
  };

  return (
    <>
      <header className="w-full bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <nav className="flex items-center justify-between h-[90px]">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer">
              <img
                src={logo}
                alt="Greenshop Logo"
                className="w-9 h-9 object-contain"
              />

              <h1 className="text-2xl font-extrabold tracking-wide text-[#46A358]">
                GREENSHOP
              </h1>
            </div>

            {/* Menu */}
            <ul className="hidden lg:flex items-center gap-10 font-medium text-[#3D3D3D]">
              <li
                className={`relative cursor-pointer font-semibold ${
                  activePage === "home"
                    ? "text-[#46A358]"
                    : "hover:text-[#46A358]"
                }`}
              >
                Home

                {activePage === "home" && (
                  <span className="absolute left-0 -bottom-[34px] w-full h-[3px] bg-[#46A358] rounded-full"></span>
                )}
              </li>

              <li
                className={`relative cursor-pointer font-semibold ${
                  activePage === "shop"
                    ? "text-[#46A358]"
                    : "hover:text-[#46A358]"
                }`}
              >
                Shop

                {activePage === "shop" && (
                  <span className="absolute left-0 -bottom-[34px] w-full h-[3px] bg-[#46A358] rounded-full"></span>
                )}
              </li>

              <li className="cursor-pointer hover:text-[#46A358] transition">
                Plant Care
              </li>

              <li className="cursor-pointer hover:text-[#46A358] transition">
                Blogs
              </li>

              {user && (
                <li
                  className={`relative cursor-pointer font-semibold ${
                    activePage === "account"
                      ? "text-[#46A358]"
                      : "hover:text-[#46A358]"
                  }`}
                >
                  My Account

                  {activePage ===
                    "account" && (
                    <span className="absolute left-0 -bottom-[34px] w-full h-[3px] bg-[#46A358] rounded-full"></span>
                  )}
                </li>
              )}
            </ul>

            {/* Right Side */}
            <div className="flex items-center gap-5">
              {/* Search */}
              <button className="text-xl text-[#3D3D3D] hover:text-[#46A358] transition">
                🔍
              </button>

              {/* Cart */}
              <button className="relative text-xl text-[#3D3D3D] hover:text-[#46A358] transition">
                🛒

                <span className="absolute -top-2 -right-2 bg-[#46A358] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </button>

              {!user ? (
                <button
                  onClick={() =>
                    setShowLogin(true)
                  }
                  className="hidden sm:flex items-center justify-center bg-[#46A358] hover:bg-green-600 text-white px-5 py-2.5 rounded-md font-medium transition"
                >
                  Login
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-[#46A358]">
                    Hi, {user.username}
                  </span>

                  <button
                    onClick={
                      handleLogout
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {showLogin && (
        <LoginModal
          onClose={() =>
            setShowLogin(false)
          }
        />
      )}
    </>
  );
};

export default Navbar;