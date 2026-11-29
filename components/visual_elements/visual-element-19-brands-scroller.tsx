"use client";

import { IconType } from "react-icons";

interface Brand {
  icon: IconType;
  name: string;
}

interface BrandScrollerProps {
  brands: Brand[];
}

export const BrandScroller = ({ brands }: BrandScrollerProps) => {
  return (
    <>
       <div className="group flex overflow-hidden py-2 [--gap:2rem] [gap:var(--gap))] flex-row max-w-full [--duration:40s] [mask-image:linear-gradient(to_right,_rgba(0,_0,_0,_0),rgba(0,_0,_0,_1)_10%,rgba(0,_0,_0,_1)_90%,rgba(0,_0,_0,_0))]">
        {Array(4)
          .fill(0)
          .map((_, i) => (
            <div
              className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row"
              key={i}
            >
              {brands.map((brand, index) => (
                <div key={index} className="flex items-center w-28 gap-3">
                  <brand.icon size={36} />
                  <p className="text-sm font-semibold opacity-80">{brand.name}</p>
                </div>
              ))}
            </div>
          ))}
      </div>
    </>
  );
};
 
