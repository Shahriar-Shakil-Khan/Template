import React, { useState } from "react";
import { useNavigate } from "react-router"; // Fix: import from react-router-dom
import biscLogo from '../../assets/human.png';

const ResendCode = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState("");

  return (
    <div className="flex justify-center text-gray-800">
      <div className="w-full">

        <div className="flex justify-between items-start border-b border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <img
              src={biscLogo}
              alt="BISC Logo"
              className="w-10 h-10 object-contain"
            />
            <div>
              <h1 className="text-sm font-semibold leading-tight">
                BANGLADESH INTERNATIONAL SCHOOL &amp; COLLEGE-MOHAKHALI-RM55624
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Inv No: BISCM690fa9eb43ff
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-gray-700">৳7080</p>
          </div>
        </div>
        {/* ...existing code... */}

        <div className="bg-[#101330] text-white flex flex-col items-center justify-center py-10 px-6">
          <h2 className="text-center text-base font-medium mb-4">
            Enter verification code sent to 017 ** *** 905
          </h2>

          <input
            type="text"
            placeholder="Enter 6 digit code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-80 text-center text-gray-800 text-lg py-2 px-3 rounded-md outline-none border border-gray-200 shadow-sm focus:ring-2 focus:ring-pink-300 focus:border-pink-400 mb-4 bg-white"
          />

          <p className="text-sm text-gray-100">Resend Code in 20s</p>
        </div>

        <div className="flex border-t border-gray-200 mt-2 gap-2">
          <button 
            className="flex-1 py-3 border-r border-gray-200 text-gray-700 bg-white hover:bg-gray-50"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button 
            className={`flex-1 py-3 text-white font-medium ${
              code.length === 6 
                ? "bg-[#101330] hover:bg-[#1a1f4d]" 
                : "bg-gray-300 cursor-not-allowed"
            }`}
            onClick={() => code.length === 6 && navigate('/pin')}
            disabled={code.length !== 6}
          >
            Confirm
          </button>
        </div>


        
      </div>
    </div>
  );
};

export default ResendCode;