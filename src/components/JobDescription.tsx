import React, { useState } from 'react';
import { ExperienceSection } from './ExperienceSection';
import { EducationSection } from './EducationSection';
import { SkillsSection } from './SkillsSection';

export const JobDescription: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  const contactInfo = [
    'nimur24@gmail.com',
    '+880 123 456 789',
    'Rampur, Dhaka, Bangladesh'
  ];

  return (
    <div className="w-[736px] h-[981px] relative bg-white rounded-2xl max-md:w-full max-md:h-auto">
      {isExpanded && (
        <>
          <div className="w-[720px] h-[91px] flex justify-between items-start bg-[#F0F8FF] m-2 p-4 rounded-xl max-sm:w-[calc(100%_-_16px)] max-sm:flex-col max-sm:gap-4 max-sm:h-auto">
            <div className="flex flex-col gap-2">
              <h3 className="text-[#0E1216] text-[25px] font-bold leading-[30px]">
                Job Description
              </h3>
              <div className="text-[#818181] text-sm font-semibold leading-[21px]">
                Senior Product Designer
              </div>
            </div>
            <button 
              onClick={() => setIsExpanded(false)}
              className="hover:bg-gray-100 p-1 rounded"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.25 17.25L6.75 6.75M17.25 6.75L6.75 17.25" stroke="#0E1216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="flex items-start gap-2 w-[547px] h-[37px] mt-4 px-6 py-0 max-sm:flex-col max-sm:gap-2 max-sm:w-[calc(100%_-_48px)] max-sm:h-auto">
            {contactInfo.map((info, index) => (
              <div key={index} className="flex justify-center items-center bg-[#F9F9F9] px-4 py-2 rounded-[40px]">
                <div className="text-[#8B939C] text-sm font-semibold leading-[21px]">
                  {info}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 w-[688px] mt-6 px-6 py-0 max-sm:w-[calc(100%_-_48px)] max-sm:mx-6 max-sm:my-4">
            <h4 className="text-[#0E1216] text-xl font-bold leading-6">
              About
            </h4>
            <p className="w-[688px] text-[#818181] text-sm font-normal leading-[21px] text-justify">
              We are searching for a passionate product designer to join our team and develop various new products for customers. They will work alongside a team of engineers and other professionals to design products to specification and deliver them on time. The Product Designer's responsibilities include doing thorough market research to determine customer needs and preferences.
            </p>
          </div>

          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
        </>
      )}
    </div>
  );
};
