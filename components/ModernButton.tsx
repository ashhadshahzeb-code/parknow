import React from 'react';
import { Link } from 'react-router-dom';

const ModernButton: React.FC<{ 
  children: React.ReactNode; 
  onClick?: () => void; 
  className?: string; 
  type?: "button" | "submit" | "reset";
  to?: string;
  gap?: string;
}> = ({ children, onClick, className = "", type = "button", to, gap = "gap-3" }) => {
  const content = (
    <>
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-[#0f4c4c] to-primary bg-[length:200%_100%] transition-all duration-500 group-hover:bg-right"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-secondary to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Shimmer/Gloss Effect */}
      <div className="absolute inset-0 w-full h-full">
         <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
         <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
      </div>

      {/* Button Content */}
      <span className={`relative z-10 flex items-center justify-center ${gap} tracking-wide`}>
        {children}
      </span>
    </>
  );

  const baseStyles = `
    relative group px-8 py-4 font-heading font-bold text-white text-lg rounded-xl 
    overflow-hidden transition-all duration-300 transform
    shadow-[0_4px_14px_0_rgba(13,110,110,0.39)] 
    hover:shadow-[0_6px_20px_rgba(245,166,35,0.23)] 
    hover:-translate-y-1 active:translate-y-0 active:scale-95
  `;

  if (to) {
    return <Link to={to} className={`${baseStyles} inline-flex items-center justify-center ${className}`}>{content}</Link>;
  }

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${className}`}>
      {content}
    </button>
  );
};

export default ModernButton;