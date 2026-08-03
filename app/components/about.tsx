"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for the slide-in animation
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

  // Lock the background scroll when the modal is open
  useEffect(() => {
    if (showResume) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [showResume]);

  return (
    <>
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
          
          {/* Resume Preview Button */}
          <button 
            onClick={() => setShowResume(true)}
            className="mt-10 px-8 py-3 rounded-full border border-blue-500 text-white font-medium flex items-center gap-3 bg-blue-900/20 shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:bg-blue-800/30 transition-all duration-300 group"
          >
            Preview Resume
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
          </button>
        </div>

      </section>

      {/* The Resume Preview Modal Overlay */}
      {showResume && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-10 animate-[fadeIn_0.3s_ease-in-out]">
          
          {/* Modal Container */}
          <div className="relative w-full max-w-5xl h-full bg-[#0c0c0e] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            
            {/* Modal Header bar */}
            <div className="flex justify-between items-center p-4 border-b border-white/5 bg-black/50">
              <h3 className="text-white font-medium tracking-wide">Resume Preview</h3>
              
              {/* Close Button */}
              <button 
                onClick={() => setShowResume(false)}
                className="text-gray-400 hover:text-white bg-white/5 hover:bg-red-500/20 hover:border-red-500 border border-transparent p-2 rounded-lg transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Resume viewer with Object tag and Fallback */}
            <div className="flex-1 w-full bg-[#1a1a1a] relative">
              <object 
                data="/resume.pdf" 
                type="application/pdf" 
                className="w-full h-full absolute inset-0"
              >
                {/* Fallback UI: Shows up ONLY if IDM intercepts the PDF or if the browser doesn't support inline PDFs (like most mobile phones) */}
                <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-[#0c0c0e]">
                  <svg className="w-16 h-16 text-gray-500 mb-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                  <p className="text-gray-300 text-lg mb-2">Browser preview is blocked or unavailable.</p>
                  <p className="text-gray-500 text-sm mb-6 max-w-md">Download managers (like IDM) or mobile browsers often block PDF previews. You can safely download it below.</p>
                  
                  <a 
                    href="/resume.pdf" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    Download Resume PDF
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                  </a>
                </div>
              </object>
            </div>

          </div>
          
          {/* Click outside to close */}
          <div 
            className="absolute inset-0 -z-10" 
            onClick={() => setShowResume(false)}
            aria-hidden="true"
          ></div>
        </div>
      )}
    </>
  );
}