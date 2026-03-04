interface TemplateProps {
   children: React.ReactNode;
}

export default function Template({ children }: TemplateProps) {
   return (
      <section className="relative min-h-screen flex items-center justify-center bg-zinc-950 overflow-hidden pt-32">

         {/* Glow Background */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]" />

         {/* Window Card */}
         <div className="relative z-10 w-[95%] max-w-5xl bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden">

            {/* macOS Dots */}
            <div className="absolute top-5 left-5 flex space-x-2 z-20">
               <span className="w-3 h-3 bg-red-500 rounded-full" />
               <span className="w-3 h-3 bg-yellow-500 rounded-full" />
               <span className="w-3 h-3 bg-green-500 rounded-full" />
            </div>

            {/* Divider Line */}
            <div className="h-px bg-zinc-800" />

            {/* Content */}
            {children}
         </div>

         {/* Bottom gradient fade */}
         <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent" />

      </section>
   );
}
