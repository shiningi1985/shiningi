import React from 'react';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Spline Iframe Integration */}
      <div className="absolute inset-0 w-full h-full z-0">
         <iframe 
            src='https://my.spline.design/distortingtypography-aJHTjZSITXmjnbaC5hHvvKCv/' 
            frameBorder='0' 
            width='100%' 
            height='100%'
            title="Shiningi 3D Typography"
            className="w-full h-full"
         ></iframe>
      </div>

      {/* Overlay Content */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6 md:p-12">
        <div className="pt-24 md:pt-32">
          <h1 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter text-white mix-blend-difference opacity-90 leading-none">
            Space <br />
            Redefined
          </h1>
        </div>

        <div className="flex justify-between items-end pb-8">
          <div className="text-xs md:text-sm uppercase tracking-widest max-w-[200px] text-white mix-blend-difference">
            Interior Architecture & <br/> Design Methodology
          </div>
          
          <div className="animate-bounce">
            <ChevronDown className="text-white mix-blend-difference w-8 h-8" />
          </div>
        </div>
      </div>
    </div>
  );
};