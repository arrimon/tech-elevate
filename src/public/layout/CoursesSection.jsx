import React, { useState, useMemo } from 'react';
import SectionHeader from "@/public/components/SectionHeader.jsx";
import CourseCard from "@/public/components/CourseCard.jsx";
import { courseData } from "../data/courseData";

const CoursesSection = () => {
  const [activeTab, setActiveTab] = useState("All Course");

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(courseData.map(course => course.category))];
    return ["All Course", ...uniqueCategories];
  }, []);

  const filteredCourses = useMemo(() => {
    return activeTab === "All Course" 
      ? courseData 
      : courseData.filter(course => course.category === activeTab);
  }, [activeTab]);

  return (
    <section className="w-full py-12 md:py-20 bg-[#fcfdfe] relative overflow-hidden">
      {/* Responsive Background Glows */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-[#00a79d]/5 rounded-full blur-[80px] md:blur-[120px] -mr-40 md:-mr-96 -mt-20 md:-mt-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[250px] md:w-[600px] h-[250px] md:h-[600px] bg-[#2bb673]/5 rounded-full blur-[60px] md:blur-[100px] -ml-20 md:-ml-64 -mb-20 md:-mb-32 pointer-events-none" />
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="mb-10 md:mb-14">
          <SectionHeader 
            title={<>Courses <span className="font-extrabold text-black">Offered</span></>}
            subtitle="We have designed our courses with the most demanding professional skills. The knowledge, experience, and expertise gained through the program will ensure your desired job in the global market."
            align="center"
          />
        </div>

        {/* RESPONSIVE TAB NAVIGATION: Wraps into 2+ lines on mobile */}
<div className="w-full border-b border-gray-100 mb-10 md:mb-16">
  <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 md:gap-x-12 px-2 pb-1">
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => setActiveTab(cat)}
        className={`text-[14px] md:text-[15px] font-bold pb-2 md:pb-5 relative transition-all duration-300 whitespace-nowrap ${
          activeTab === cat ? "text-[#00a79d]" : "text-gray-400 hover:text-gray-900"
        }`}
      >
        {cat}
        {/* Underline logic */}
        <div className={`absolute bottom-[-1px] left-0 h-[2px] md:h-[3px] bg-[#00a79d] rounded-t-full transition-all duration-300 ${
          activeTab === cat ? "w-full opacity-100" : "w-0 opacity-0"
        }`} />
      </button>
    ))}
  </div>
</div>

        {/* RESPONSIVE GRID: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 xl:gap-10">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div key={course.id} className="flex justify-center">
                <CourseCard {...course} />
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-gray-400">
              No courses found in this category.
            </div>
          )}
        </div>
      </div>

      {/* Tailwind CSS for hiding scrollbars while allowing scroll */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default CoursesSection;