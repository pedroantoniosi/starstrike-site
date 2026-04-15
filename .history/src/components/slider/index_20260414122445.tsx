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
        <div className="embla__container">
          <div className="embla__slide text-white bg-red-800">Slide 1</div>
          <div className="embla__slide text-white bg-blue-800">Slide 2</div>
          <div className="embla__slide text-white bg-fuchsia-900">Slide 3</div>
          {children}
        </div>
      </div>

      <button className="embla__prev">Scroll to prev</button>
      <button className="embla__next">Scroll to next</button>
    </div>
  );
}
