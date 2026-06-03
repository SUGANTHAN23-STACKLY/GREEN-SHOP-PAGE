import React from "react";

const RegisterForm = ({
  registerData,
  setRegisterData,
  errors,
  handleRegister,
}) => {
  return (
    <>
      <p className="text-sm text-gray-500 mb-5">
        Enter your details to register.
      </p>

      <div className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Username"
            value={registerData.username}
            onChange={(e) =>
              setRegisterData({
                ...registerData,
                username: e.target.value,
              })
            }
            className="w-full border rounded-sm px-4 py-3"
          />

          {errors.username && (
            <p className="text-red-500 text-xs mt-1">
              {errors.username}
            </p>
          )}
        </div>

        <div>
          <input
            type="email"
            placeholder="Enter your email address"
            value={registerData.email}
            onChange={(e) =>
              setRegisterData({
                ...registerData,
                email: e.target.value,
              })
            }
            className="w-full border rounded-sm px-4 py-3"
          />

          {errors.email && (
            <p className="text-red-500 text-xs mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={registerData.password}
            onChange={(e) =>
              setRegisterData({
                ...registerData,
                password: e.target.value,
              })
            }
            className="w-full border rounded-sm px-4 py-3"
          />

          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password}
            </p>
          )}
        </div>

        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            value={registerData.confirmPassword}
            onChange={(e) =>
              setRegisterData({
                ...registerData,
                confirmPassword:
                  e.target.value,
              })
            }
            className="w-full border rounded-sm px-4 py-3"
          />

          {errors.confirmPassword && (
            <p className="text-red-500 text-xs mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={handleRegister}
        className="w-full mt-6 bg-[#46A358] text-white py-3 rounded-sm"
      >
        Register
      </button>
    </>
  );
};

export default RegisterForm;