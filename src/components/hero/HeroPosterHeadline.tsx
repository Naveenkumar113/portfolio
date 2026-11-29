import React from 'react';
import { useAccent } from '@/context/AccentContext';

export default function HeroPosterHeadline() {
  const { accent } = useAccent();

  return (
    <div className="select-none">
      <h1 className="font-poster text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] tracking-tight text-white leading-[0.88] uppercase">
        <span className="block">NAVEEN</span>
        <span
          className="block transition-colors duration-300 mt-1 whitespace-nowrap"
          style={{ color: accent.hex }}
        >
          KUMAR S
        </span>
      </h1>
    </div>
  );
}
