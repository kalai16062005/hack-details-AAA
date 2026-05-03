import React from 'react';
import tarcinLogo from '../assets/tarcinblue.png';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-4 font-sans border-t border-gray-900">
      <div className="max-w-6xl mx-auto flex flex-col items-center">

        {/* Logo */}
        <div className="flex flex-wrap justify-center items-center gap-8 mb-10">
          <img
            src={tarcinLogo}
            alt="Tarcin Robotics Logo"
            className="h-10 md:h-12 w-auto object-contain"
          />
        </div>

        {/* Main Title Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-[0.2em] mb-2">
            AAA HACKFEST 2026
          </h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-400 text-sm md:text-base tracking-wide uppercase">
            Department of Computer Science | Information Technology | AIDS | Cyber Security | AAA College of Engineering & Technology
          </p>
        </div>

        {/* Credentials: Principal left, Coordinators right */}
        <div className="flex justify-between items-start w-full max-w-5xl mb-12 border-b border-gray-800 pb-12">
          <div className="text-left">
            <h3 className="text-blue-500 font-bold text-xs uppercase tracking-[0.15em] mb-2">
              Principal
            </h3>
            <p className="font-semibold text-lg text-gray-100">
              Dr. M. Sekar, M.E, Ph.D. (S. Korea), M.Tech
            </p>
          </div>

          <div className="text-right">
            <h3 className="text-blue-500 font-bold text-xs uppercase tracking-[0.15em] mb-2">
              Coordinators
            </h3>
            <p className="font-semibold text-lg text-gray-100">Dr.P.Elamparithi, M.E., Ph.D.,</p>
            <p className="font-semibold text-lg text-gray-100">Dr.P.Devabalan, M.E., Ph.D.,</p>
          </div>
        </div>

        {/* Bottom Collaboration Text */}
        <div className="text-center space-y-3">
          <p className="text-gray-400 text-xs md:text-sm tracking-wide">
            In Collaboration with <span className="text-white font-semibold">Tarcin</span> | Institution Innovation Council (IIC)
          </p>
          <p className="text-gray-400 text-xs md:text-sm tracking-wide">
            AAA , sivakasi — 13 Years of Excellence
          </p>
          <div className="pt-6">
            <p className="text-gray-600 text-[10px] uppercase tracking-widest">
              All Rights Reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;