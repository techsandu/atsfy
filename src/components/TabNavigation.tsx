import React, { useState } from 'react';

export const TabNavigation: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Bookmarked');
  
  const tabs = [
    'Bookmarked',
    'Applying', 
    'Interviewing',
    'Negotiating',
    'Accepted'
  ];

  return (
    <div className="flex items-start gap-[-1px] w-[736px] h-[54px] max-md:w-full max-md:overflow-x-auto max-sm:gap-2">
      {tabs.map((tab, index) => (
        <div 
          key={tab}
          className="flex flex-col items-start relative cursor-pointer"
          onClick={() => setActiveTab(tab)}
        >
          <div className={`relative ${index === 0 ? 'w-[136px]' : index === tabs.length - 1 ? 'w-[136px]' : 'w-[136px]'} h-[54px]`}>
            {index === 0 && activeTab === tab ? (
              <svg width="136" height="54" viewBox="0 0 136 54" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M27 0.5C12.3645 0.5 0.5 12.3645 0.5 27C0.5 41.6355 12.3645 53.5 27 53.5H119.212L133.979 29.3477C134.86 27.9067 134.86 26.0933 133.979 24.6523L119.212 0.5H27Z" fill="white" stroke="url(#paint0_linear_320_12351)"/>
                <defs>
                  <linearGradient id="paint0_linear_320_12351" x1="68" y1="0" x2="68" y2="54" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0184FF"/>
                    <stop offset="1" stopColor="#0183FF"/>
                  </linearGradient>
                </defs>
              </svg>
            ) : index === tabs.length - 1 ? (
              <svg width="136" height="54" viewBox="0 0 151 54" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0H124C138.912 0 151 12.0883 151 27C151 41.9117 138.912 54 124 54H0L18 27L0 0Z" fill="#E9EFF6"/>
              </svg>
            ) : (
              <svg width="136" height="54" viewBox="0 0 150 54" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0H16.9375H25.875H43.75H79.5H115.25H130.466C132.128 0 133.682 0.826275 134.612 2.20464L149.149 23.7639C150.271 25.4281 150.289 27.6021 149.195 29.2849L134.604 51.7256C133.681 53.1442 132.104 54 130.412 54H0L15.2238 30.6307C16.2715 29.0223 16.306 26.9561 15.3125 25.3136L0 0Z" fill="#E9EFF6"/>
              </svg>
            )}
          </div>
          <div className={`absolute left-1/2 top-4 -translate-x-1/2 text-lg font-semibold leading-[21.6px] text-center max-sm:text-sm ${
            activeTab === tab ? 'text-[#0184FF] bg-clip-text' : 'text-[#8B939C]'
          }`}>
            {tab}
          </div>
        </div>
      ))}
    </div>
  );
};
