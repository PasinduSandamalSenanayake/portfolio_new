"use client";

import { useState } from "react";

export default function Education() {
  // Toggle state: defaults to 'education' first
  const [activeTab, setActiveTab] = useState("education");

  // Your personalized academic data
  const educationData = [
    {
      id: 1,
      title: "BSc (Hons) in Computing",
      institution: "Coventry University & NIBM",
      year: "2025",
      desc: "Completed degree program focusing on software engineering principles, full-stack development methodologies, and advanced computing research.",
    },
    {
      id: 2,
      title: "Higher National Diploma in Software Engineering",
      institution: "Coventry University & NIBM",
      year: "2023",
      desc: "Completed degree program focusing on software engineering principles, full-stack development methodologies, and advanced computing research.",
    },
    {
      id: 3,
      title: "Diploma in Software Engineering",
      institution: "Coventry University & NIBM",
      year: "2021",
      desc: "Completed degree program focusing on software engineering principles, full-stack development methodologies, and advanced computing research.",
    }
  ];

  // Your personalized professional data
  const experienceData = [
    {
      id: 1,
      title: "Digital Content Creator",
      institution: "YouTube",
      year: "Now",
      desc: "Managing content platforms focused on data-driven infographics. Handling channel branding, metadata SEO, and video content strategy.",
    },
    {
      id: 2,
      title: "Mathematics Tutor",
      institution: "Independent",
      year: "2026",
      desc: "Providing professional educational services and structured tutoring for primary and secondary school students with a focus on core concepts.",
    },
    {
      id: 3,
      title: "Full-Stack Analyst",
      institution: "Freelance",
      year: "2025",
      desc: "Built full-stack applications using Next.js, React, and Laravel. Conducted spatial mapping and regression analysis using R and GIS.",
    }
  ];

  const currentData = activeTab === "education" ? educationData : experienceData;

  return (
    <section id="education" className="relative w-full py-24 bg-black flex flex-col items-center z-20 px-8 md:px-12 lg:px-24">
      
      {/* Dynamic Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          <span className="text-blue-500">My Background</span><br />
          <span className="text-white capitalize">{activeTab}</span>
        </h2>
      </div>

      {/* Toggle Switch */}
      <div className="flex justify-center mb-20 z-20">
        <div className="bg-[#0c0c0e] border border-white/5 p-1.5 rounded-full flex gap-1 shadow-lg shadow-black/50">
          
          {/* Education Button */}
          <button
            onClick={() => setActiveTab('education')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === 'education' 
                ? 'bg-blue-900/30 text-blue-400' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Education
            {/* Graduation Cap SVG */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
              <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
            </svg>
          </button>

          {/* Experience Button */}
          <button
            onClick={() => setActiveTab('experience')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === 'experience' 
                ? 'bg-blue-900/30 text-blue-400' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Experience
            {/* Briefcase SVG */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
            </svg>
          </button>
          
        </div>
      </div>

      {/* Timeline Layout */}
      <div className="relative w-full max-w-6xl mx-auto">
        
        {/* Desktop: Center Vertical Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-900/20 via-blue-700/50 to-blue-500 -translate-x-1/2 rounded-full"></div>
        
        {/* Desktop: Glowing Dot at the bottom of the line */}
        <div className="hidden md:block absolute left-1/2 bottom-0 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_15px_#3b82f6] -translate-x-1/2 translate-y-2"></div>

        {/* Timeline Items Wrapper with smooth fade transition */}
        <div 
          key={activeTab} // Changing the key triggers the fade-in animation when toggling
          className="flex flex-col gap-12 md:gap-20 relative z-10 animate-[fadeIn_0.5s_ease-in-out]"
        >
          {currentData.map((item) => (
            <div key={item.id} className="flex flex-col md:flex-row w-full group">
              
              {/* Left Side (Title, Company, & Year) */}
              <div className="md:w-1/2 flex flex-col md:grid md:grid-cols-[1fr_120px] md:pr-12 lg:pr-20 mb-6 md:mb-0 gap-4 md:gap-8 items-start">
                
                {/* Title & Institution */}
                <div className="text-left w-full">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-blue-500 font-medium text-sm md:text-base">
                    {item.institution}
                  </p>
                </div>

                {/* Year */}
                <div className="text-3xl md:text-4xl font-bold text-white text-left w-full">
                  {item.year}
                </div>

              </div>

              {/* Right Side (Description) */}
              <div className="md:w-1/2 md:pl-12 lg:pl-20 flex items-start relative">
                 
                 {/* Mobile-only Line & Dot (appears on the left of the description on small screens) */}
                 <div className="absolute left-0 top-2 bottom-[-30px] w-[2px] bg-blue-900/50 md:hidden"></div>
                 <div className="absolute left-[-3px] top-2 w-2 h-2 bg-blue-500 rounded-full md:hidden"></div>
                 
                 <p className="text-gray-400 leading-relaxed text-sm md:text-base pl-6 md:pl-0 max-w-sm">
                   {item.desc}
                 </p>
              </div>

            </div>
          ))}
        </div>
      </div>

    </section>
  );
}