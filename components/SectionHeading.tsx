import React from 'react';

const SectionHeading: React.FC<{
    badge?: string;
    title: string;
    subtitle?: string;
    centered?: boolean;
    dark?: boolean;
    align?: string;
}> = ({ badge, title, subtitle, centered = true, dark = false }) => (
    <div className={`mb-16 ${centered ? 'text-center' : 'text-left'} relative z-10`}>
        {badge && (
            <span className={`inline-block py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase mb-3 ${dark ? 'bg-white/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                {badge}
            </span>
        )}
        <h2 className={`font-heading font-extrabold text-3xl md:text-5xl leading-tight mb-4 ${dark ? 'text-white' : 'text-dark'}`}>
            {dark ? (
                title
            ) : (
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-dark via-primary to-dark bg-[length:200%_auto] animate-gradient-text">
                    {title}
                </span>
            )}
        </h2>
        {/* Decorative Line */}
        <div className={`h-1.5 w-24 rounded-full bg-secondary mb-6 ${centered ? 'mx-auto' : ''}`}></div>
        
        {subtitle && (
            <p className={`text-lg md:text-xl max-w-3xl ${centered ? 'mx-auto' : ''} ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                {subtitle}
            </p>
        )}
    </div>
);

export default SectionHeading;