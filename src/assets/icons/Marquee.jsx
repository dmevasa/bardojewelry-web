import { BadgePercent } from "lucide-react";
import React from "react";

const MarqueeStrip = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="overflow-hidden px-2 py-1 mt-2 max-w-full">
      <div className="flex animate-marquee">
        {items.map((text, j) => (
          <span
            key={j}
            className="flex items-center gap-2 mr-8 whitespace-nowrap bg-[#f7f2eb] flex-shrink-0 px-[50px]"
          >
            <span className="flex items-center justify-center w-5 h-5 rounded-full text-white flex-shrink-0">
              <BadgePercent size={12} strokeWidth={2} className="text-[#b87a2c]" />
            </span>
            <span className="text-[11px]">{text}</span>
          </span>
        ))}
      </div>

      <style>
        {`
          .animate-marquee {
            display: inline-flex;
            white-space: nowrap;
            animation: marquee 20s linear infinite;
          }
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}
      </style>
    </div>
  );
};

export default MarqueeStrip;
