import React from "react";

interface TooltipProps {
  title: string;
}

const Tooltip: React.FC<TooltipProps> = ({ title }) => {
  return (
    <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 transform translate-x-2 group-hover:translate-x-0">
      <div className="relative bg-slate-700 text-white px-3 py-2 shadow-lg text-sm whitespace-nowrap font-medium"
           style={{
             borderRadius: '25px'
           }}>
        {title}
      </div>
    </div>
  );
};

export default Tooltip;