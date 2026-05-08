/**
 * Shared SectionHeading component.
 * Renders an eyebrow + heading using DESIGN.md typography tokens.
 */
import React from 'react';

const SectionHeading = ({ eyebrow, title, icon: Icon, className = '' }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    {Icon && (
      <div className="w-8 h-8 rounded-full bg-[#c1fbd4] flex items-center justify-center">
        <Icon className="w-4 h-4 text-black" />
      </div>
    )}
    <div>
      {eyebrow && (
        <p className="text-[12px] font-medium tracking-[0.72px] uppercase text-slate-400 mb-0.5">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-[500] leading-tight text-black">{title}</h2>
    </div>
  </div>
);

export default SectionHeading;
