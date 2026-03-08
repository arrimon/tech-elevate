import { PhoneIcon } from '@heroicons/react/24/solid';

const TopHeader = () => {
  return (
    /* Change 1: Use container-based padding or max-width for better scaling.
       Change 2: Center content on mobile, right-align on desktop.
    */
    <div className="bg-gradient-to-r from-[#2bb673] to-[#01a79d] text-white py-4 px-4">
      <div className="max-w-[1440px] mx-auto flex justify-center md:justify-end items-center">
        <div className="flex items-center gap-2 md:gap-3">
          {/* Smaller icon container for mobile, scales up slightly for desktop */}
          <span className="p-1.5 md:p-2 bg-white rounded-full flex items-center justify-center shadow-sm">
            <PhoneIcon className="h-3 w-3 md:w-5 md:h-5 text-[#01a79d]" />
          </span>
          
          {/* Adjusted text size for responsiveness */}
          <span className="text-sm md:text-lg font-semibold tracking-wide">
            +88 01740 400384
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;