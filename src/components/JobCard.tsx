import React from 'react';

export const JobCard: React.FC = () => {
  return (
    <div className="w-full h-[152px] flex justify-between items-start bg-white p-6 rounded-xl max-md:w-full max-md:flex-col max-md:gap-4 max-md:h-auto max-sm:p-4">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3">
          <h2 className="text-[#0E1216] text-[28px] font-bold leading-[33.6px] max-sm:text-2xl">
            Product Designer - ITO Digital Agency
          </h2>
          <div className="text-[#8B939C] text-lg leading-[21.6px] max-sm:text-base">
            <span className="font-semibold text-[#0E1216]">Acme Corp</span>
            <span className="font-bold text-[#0E1216]"> - </span>
            <span className="font-normal text-[#8B939C]">Anywhere, USA</span>
          </div>
        </div>
        <div className="text-[#848487] text-base font-normal leading-6">
          Saved 17 minutes ago
        </div>
      </div>
      
      <button className="flex justify-center items-center gap-1.5 cursor-pointer px-5 py-3.5 rounded-[30px] bg-gradient-to-b from-[#0184FF] to-[#0183FF] hover:opacity-90 transition-opacity max-sm:w-full max-sm:justify-center">
        <div>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 3.75V14.25" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3.75 9H14.25" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="text-white text-lg font-semibold leading-[21.6px]">
          Add Salary Range
        </div>
      </button>
    </div>
  );
};
