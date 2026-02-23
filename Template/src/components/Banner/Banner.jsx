import React from 'react';
import bkshBanner from '../../assets/unnamed (1).png';

const Banner = () => {
  return (
    <div>
    <div className="w-full flex justify-center border-b-2 border-gray-200 py-4 mb-6">
          <img
            src={bkshBanner}
            alt="bKash banner"
            className="max-w-[150px] sm:max-w-[150px] md:max-w-[150px] lg:max-w-[150px] xl:max-w-[150px] object-contain"
          />
          
        </div> 
    </div>
    
   
  );
};

export default Banner;


//className="w-full flex justify-center border-b-2 border-gray-200 py-4 mb-6"