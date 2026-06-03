// File: src/components/LoginModal.jsx

import React, { useState } from "react";
import googleLogo from "../assets/google.png";
import fbLogo from "../assets/fb.png";
import RegisterForm from "./RegisterForm";

const LoginModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  // LOGIN
  const handleLogin = () => {
    const newErrors = {};

    if (!loginData.email.trim()) {
      newErrors.loginEmail = "Email is required";
    } else if (!validateEmail(loginData.email)) {
      newErrors.loginEmail = "Enter a valid email";
    }

    if (!loginData.password.trim()) {
      newErrors.loginPassword =
        "Password is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0)
      return;

    const savedUser = JSON.parse(
      localStorage.getItem("greenshopUser")
    );

    if (!savedUser) {
      alert(
        "No account found. Please register first."
      );
      return;
    }

    if (
      savedUser.email === loginData.email &&
      savedUser.password ===
        loginData.password
    ) {
      window.dispatchEvent(
        new Event("loginSuccess")
      );

      onClose();
    } else {
      alert("Invalid email or password");
    }
  };

  // REGISTER
  const handleRegister = () => {
    const newErrors = {};

    if (!registerData.username.trim()) {
      newErrors.username =
        "Username is required";
    }

    if (!registerData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !validateEmail(registerData.email)
    ) {
      newErrors.email =
        "Enter a valid email";
    }

    if (!registerData.password) {
      newErrors.password =
        "Password is required";
    } else if (
      registerData.password.length < 6
    ) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    if (
      registerData.confirmPassword !==
      registerData.password
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0)
      return;

    localStorage.setItem(
      "greenshopUser",
      JSON.stringify({
        username: registerData.username,
        email: registerData.email,
        password: registerData.password,
      })
    );

    alert(
      "Registration Successful! Please Login."
    );

    setRegisterData({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setErrors({});
    setIsLogin(true);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md relative rounded-sm shadow-xl border-b-4 border-[#46A358]">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#46A358] text-xl"
        >
          ✕
        </button>

        <div className="p-10">
          {/* Tabs */}
          <div className="flex justify-center gap-3 mb-8">
            <button
              onClick={() => {
                setIsLogin(true);
                setErrors({});
              }}
              className={`font-medium ${
                isLogin
                  ? "text-[#46A358]"
                  : "text-gray-500"
              }`}
            >
              Login
            </button>

            <span>|</span>

            <button
              onClick={() => {
                setIsLogin(false);
                setErrors({});
              }}
              className={`font-medium ${
                !isLogin
                  ? "text-[#46A358]"
                  : "text-gray-500"
              }`}
            >
              Register
            </button>
          </div>

          {isLogin ? (
            <>
              <p className="text-sm text-gray-500 mb-5">
                Enter your username and
                password to login.
              </p>

              <div className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        email: e.target.value,
                      })
                    }
                    className="w-full border rounded-sm px-4 py-3"
                  />

                  {errors.loginEmail && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.loginEmail}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        password:
                          e.target.value,
                      })
                    }
                    className="w-full border rounded-sm px-4 py-3"
                  />

                  {errors.loginPassword && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.loginPassword}
                    </p>
                  )}
                </div>
              </div>

              <div className="text-right mt-2">
                <button className="text-sm text-[#46A358]">
                  Forgot Password?
                </button>
              </div>

              <button
                onClick={handleLogin}
                className="w-full mt-6 bg-[#46A358] text-white py-3 rounded-sm"
              >
                Login
              </button>
            </>
          ) : (
            <RegisterForm
              registerData={registerData}
              setRegisterData={setRegisterData}
              errors={errors}
              handleRegister={handleRegister}
            />
          )}

          <div className="flex items-center gap-3 my-7">
            <div className="flex-1 h-px bg-gray-200"></div>

            <span className="text-sm text-gray-400">
              Or continue with
            </span>

            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <button className="w-full border py-3 rounded-sm flex items-center justify-center gap-3 mb-3">
            <img
              src={googleLogo}
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          <button className="w-full border py-3 rounded-sm flex items-center justify-center gap-3">
            <img
              src={fbLogo}
              alt="Facebook"
              className="w-5 h-5"
            />
            Continue with Facebook
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;