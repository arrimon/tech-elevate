import React from 'react';

const SectionHeader = ({ 
  title, 
  subtitle, 
  align = 'center', 
  // Allow passing a variant: 'teal', 'green', or custom
  variant = 'teal', 
  titleColor = 'text-gray-900',
  className = "" 
}) => {
  
  // Theme map for easy dynamic coloring
  const themes = {
    teal: "#01a79d",
    green: "#2bb673",
    blue: "#2563eb"
  };

  const accentColor = themes[variant] || variant;

  const alignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  }[align];

  return (
    <div className={`flex flex-col mb-10 md:mb-16 px-2 ${alignmentClass} w-full ${className}`}>
      {/* Container for title to manage relative underline */}
      <div className="relative inline-block group">
        <h2 className={`text-2xl xs:text-3xl md:text-4xl lg:text-5xl font-extrabold ${titleColor} leading-tight`}>
          {title}
        </h2>
        
        {/* Responsive Underline: Thinner on mobile, thicker on desktop */}
        <div 
          className="h-1 md:h-1.5 w-12 md:w-20 mt-2 md:mt-3 rounded-full transition-all duration-300 group-hover:w-full" 
          style={{ 
            backgroundColor: accentColor,
            marginLeft: align === 'center' ? 'auto' : '0',
            marginRight: align === 'center' ? 'auto' : '0'
          }}
        ></div>
      </div>

      {/* Subtitle with fluid max-width */}
      {subtitle && (
        <p className="mt-4 md:mt-6 text-gray-600 text-xs sm:text-sm md:text-base lg:text-lg max-w-[90%] md:max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;