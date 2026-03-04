'use client';

import { useState, useEffect } from 'react';

export default function About() {
   const img =
      'https://res.cloudinary.com/exercice-disp/image/upload/v1772642716/1000138003_rvwvjo.jpg';

   const [students, setStudents] = useState(0);
   const [years, setYears] = useState(0);
   const [custom, setCustom] = useState(0);

   useEffect(() => {
      const duration = 1500;
      const start = Date.now();
      const animate = () => {
         const elapsed = Date.now() - start;
         const progress = Math.min(elapsed / duration, 1);
         setStudents(Math.floor(progress * 300));
         setYears(Math.floor(progress * 8));
         setCustom(Math.floor(progress * 100));
         if (progress < 1) requestAnimationFrame(animate);
      };
      animate();
   }, []);

   return (
      <section
         id="about"
         className="relative py-24 px-6 bg-cover bg-center sm:bg-none"
         style={{ backgroundImage: 'url(' + img + ')' }}
      >
         {/* overlay for mobile only */}
         <div className="absolute inset-0 bg-black/50 sm:bg-transparent" />

         <div className="relative max-w-6xl mx-auto flex flex-col items-center gap-12">
            {/* Texto */}
            <div className="w-full text-center text-white z-10">
               <h3 className="text-3xl md:text-4xl font-bold mb-6">
                  Sobre Mim
               </h3>
               <p className="text-zinc-200 leading-relaxed mb-8">
                  Sou personal trainer especializado em transformação corporal,
                  com foco em estratégias baseadas em ciência. Mais de 8 anos
                  ajudando pessoas a atingirem o melhor da sua performance
                  física e mental.
               </p>

               <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                  <div>
                     <h4 className="text-3xl sm:text-4xl font-bold text-green-500">
                        +{students}
                     </h4>
                     <p className="text-zinc-200">Alunos transformados</p>
                  </div>
                  <div>
                     <h4 className="text-3xl sm:text-4xl font-bold text-green-500">
                        {years}+
                     </h4>
                     <p className="text-zinc-200">Anos de experiência</p>
                  </div>
                  <div>
                     <h4 className="text-3xl sm:text-4xl font-bold text-green-500">
                        {custom}%
                     </h4>
                     <p className="text-zinc-200">Treinos personalizados</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}