import React from "react";
import { LuBadgeCheck } from "react-icons/lu";

const Success = () => {
  return (
    <div className="flex justify-center text-gray-800">
      <div className="w-full">
        <div className="bg-[#101330] text-white flex flex-col items-center justify-center py-25 px-6">

          <h2 className="text-center text-3xl font-medium mb-4">Thank You!</h2>
        
          <LuBadgeCheck size={80} className="mb-4" />

            <h2 className="text-center text-xl font-medium mb-4">
            Your Payment was successful!
            </h2>

          
          
        </div>
      </div>
    </div>
  );
};

export default Success;