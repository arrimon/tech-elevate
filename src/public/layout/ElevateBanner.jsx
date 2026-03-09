import React from "react";
// Utilizing the @ alias for your Ubuntu development environment
import elevatePhoto from "@/assets/elevate-photo.png"; 

const ElevateBanner = () => {
  return (
    <section className="w-full py-12 md:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        
        {/* PROFESSIONAL UPGRADES:
            - Added 'group' for child animations.
            - Refined height to 400px for a more cinematic feel.
            - Added a subtle border to define the container edges.
        */}
        <div className="relative w-full h-[280px] md:h-[400px] rounded-[32px] md:rounded-[60px] overflow-hidden shadow-2xl group border border-gray-100 transition-all duration-700 ease-in-out">
          
          {/* IMAGE ANIMATION:
              - Added 'transition-transform' and 'duration-1000'.
              - 'group-hover:scale-105' creates a premium, slow-motion zoom effect.
          */}
          <img 
            src={elevatePhoto} 
            alt="Elevate Your Career" 
            className="w-full h-full object-cover block transition-transform duration-1000 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* PROFESSIONAL OVERLAY:
              - Used a dynamic gradient instead of a flat color.
              - The overlay is slightly darker at the bottom for visual depth.
          */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-[#006A4E]/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none"></div>
          
        </div>

      </div>
    </section>
  );
};

export default ElevateBanner;