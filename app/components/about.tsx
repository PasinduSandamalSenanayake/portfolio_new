"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (sectionRef.current) observer.unobserve(sectionRef.current);
        }
      },
      { threshold: 0.2 } 
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative w-full min-h-[90vh] flex flex-col md:flex-row items-center justify-between px-12 md:px-32 lg:px-40 py-20 z-20 overflow-hidden"
    >
        
      {/* Left Side: Image - Starts in the middle (pushed right) and slides OUT to the LEFT */}
      <div 
        className={`relative w-full md:w-1/2 flex justify-center md:justify-start transition-all duration-[1200ms] ease-out ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-[150px] md:translate-x-[250px]"
        }`}
      >
        <div className="relative z-10 w-[300px] md:w-[400px] h-[450px] md:h-[550px]">
          {/* Background Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] md:w-[350px] h-[300px] md:h-[400px] bg-blue-600/30 rounded-full blur-[100px] md:blur-[120px] -z-10"></div>
          
          <Image 
            src="/new_image.png" 
            alt="Sandamal Senanayake" 
            fill 
            className="object-cover object-bottom"
          />
          {/* Bottom Gradient Overlay */}
          <div className="absolute bottom-0 left-0 w-full h-[35%] bg-gradient-to-t from-black via-black/80 to-transparent z-20"></div>
        </div>
      </div>

      {/* Right Side: Text & Button - Starts in the middle (pushed left) and slides OUT to the RIGHT */}
      <div 
        className={`w-full md:w-1/2 mt-16 md:mt-0 flex flex-col items-start text-left md:pl-10 transition-all duration-[1200ms] delay-200 ease-out ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-[150px] md:-translate-x-[250px]"
        }`}
      >
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
          <span className="text-blue-500">Creativity</span><br />
          Is My Passion
        </h2>
        
        <p className="text-gray-300 mt-6 text-base md:text-lg max-w-lg leading-relaxed">
          I'm a <span className="text-blue-400 font-medium">full-stack developer and data analyst</span> passionate about experimenting with <span className="text-blue-400 font-medium">Next.js and data modeling</span>. Driven by learning and curiosity, I'm always looking to explore and learn new development and analytical skills.
        </p>
        
        {/* Glowing Resume Button */}
        <a 
          href="/resume.pdf" 
          target="_blank"
          className="mt-10 px-8 py-3 rounded-full border border-blue-500 text-white font-medium flex items-center gap-3 bg-blue-900/20 shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:bg-blue-800/30 transition-all duration-300 group"
        >
          Resume
          {/* Document Icon inside button */}
          <svg 
            className="w-4 h-4 text-white group-hover:text-blue-200 transition-colors" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            viewBox="0 0 24 24"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </a>
      </div>

    </section>
  );
}