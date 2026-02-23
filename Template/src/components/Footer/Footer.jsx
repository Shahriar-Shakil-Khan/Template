import React from 'react';
import { BsTelephone } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="w-full flex flex-col items-center justify-center py-6 bg-white text-gray-700 text-sm">

      <div className="flex items-center gap-2 text-[#101330] font-medium mb-1">
        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#101330] text-white">
          <BsTelephone className="text-xs " />
        </div>
        <span>01723551108</span>
      </div>

 
      <p className="text-gray-800">
        © {new Date().getFullYear()} NZTECH, All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
