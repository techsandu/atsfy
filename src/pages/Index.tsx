import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { JobCard } from '@/components/JobCard';
import { TabNavigation } from '@/components/TabNavigation';
import { JobDescription } from '@/components/JobDescription';
import { SalesReport } from '@/components/SalesReport';
import { HardSkills } from '@/components/HardSkills';

const Index = () => {
  return (
    <div className="flex w-[1440px] h-[1375px] relative bg-[#F9F9F9] max-md:w-full max-md:flex-col">
      <Sidebar />

      <main className="flex-1 flex flex-col gap-6 px-8 py-0 max-md:p-4 max-sm:p-3">
        <Header />

        <JobCard />

        <TabNavigation />

        <div className="flex items-start gap-6 w-[1116px] h-[981px] max-md:w-full max-md:flex-col max-md:h-auto">
          <JobDescription />

          <aside className="flex flex-col gap-6 max-md:w-full">
            <SalesReport />
            <HardSkills />
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Index;
