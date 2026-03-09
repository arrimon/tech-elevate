import React from 'react';

const SectionHeader = ({ 
  title, 
  subtitle, 
  align = 'center', 
  variant = 'teal', 
  titleColor = 'text-gray-900',
  className = "" 
}) => {
  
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
      {/* The 'group' class on this container allows the underline 
          to react when the user hovers anywhere over the title area.
      */}
      <div className="relative inline-block group cursor-default">
        <h2 className={`text-2xl xs:text-3xl md:text-4xl lg:text-5xl font-extrabold ${titleColor} leading-tight`}>
          {title}
        </h2>
        
        {/* DYNAMIC UNDERLINE LOGIC:
            - w-0: Hidden by default.
            - group-hover:w-20: Expands to your desired width on hover.
            - opacity-0 / group-hover:opacity-100: Fades in for a smoother look.
        */}
        <div 
          className="h-1 md:h-1.5 w-0 opacity-0 group-hover:w-12 md:group-hover:w-20 group-hover:opacity-100 mt-2 md:mt-3 rounded-full transition-all duration-500 ease-in-out" 
          style={{ 
            backgroundColor: accentColor,
            marginLeft: align === 'center' ? 'auto' : '0',
            marginRight: align === 'center' ? 'auto' : '0'
          }}
        ></div>
      </div>

      {/* Subtitle remains unchanged */}
      {subtitle && (
        <p className="mt-4 md:mt-6 text-gray-600 text-xs sm:text-sm md:text-base lg:text-lg max-w-[90%] md:max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;