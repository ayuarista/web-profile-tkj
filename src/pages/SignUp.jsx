import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Facebook, Mail, Linkedin } from "lucide-react";
import logo from "../assets/logo.png";
import { FiUser } from "react-icons/fi";
import { MdOutlineAttachEmail } from "react-icons/md";
import { MdOutlinePassword } from "react-icons/md";

const SignUp = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSignIn = () => {
    navigate("/sign-in", { state: { slideRight: true } });
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    // Validasi data input di sini jika perlu
    // Jika validasi berhasil, arahkan user ke halaman sign-in
    navigate("/sign-in", { state: { slideRight: true } });
  };

  const slideClass = location.state?.slideleft
    ? "animate-slide-in-from-left"
    : "animate-fade-in";

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gray-50 p-3 ${slideClass} overflow-hidden`}
    >
      <div className="w-full max-w-4xl h-[470px] flex relative overflow-hidden mt-[4.5rem] rounded-lg">
        <div className="w-1/2 bg-gradient-to-tr from-primary to-blue-500 text-white p-8 flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-bold mb-4">Hello, Friend!</h2>
          <p className="mb-8 text-sm">Already Have Account?</p>
          <button
            className="border-2 border-white text-white hover:bg-white hover:text-birumuda px-8 py-2 rounded-full transition-colors duration-300"
            onClick={goToSignIn}
          >
            Sign In
          </button>
        </div>

        <div className="w-1/2 bg-white p-8 border border-gray-200">
          <div className="mb-6">
            <img src={logo} alt="Logo" className="h-8" />
            <h2 className="text-2xl font-bold text-birumuda mt-4">
              Create Account
            </h2>
          </div>

          <form onSubmit={handleSignUp}>
            {/* Form input fields */}
            <div className="flex flex-col mb-4">
              <label htmlFor="username" className="text-sm text-gray-600 text-[13px]">Username</label>
              <div className="flex items-center border border-gray-300 rounded-md px-2 py-2 mt-1">
                <FiUser className="text-gray-500 mr-2" />
                <input
                  type="text"
                  id="username"
                  placeholder="Enter your username"
                  className="w-full outline-none text-[13px] "
                  required
                />
              </div>
            </div>
            
            <div className="flex flex-col mb-4">
              <label htmlFor="email" className="text-sm text-gray-600 text-[13px]">Email</label>
              <div className="flex items-center border border-gray-300 rounded-md px-2 py-2 mt-1">
                <MdOutlineAttachEmail className="text-gray-500 mr-2" />
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  className="w-full outline-none text-[13px] "
                  required
                />
              </div>
            </div>

            <div className="flex flex-col mb-6">
              <label htmlFor="password" className="text-sm text-gray-600 text-[13px]">Password</label>
              <div className="flex items-center border border-gray-300 rounded-md px-2 py-2 mt-1">
                <MdOutlinePassword className="text-gray-500 mr-2" />
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  className="w-full outline-none text-[13px] "
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-birumuda text-white py-2 rounded-md hover:bg-birumuda-dark transition-colors duration-300"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
