import React from "react";
import useEmblaCarousel from "embla-carousel-react";

type sliderProps = {
  children?: React.ReactNode;
};

export function Slider({ children }: sliderProps) {
  const [emblaRef] = useEmblaCarousel();

  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">{children}</div>
      </div>

      <button className="embla__prev bg-red-500">Scroll to prev</button>
      <button className="embla__next bg-red-500">Scroll to next</button>
    </div>
  );
}
