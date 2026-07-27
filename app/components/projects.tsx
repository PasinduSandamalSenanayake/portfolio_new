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
      category: "Web",
      title: "Algorithm-Based Web Game",
      tech: "Next.js, React, Tailwind CSS, Python",
      image: "/project-1.png", 
    },
    {
      id: "02",
      category: "Analytics",
      title: "Tourism Sector Spatial Mapping",
      tech: "R, RStudio, GIS, Multiple Linear Regression",
      image: "/project-2.png",
    },
    {
      id: "03",
      category: "Web",
      title: "Full-Stack Task Management",
      tech: "Laravel, React, MySQL, REST APIs",
      image: "/project-3.png",
    },
    {
      id: "04",
      category: "Design",
      title: "Interactive Data Visualizations",
      tech: "JavaScript, D3.js, Figma, CSS Animations",
      image: "/project-4.png",
    },
    {
      id: "05",
      category: "Design",
      title: "Advanced Dashboard UI",
      tech: "React, Tailwind, Framer Motion",
      image: "/project-5.png",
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

      {/* Horizontal Scrolling Container - Removed PX padding here so cards bleed to the screen edge! */}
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
        
        {/* LEFT INVISIBLE SPACER: 
            Matches the px-12/32/40 alignment minus the gap space, 
            pushing the first card to the exact starting line of your header. */}
        <div className="shrink-0 w-6 md:w-[104px] lg:w-[136px] snap-center aria-hidden='true'"></div>

        {projectsList.map((project, index) => (
          
          <div 
            // Using index as the key guarantees it will NEVER throw a duplicate ID error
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
                <h3 className="text-2xl font-bold text-white mb-6 leading-tight pr-4">
                  {project.title}
                </h3>
                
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

        {/* RIGHT INVISIBLE SPACER: Ensures the final card can be scrolled to the center of the screen */}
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