import React, { useState } from "react";
import { useNavigate } from "react-router"; 


const Pin = () => {
  const navigate = useNavigate();
  const [pin, setPin] = useState("");
  const token = new URLSearchParams(window.location.search).get("token");

  const handlePinChange = (e) => {
    const value = e.target.value;
    // Only allow numbers and max 4 digits
    if (/^\d{0,4}$/.test(value)) {
      setPin(value);
    }
  };

  return (
    <div className="flex justify-center text-gray-800">
      {token && <div className='text-center text-sm text-gray-500 mb-4'>Token: {token}</div>}
      <div className="w-full">
        

        <div className="bg-[#101330] text-white flex flex-col items-center justify-center py-10 px-6">
          <h2 className="text-center text-base font-medium mb-4">
            Enter Pin of your account number
          </h2>

          <input
            type="text"
            placeholder="Enter 4 digit PIN"
            value={pin}
            onChange={handlePinChange}
            maxLength={4}
            className="w-80 text-center text-gray-800 text-lg py-2 px-3 rounded-md outline-none border border-gray-200 shadow-sm focus:ring-2 focus:ring-pink-300 focus:border-pink-400 mb-4 bg-white"
          />

         
        </div>

        <div className="flex border-t border-gray-200 mt-2 gap-2">
          <button 
            className="flex-1 py-3 border-r border-gray-200 text-gray-700 bg-white hover:bg-gray-50"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button
            className={`flex-1 py-3 text-white font-medium cursor-pointer transition-colors ${
              pin.length === 4
                ? "bg-[#101330] hover:bg-[#1a1f4d]"
                : "bg-gray-400 cursor-not-allowed text-gray-600"
            }`}
            onClick={() => pin.length === 4 && navigate("/success")}
            disabled={pin.length !== 4}
          >
            {pin.length === 4 ? "Confirm" : "Enter 4-digit PIN"} 
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pin;

