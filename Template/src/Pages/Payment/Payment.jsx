import React from "react";
import { useNavigate } from "react-router";
import biscLogo from '../../assets/human.png';

const Payment = () => {
  const navigate = useNavigate();

  return (
    <div>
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

      <div className="flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[50vh] md:min-h-[40vh] bg-[#101330] text-white py-8">
        <h1 className="text-lg font-medium mb-4">Enter Amount</h1>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">৳</span>
          <input
            type="text"
            placeholder=""
            className="bg-white w-60 text-center text-black text-2xl py-2 px-3 rounded-md outline-none border border-gray-200 shadow-sm focus:ring-2 focus:ring-pink-300 focus:border-pink-400"
          />
        </div>

        <p className="text-sm">
          Confirm and proceed,&nbsp;
          <a href="#" className="underline font-medium text-white hover:text-gray-200">
            terms &amp; conditions
          </a>
        </p>
      </div>

      <div className="flex border-t border-gray-200 mt-2 gap-2">
        <button
          className="flex-1 py-3 border-r border-gray-200 text-gray-700 bg-white hover:bg-gray-50"
          onClick={() => navigate(-1)}
        >
          Cancel
        </button>
        <button
          className="flex-1 py-3 text-white font-medium bg-[#101330]"
          onClick={() => navigate('/details')}
        >
          Confirm
        </button>
      </div>
    </div>
  );
};

export default Payment;