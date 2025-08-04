import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { Facebook, Mail, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { MdOutlineAttachEmail, MdOutlinePassword } from "react-icons/md";

const SignIn = ({ onLogin }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login success with placeholder data
    const userData = {
      name: "John Doe",
      avatar: "https://via.placeholder.com/32",
    };
    onLogin(userData);
    navigate("/");
  };
  const goToSignUp = () => {
    navigate("/sign-up", { state: { slideLeft: true } });
  };
  const slideClass = location.state?.slideright
    ? "animate-slide-in-from-right"
    : "animate-fade-in";

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gray-50 p-3 ${slideClass} overflow-hidden`}
    >
      <div className="w-full max-w-4xl h-[470px] flex relative overflow-hidden mt-[4.5rem] rounded-lg">
        {/* Input form section */}
        <div className="w-1/2 bg-white p-8">
          <div className="mb-6">
            <img src={logo} alt="Logo" className="h-8" />
            <h2 className="text-2xl font-bold text-birumuda mt-4">
              Welcome Back!
            </h2>
          </div>

          <div className="flex gap-4 mb-6 justify-center">
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
              <Facebook className="w-5 h-5 text-blue-600" />
            </button>
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
              <Mail className="w-5 h-5 text-red-500" />
            </button>
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
              <Linkedin className="w-5 h-5 text-blue-500" />
            </button>
          </div>

          <p className="text-gray-500 text-sm mb-6 text-center">
            or use your email for registration:
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col mb-4">
              <label
                htmlFor="email"
                className="text-sm text-gray-600 text-[13px]"
              >
                Email
              </label>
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
              <label
                htmlFor="password"
                className="text-sm text-gray-600 text-[13px]"
              >
                Password
              </label>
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
            <div className="-mt-7 cursor-pointer flex justify-end">
              <p className="text-gray-500 underline text-[12px] -mt-2">
                Forgot Password?
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-birumuda hover:bg-birumuda/80 text-white py-2 rounded-md transition-colors duration-300"
            >
              Sign In
            </button>
          </form>
        </div>

        {/* "Hello, Friend!" section */}
        <div className="w-1/2 bg-gradient-to-tr from-primary to-blue-500 text-white p-8 flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-bold">Hello, Friend!</h2>
          <p className="mt-2 text-sm mb-3">Don't have an account?</p>
          <button
            className="border-2 border-white text-white hover:bg-white hover:text-birumuda px-8 py-2 rounded-full transition-colors duration-300"
            onClick={goToSignUp}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
