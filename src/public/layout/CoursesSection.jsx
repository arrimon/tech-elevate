import React, { useState } from 'react';
import SectionHeader from "@/public/components/SectionHeader.jsx";
import CourseCard from "@/public/components/CourseCard.jsx";

// Image Imports remain the same based on your Ubuntu path
import dataCenterImg from "@/assets/courses/data-center.png";
import universityImg from "@/assets/courses/university-at.png";
import polytechnicImg from "@/assets/courses/polytechnic.png";
import redhatImg from "@/assets/courses/redhat.png";
import webImg from "@/assets/courses/web.png";
import aiImg from "@/assets/courses/ai.png";
import motionImg from "@/assets/courses/motion.png";
import graphicsImg from "@/assets/courses/graphics.png";
import threeDImg from "@/assets/courses/3d.png";

const courseData = [
  { id: 1, image: dataCenterImg, category: "Web & Software", duration: "3 Months", title: "Datacenter Internship Program", reviews: "8K", price: "5500", rating: 5 },
  { id: 2, image: universityImg, category: "Web & Software", duration: "3 Months", title: "University Attachment Program", reviews: "8K", price: "3500", rating: 5 },
  { id: 3, image: polytechnicImg, category: "Web & Software", duration: "3 Months", title: "Polytech. Institute Attachment", reviews: "8K", price: "6500", rating: 5 },
  { id: 4, image: redhatImg, category: "Web & Software", duration: "3 Months", title: "Red Hat Certified Engineer", reviews: "8K", price: "4500", rating: 5 },
  { id: 5, image: webImg, category: "Web & Software", duration: "3 Months", title: "Web Development with PHP", reviews: "8K", price: "9500", rating: 5 },
  { id: 6, image: aiImg, category: "Digital Marketing", duration: "3 Months", title: "Artificial Intelligence Executive", reviews: "8K", price: "5500", rating: 5 },

  { id: 7, image: graphicsImg, category: "Graphics & Multimedia", duration: "3 Months", title: "Graphics Designer with PS & AI", reviews: "8K", price: "5500", rating: 5 },
  { id: 8, image: motionImg, category: "Graphics & Multimedia", duration: "3 Months", title: "Motion Design & Video Editing", reviews: "8K", price: "5500", rating: 5 },
  { id: 9, image: threeDImg, category: "3D Animation & Visualization", duration: "3 Months", title: "3D Modelling", reviews: "8K", price: "5500", rating: 5 }
];

const categories = ["All Course", "Graphics & Multimedia", "Web & Software", "Digital Marketing", "3D Animation & Visualization"];

const CoursesSection = () => {
  const [activeTab, setActiveTab] = useState("All Course");

  const filteredCourses = activeTab === "All Course" 
    ? courseData 
    : courseData.filter(course => course.category === activeTab);

  return (
    <section className="w-full py-20 bg-[#fcfdfe] relative overflow-hidden">
      {/* PROFESSIONAL BACKGROUND GLOW (Matching photo image_2ee365.jpg) */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#00a79d]/5 rounded-full blur-[120px] -mr-96 -mt-40 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#2bb673]/5 rounded-full blur-[100px] -ml-64 -mb-32 pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="mb-14">
          <SectionHeader 
            title={<>Courses <span className="font-extrabold text-black">Offered</span></>}
            subtitle="We have designed our courses with the most demanding professional skills."
            align="center"
          />
        </div>

        {/* Professional Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-16 border-b border-gray-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`text-[15px] font-bold pb-5 relative transition-all duration-300 ${
                activeTab === cat ? "text-[#00a79d]" : "text-gray-900 hover:text-[#00a79d]/70"
              }`}
            >
              {cat}
              {activeTab === cat && (
                <div className="absolute bottom-[-1px] left-0 w-full h-[3px] bg-[#00a79d] rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Optimized Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;