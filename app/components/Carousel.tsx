'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
   { id: 1, src: '', alt: 'Imagem 1', link: '#' },
   { id: 2, src: '/carousel/slide-2.jpg', alt: 'Imagem 2', link: '#' },
   { id: 3, src: '/carousel/slide-3.jpg', alt: 'Imagem 3', link: '#' },
   { id: 4, src: '/carousel/slide-4.jpg', alt: 'Imagem 4', link: '#' },
];

export default function Carousel() {
   const [currentSlide, setCurrentSlide] = useState(0);
   const [isAutoPlay, setIsAutoPlay] = useState(true);
   const timerRef = useRef<NodeJS.Timeout | null>(null);

   // Timer de 1 segundo para próximo slide
   useEffect(() => {
      if (!isAutoPlay) return;

      timerRef.current = setInterval(() => {
         setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }, 3000);

      return () => {
         if (timerRef.current) clearInterval(timerRef.current);
      };
   }, [isAutoPlay]);

   const goToPrevious = () => {
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setIsAutoPlay(false);
   };

   const goToNext = () => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setIsAutoPlay(false);
   };

   const goToSlide = (index: number) => {
      setCurrentSlide(index);
      setIsAutoPlay(false);
   };

   const handleMouseEnter = () => {
      setIsAutoPlay(false);
   };

   const handleMouseLeave = () => {
      setIsAutoPlay(true);
   };

   return (
      <div
         className="relative w-full"
         onMouseEnter={handleMouseEnter}
         onMouseLeave={handleMouseLeave}
      >
         {/* Slides */}
         <div className="relative h-96 md:h-[500px] overflow-hidden">
            {slides.map((slide, index) => (
               <Link
                  key={slide.id}
                  href={slide.link}
                  className="block"
               >
                  <div
                     className={`absolute inset-0 transition-opacity duration-3000 ${
                        index === currentSlide ? 'opacity-100' : 'opacity-0'
                     }`}
                  >
                     <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        className="object-cover cursor-pointer"
                        priority={index === currentSlide}
                     />
                  </div>
               </Link>
            ))}
         </div>

         {/* Previous Button */}
         <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-colors"
            aria-label="Previous slide"
         >
            <ChevronLeft className="w-6 h-6 text-white" />
         </button>

         {/* Next Button */}
         <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-colors"
            aria-label="Next slide"
         >
            <ChevronRight className="w-6 h-6 text-white" />
         </button>

         {/* Dots Navigation */}
         <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
            {slides.map((_, index) => (
               <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                     index === currentSlide
                        ? 'bg-white w-8'
                        : 'bg-white/50 hover:bg-white/75'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
               />
            ))}
         </div>
      </div>
   );
}
