import React from 'react';

export const UpgradeCard: React.FC = () => {
  return (
    <div className="absolute w-[212px] h-[204px] flex flex-col gap-6 bg-[#F1F6FF] px-4 py-6 rounded-lg left-6 bottom-8 max-md:hidden">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="text-lg font-bold leading-[21.6px] bg-clip-text">
            New Feature
          </div>
          <div className="w-[174px] text-[#5E6E91] text-base font-normal leading-[19.2px]">
            Unlock
            <span className="font-semibold text-[#0E1216]"> 18 keyboards</span>
            {' '}to land more interviews
          </div>
        </div>
        <button className="flex w-[180px] h-[46px] justify-center items-center cursor-pointer p-2.5 rounded-[30px] bg-gradient-to-b from-[#0184FF] to-[#0183FF] hover:opacity-90 transition-opacity">
          <div className="text-white text-base font-semibold leading-[19.2px]">
            Upgrade to Teal+
          </div>
        </button>
      </div>
      <div className="absolute w-[43px] h-[43px] border border-[#0184FF] shadow-[0_20px_56px_0_rgba(2,132,255,0.29)] flex items-center justify-center bg-white p-2.5 rounded-[30px] border-solid right-4 top-[3px]">
        <div
          dangerouslySetInnerHTML={{
            __html: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.91 10.72H14.82V3.52002C14.82 1.84002 13.91 1.50002 12.8 2.76002L12 3.67002L5.23 11.37C4.3 12.42 4.69 13.28 6.09 13.28H9.18V20.48C9.18 22.16 10.09 22.5 11.2 21.24L12 20.33L18.77 12.63C19.7 11.58 19.31 10.72 17.91 10.72Z" fill="url(#paint0_linear_flash)"/>
              <defs>
                <linearGradient id="paint0_linear_flash" x1="12" y1="1.99915" x2="12" y2="22.0009" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0184FF"/>
                  <stop offset="1" stopColor="#0183FF"/>
                </linearGradient>
              </defs>
            </svg>`
          }}
        />
      </div>
    </div>
  );
};
