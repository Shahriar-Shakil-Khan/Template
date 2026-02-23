import React from "react";
import { useNavigate } from "react-router";
import biscLogo from '../../assets/human.png';

const Details = () => {
  const navigate = useNavigate();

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

        <div className="p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <p>Payment Amount:</p>
            <p>৳7080.00</p>
          </div>
          <div className="flex justify-between">
            <p>Service Fee:</p>
            <p>৳70.80</p>
          </div>
          <div className="flex justify-between font-semibold border-t pt-2 mt-2">
            <p>Total:</p>
            <p>৳7150.80</p>
          </div>
        </div>

        <div className="flex border-t border-gray-200 gap-2">
          <button
            className="flex-1 border-r border-gray-200 text-gray-700 bg-white hover:bg-gray-50 py-3"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button
            className="flex-1 py-3 bg-[#101330] text-white font-medium hover:bg-[#101330]"
            onClick={() => navigate('/resendcode')}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default Details;