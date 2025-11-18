import React, { useState } from 'react';

interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
}

export const ExperienceSection: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: '1',
      title: 'Senior Product Designer',
      company: 'Nimur - UI/UX Design Agency',
      location: 'Dhaka, Bangladesh',
      period: '(02/08/2021 - present)'
    },
    {
      id: '2',
      title: 'Product Designer',
      company: 'Lunchbox',
      location: 'Dhaka, Bangladesh',
      period: '(02/08/2021 - present)'
    }
  ]);

  const handleAddExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      title: 'New Position',
      company: 'Company Name',
      location: 'Location',
      period: '(Start Date - End Date)'
    };
    setExperiences([...experiences, newExperience]);
  };

  const handleEditExperience = (id: string) => {
    console.log('Edit experience:', id);
  };

  return (
    <section className="w-[688px] border-l-[#0184FF] h-[210px] bg-[#F9F9F9] m-6 p-4 rounded-[0_12px_12px_0] border-l border-solid max-sm:w-[calc(100%_-_48px)] max-sm:mx-6 max-sm:my-4">
      <div className="flex w-[656px] justify-between items-start mb-4 pb-3 border-b-[#EBEBEB] border-b border-solid max-sm:w-full max-sm:flex-col max-sm:gap-4">
        <h4 className="text-[#0E1216] text-xl font-bold leading-6">
          Experience
        </h4>
        <div className="flex justify-end items-start gap-6 max-sm:justify-start">
          <button 
            onClick={handleAddExperience}
            className="hover:bg-gray-200 p-1 rounded"
            aria-label="Add experience"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19" stroke="#0E1216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 12H19" stroke="#0E1216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button 
            onClick={() => handleEditExperience('all')}
            className="hover:bg-gray-200 p-1 rounded"
            aria-label="Edit experiences"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.1076 5.2137L5.92186 12.5427C5.65054 12.821 5.38797 13.3693 5.33545 13.7488L5.01161 16.4813C4.89783 17.4681 5.63303 18.1428 6.64831 17.9741L9.46658 17.5103C9.86043 17.4428 10.4118 17.1645 10.6832 16.8777L17.8689 9.54871C19.1117 8.28363 19.6719 6.84144 17.7376 5.07876C15.8121 3.33295 14.3504 3.94862 13.1076 5.2137Z" stroke="#0E1216" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 7C12.3156 9.14369 13.9596 10.7825 16 11" stroke="#0E1216" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 20H19" stroke="#0E1216" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-4">
        {experiences.map((experience) => (
          <div key={experience.id} className="flex flex-col gap-3">
            <h5 className="text-[#0E1216] text-lg font-semibold leading-[21.6px]">
              {experience.title}, {experience.company}
            </h5>
            <div className="text-[#8B939C] text-sm font-normal leading-[21px]">
              {experience.location} - {experience.period}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
