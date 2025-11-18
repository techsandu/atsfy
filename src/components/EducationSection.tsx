import React, { useState } from 'react';

interface Education {
  id: string;
  degree: string;
  school: string;
  year: string;
}

export const EducationSection: React.FC = () => {
  const [education, setEducation] = useState<Education[]>([
    {
      id: '1',
      degree: 'BFA Industrial Design - UX Design',
      school: 'Rhode Island School',
      year: '2016'
    }
  ]);

  const handleAddEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      degree: 'New Degree',
      school: 'School Name',
      year: 'Year'
    };
    setEducation([...education, newEducation]);
  };

  const handleEditEducation = (id: string) => {
    console.log('Edit education:', id);
  };

  return (
    <section className="w-[688px] border-l-[#0184FF] h-[139px] bg-[#F9F9F9] m-6 p-4 rounded-[0_12px_12px_0] border-l border-solid max-sm:w-[calc(100%_-_48px)] max-sm:mx-6 max-sm:my-4">
      <div className="flex w-[656px] justify-between items-start mb-4 pb-3 border-b-[#EBEBEB] border-b border-solid max-sm:w-full max-sm:flex-col max-sm:gap-4">
        <h4 className="text-[#0E1216] text-xl font-bold leading-6">
          Education
        </h4>
        <div className="flex justify-end items-start gap-6 max-sm:justify-start">
          <button 
            onClick={handleAddEducation}
            className="hover:bg-gray-200 p-1 rounded"
            aria-label="Add education"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19" stroke="#0E1216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 12H19" stroke="#0E1216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button 
            onClick={() => handleEditEducation('all')}
            className="hover:bg-gray-200 p-1 rounded"
            aria-label="Edit education"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.1076 5.2137L5.92186 12.5427C5.65054 12.821 5.38797 13.3693 5.33545 13.7488L5.01161 16.4813C4.89783 17.4681 5.63303 18.1428 6.64831 17.9741L9.46658 17.5103C9.86043 17.4428 10.4118 17.1645 10.6832 16.8777L17.8689 9.54871C19.1117 8.28363 19.6719 6.84144 17.7376 5.07876C15.8121 3.33295 14.3504 3.94862 13.1076 5.2137Z" stroke="#0E1216" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 7C12.3156 9.14369 13.9596 10.7825 16 11" stroke="#0E1216" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 20H19" stroke="#0E1216" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-3">
        {education.map((edu) => (
          <div key={edu.id}>
            <h5 className="text-[#0E1216] text-lg font-semibold leading-[21.6px]">
              {edu.degree}
            </h5>
            <div className="text-[#8B939C] text-sm font-normal leading-[21px]">
              {edu.school} - {edu.year}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
