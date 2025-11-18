import React, { useState } from 'react';

interface Skill {
  name: string;
  value: string;
  progress: number;
}

export const HardSkills: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [skills, setSkills] = useState<Skill[]>([
    { name: 'Sketch', value: '$2.00', progress: 59 },
    { name: '3D Modeling', value: '$1.00', progress: 35 },
    { name: 'Drawing', value: '$3.00', progress: 71 },
    { name: 'Eyes', value: '$3.00', progress: 71 }
  ]);

  const handleProgressChange = (index: number, newProgress: number) => {
    const updatedSkills = [...skills];
    updatedSkills[index].progress = Math.max(0, Math.min(100, newProgress));
    setSkills(updatedSkills);
  };

  return (
    <div className="flex h-[332px] flex-col gap-8 w-[356px] bg-white pt-4 pb-0 px-4 rounded-xl max-md:w-full">
      <div className="flex w-[324px] justify-between items-center max-sm:w-full">
        <h3 className="text-[#0E1216] text-[22px] font-bold leading-[26.4px]">
          Hard Skills
        </h3>
        <div className="w-12 h-6 relative">
          <div 
            className={`w-[42px] h-6 absolute rounded-xl left-1.5 top-0 transition-colors ${
              isEnabled ? 'bg-emerald-500' : 'bg-gray-300'
            }`} 
          />
          <button
            onClick={() => setIsEnabled(!isEnabled)}
            className={`absolute w-5 h-5 bg-white rounded-full shadow-lg transition-transform ${
              isEnabled ? 'left-[26px]' : 'left-[2px]'
            } top-[2px]`}
            aria-label="Toggle hard skills"
          />
        </div>
      </div>
      
      {skills.map((skill, index) => (
        <div key={skill.name} className="flex flex-col gap-1">
          <div className="flex w-[324px] justify-between items-start max-sm:w-full">
            <div className="text-[#0E1216] text-base font-semibold leading-[19.2px]">
              {skill.name}
            </div>
            <div className="text-[#818181] text-sm font-normal leading-[21px]">
              {skill.value}
            </div>
          </div>
          
          <div className="w-[324px] h-9 relative max-sm:w-full">
            <div className="w-[324px] h-2 absolute bg-slate-100 rounded-[5px] left-0 top-3.5 max-sm:w-full" />
            <div 
              className="h-2 absolute rounded-[5px] left-0 top-3.5 bg-gradient-to-r from-[#0184FF] to-[#0183FF]"
              style={{ width: `${skill.progress}%` }}
            />
            <div 
              className="absolute top-0 cursor-pointer"
              style={{ left: `${skill.progress}%`, transform: 'translateX(-50%)' }}
              onMouseDown={(e) => {
                const startX = e.clientX;
                const startProgress = skill.progress;
                const containerWidth = 324;
                
                const handleMouseMove = (e: MouseEvent) => {
                  const deltaX = e.clientX - startX;
                  const deltaProgress = (deltaX / containerWidth) * 100;
                  handleProgressChange(index, startProgress + deltaProgress);
                };
                
                const handleMouseUp = () => {
                  document.removeEventListener('mousemove', handleMouseMove);
                  document.removeEventListener('mouseup', handleMouseUp);
                };
                
                document.addEventListener('mousemove', handleMouseMove);
                document.addEventListener('mouseup', handleMouseUp);
              }}
            >
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="18" fill="#0184FF" fillOpacity="0.05"/>
                <circle cx="18" cy="18" r="17.5" stroke="url(#paint0_linear_handle)" />
                <circle cx="18" cy="18" r="7" fill="white" stroke="url(#paint1_linear_handle)" strokeWidth="6"/>
                <defs>
                  <linearGradient id="paint0_linear_handle" x1="18" y1="0" x2="18" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0184FF"/>
                    <stop offset="1" stopColor="#0183FF"/>
                  </linearGradient>
                  <linearGradient id="paint1_linear_handle" x1="18" y1="8" x2="18" y2="28" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0184FF"/>
                    <stop offset="1" stopColor="#0183FF"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
