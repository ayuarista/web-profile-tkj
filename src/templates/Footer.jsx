import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { BsPerson, BsInstagram, BsFacebook, BsTwitter } from "react-icons/bs";
import EmailForm from "../components/molecules/EmailForm";

const Footer = () => {
  return (
    <footer className="px-4 md:px-12 mt-10">
      <div className="flex flex-col md:flex-row justify-between items-center p-3 gap-4 md:gap-0">
        <div className="text-center md:text-left">
          <h1 className="text-2xl md:text-2xl font-semibold leading-snug">
            Let's find out more about our major! <br />
            Scroll if you want to know more
          </h1>
        </div>
        <EmailForm />
      </div>

      <div className="border-b border-gray-300 mt-8"></div>

      <div className="flex flex-col md:flex-row mt-5 justify-between items-start gap-8 md:gap-0">
        <div className="text-center md:text-left">
          <img src={logo} alt="Logo" className="w-20 mx-auto md:mx-0" />
        </div>

        <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-12 items-start">
          <div className="text-center md:text-left">
            <h1 className="font-semibold text-lg">Join Us</h1>
            <ul className="mt-2">
              <li>
                <Link
                  to="/sign-up"
                  className="text-[14px] text-gray-400 hover:underline"
                >
                  Sign Up
                </Link>
              </li>
              <li>
                <Link
                  to="/sign-in"
                  className="text-[14px] text-gray-400 hover:underline"
                >
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h1 className="font-semibold text-lg">Explore</h1>
            <ul className="mt-2">
              <li>
                <Link
                  to="/"
                  className="text-[14px] text-gray-400 hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/guru"
                  className="text-[14px] text-gray-400 hover:underline"
                >
                  Teacher
                </Link>
              </li>
              <li>
                <Link
                  to="/X-TKJ/X-TKJ1"
                  className="text-[14px] text-gray-400 hover:underline"
                >
                  Detail Student
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h1 className="font-semibold text-lg">Our Team</h1>
            <ul className="mt-2">
              <li>
                <a
                  href="https://www.instagram.com/aayuaristaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] hover:underline text-gray-400"
                >
                  Ayu Arista
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/erlinarianii/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] hover:underline text-gray-400"
                >
                  Erlin Ariani
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/my__tha06/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] hover:underline text-gray-400"
                >
                  Mitha Yuliantari
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-300 mt-8"></div>

      <div className="flex flex-col md:flex-row items-center justify-between mt-5 mb-10 gap-4 md:gap-0">
        <h1 className="text-sm text-center md:text-left">
          © 2024. By Debugging Team's Project
        </h1>
        <div className="flex gap-10 items-center text-xl">
          <BsInstagram className="cursor-pointer hover:text-gray-600 transition-colors" />
          <BsFacebook className="cursor-pointer hover:text-gray-600 transition-colors" />
          <BsTwitter className="cursor-pointer hover:text-gray-600 transition-colors" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
