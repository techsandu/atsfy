import React, { useState } from 'react';

export const SkillsSection: React.FC = () => {
  const [skills, setSkills] = useState([
    'Adobe Photoshop',
    'Dashboard',
    'Interaction Design',
    'UI',
    'Date Visualization',
    'Experience Design',
    'Adobe XD',
    'UX',
    'Graphic Design',
    'Information Architecture'
  ]);

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleAddSkill = () => {
    const newSkill = prompt('Enter new skill:');
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
    }
  };

  const skillRows = [
    skills.slice(0, 4),
    skills.slice(4, 8),
    skills.slice(8)
  ];

  return (
    <section className="w-[688px] border-l-[#0184FF] h-60 bg-[#F9F9F9] m-6 p-4 rounded-[0_12px_12px_0] border-l border-solid max-sm:w-[calc(100%_-_48px)] max-sm:mx-6 max-sm:my-4">
      <div className="flex w-[656px] justify-between items-start mb-4 pb-3 border-b-[#EBEBEB] border-b border-solid max-sm:w-full max-sm:flex-col max-sm:gap-4">
        <h4 className="text-[#0E1216] text-xl font-bold leading-6">
          Skills
        </h4>
        <div className="flex justify-end items-start gap-6 max-sm:justify-start">
          <button 
            onClick={handleAddSkill}
            className="hover:bg-gray-200 p-1 rounded"
            aria-label="Add skill"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19" stroke="#0E1216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 12H19" stroke="#0E1216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-3 mt-4">
        {skillRows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-start gap-3 max-sm:flex-wrap">
            {row.map((skill) => (
              <div key={skill} className="flex items-center gap-2 bg-white px-4 py-[11px] rounded-[45px]">
                <span className="text-[#0E1216] text-base font-semibold leading-[19.2px]">
                  {skill}
                </span>
                <button 
                  onClick={() => handleRemoveSkill(skill)}
                  className="hover:bg-gray-100 p-1 rounded-full"
                  aria-label={`Remove ${skill}`}
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.8125 15.8125L6.1875 6.1875M15.8125 6.1875L6.1875 15.8125" stroke="#0E1216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
