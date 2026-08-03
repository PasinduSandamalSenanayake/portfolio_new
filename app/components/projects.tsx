"use client";

import Image from "next/image";
import { useState, useRef } from "react";

export default function Projects() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const projectsList = [
    {
      id: "01",
      category: "Mobile App",
      title: "Volley Ball Team Management App",
      tech: "Flutter, Dart, Firebase, Firestore, Provider",
      image: "/12.png", 
      // Note: No link provided here, so the button will hide
    },
    {
      id: "02",
      category: "Web",
      title: "Promodoor.live",
      tech: "Next.js,Tailwind CSS, Firebase, Firestore",
      image: "/13.png", 
      link: "https://promodoor.live" // <-- ADDED OPTIONAL LINK
    },
    {
      id: "03",
      category: "Mobile App",
      title: "Paddy Guard - Paddy Disease Detection App",
      tech: "Flutter, Dart, TensorFlow Lite, Firebase, Firestore",
      image: "/14.png", 
      // link: "https://promodoor.live" // <-- ADDED OPTIONAL LINK
    },
    {
      id: "04",
      category: "Web",
      title: "Movie Recommendation System using ML",
      tech: "streamlit, Python, Pandas, Scikit-learn, Matplotlib, NLP",
      image: "/movie.png", 
      // link: "https://promodoor.live" // <-- ADDED OPTIONAL LINK
    },
  ];

  // --- Mouse Drag to Scroll Logic ---
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeftPos(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDown(false);
  const handleMouseUp = () => setIsDown(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; 
    scrollRef.current.scrollLeft = scrollLeftPos - walk;
  };

  // --- Active Dot Detection Logic ---
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollCenter = container.scrollLeft + container.clientWidth / 2;
    
    let closestIndex = 0;
    let minDistance = Infinity;

    // Loop through children to find which card is in the center
    Array.from(container.children).forEach((child: any, childIndex) => {
      // Skip the invisible spacer divs at the beginning (0) and end
      if (childIndex === 0 || childIndex === container.children.length - 1) return; 
      
      const projectIndex = childIndex - 1; // Offset by 1 because of the front spacer
      const childCenter = child.offsetLeft - container.offsetLeft + child.clientWidth / 2;
      const distance = Math.abs(childCenter - scrollCenter);
      
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = projectIndex;
      }
    });

    setActiveIndex(closestIndex);
  };

  // --- Click Dot to Scroll Logic ---
  const scrollToCard = (index: number) => {
    if (!scrollRef.current) return;
    // Add 1 to the index to account for the left spacer div
    const card = scrollRef.current.children[index + 1] as HTMLElement;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section id="projects" className="relative w-full py-24 bg-black flex flex-col z-20 overflow-hidden">
      
      {/* Section Header */}
      <div className="text-center mb-16 px-12 md:px-32 lg:px-40">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          <span className="text-white">I Make Incredible</span><br />
          <span className="text-blue-500">Projects</span>
        </h2>
      </div>

      {/* Horizontal Scrolling Container */}
      <div 
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onScroll={handleScroll}
        className={`flex overflow-x-auto gap-6 w-full pb-8 pt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] transition-all duration-300 ${
          isDown ? 'snap-none cursor-grabbing' : 'snap-x snap-mandatory cursor-grab'
        }`}
      >
        
        {/* LEFT INVISIBLE SPACER */}
        <div className="shrink-0 w-6 md:w-[104px] lg:w-[136px] snap-center aria-hidden='true'"></div>

        {projectsList.map((project, index) => (
          
          <div 
            key={`project-${index}`}
            className="relative select-none shrink-0 w-[85vw] max-w-[320px] md:max-w-[360px] h-[480px] bg-[#0c0c0e] rounded-[2rem] p-8 flex flex-col justify-between snap-center border border-white/5 overflow-hidden group"
          >
            {/* The Blue Glowing Bottom Gradient */}
            <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-blue-700/40 via-blue-800/10 to-transparent z-0 opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

            {/* Card Content */}
            <div className="relative z-10 flex flex-col h-full pointer-events-none">
              
              <div className="flex justify-between items-start mb-6">
                <span className="text-5xl font-bold text-white tracking-tighter">
                  {project.id}
                </span>
                <span className="text-sm font-medium text-white/80 mt-2">
                  {project.category}
                </span>
              </div>

              <div className="flex-1">
                {/* --- UPDATED TITLE AREA --- */}
                <div className="flex items-start justify-between gap-3 mb-6 pr-2">
                  <h3 className="text-2xl font-bold text-white leading-tight">
                    {project.title}
                  </h3>
                  
                  {/* Conditional Live Link Button */}
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      title="Visit Live Site"
                      // pointer-events-auto allows this to be clicked despite the parent container!
                      className="pointer-events-auto shrink-0 flex items-center justify-center p-2 rounded-full bg-white/5 hover:bg-blue-500 text-white/70 hover:text-white border border-white/10 hover:border-transparent transition-all duration-300"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </a>
                  )}
                </div>
                {/* --------------------------- */}
                
                <p className="text-xs text-gray-500 mb-1">Technologies used</p>
                <p className="text-sm text-gray-300 leading-relaxed pr-2 line-clamp-2">
                  {project.tech}
                </p>
              </div>

              <div className="relative w-full h-[180px] rounded-xl overflow-hidden mt-6 shadow-2xl shadow-black pointer-events-auto">
                <div className="absolute inset-0 bg-blue-950 flex items-center justify-center text-blue-800 text-xs">
                  Image Placeholder
                </div>
                
                <Image 
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  draggable={false}
                />
              </div>

            </div>
          </div>
        ))}

        {/* RIGHT INVISIBLE SPACER */}
        <div className="shrink-0 w-6 md:w-[104px] lg:w-[136px] snap-center aria-hidden='true'"></div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center items-center gap-3 mt-6">
        {projectsList.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToCard(index)}
            aria-label={`Go to project ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index 
                ? 'w-8 bg-blue-500' 
                : 'w-2 bg-gray-600 hover:bg-gray-400' 
            }`}
          />
        ))}
      </div>

    </section>
  );
}