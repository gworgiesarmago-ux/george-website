import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/hero-light.png";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div ref={containerRef} className="bg-background min-h-screen text-foreground overflow-x-hidden selection:bg-primary/30 relative">
      <div className="bg-noise"></div>

      {/* Navigation / Header */}
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference">
        <span className="font-mono text-xs uppercase tracking-widest text-white/80">
          The Archive
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-white/80">
          Est. 199X
        </span>
      </nav>

      {/* Section 1: The Hook */}
      <section className="h-screen flex flex-col justify-center items-center px-6 relative">
        <motion.div 
          style={{ opacity, scale }}
          className="max-w-4xl w-full text-center z-10"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-6xl md:text-9xl font-serif font-medium tracking-tighter mb-6 leading-[0.9]"
          >
            The Unfolding
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-mono text-sm md:text-base text-muted-foreground uppercase tracking-widest max-w-md mx-auto"
          >
            A bionote on becoming
          </motion.p>
        </motion.div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
           <motion.div 
             animate={{ y: [0, 10, 0] }}
             transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
             className="w-[1px] h-16 bg-gradient-to-b from-transparent via-muted-foreground to-transparent"
           />
        </div>
      </section>

      {/* Section 2: The Narrative (Bio) */}
      <section className="min-h-screen py-24 px-6 md:px-24 flex flex-col md:flex-row gap-12 md:gap-24 items-start">
        <div className="md:w-1/3 sticky top-24">
          <h2 className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-4">
            01 — Identity
          </h2>
          <div className="w-12 h-[1px] bg-primary mb-8"></div>
        </div>
        <div className="md:w-2/3 space-y-12">
          <p className="text-2xl md:text-4xl font-serif leading-relaxed text-balance">
            I am a builder of things and a breaker of boundaries. My work exists at the intersection of <span className="italic text-muted-foreground">logic</span> and <span className="italic text-muted-foreground">emotion</span>.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            For years, I defined myself by what I could produce. The output was the metric. But the story isn't about the trophies on the shelf; it's about the quiet wars fought in the empty rooms of the mind.
          </p>
        </div>
      </section>

      {/* Section 3: The Shadow (The Fear) */}
      <section className="min-h-screen relative flex items-center justify-center py-24 bg-card overflow-hidden">
        {/* Abstract Background Image */}
        <div className="absolute inset-0 opacity-20">
            <img 
              src={heroImage} 
              alt="Abstract light in darkness" 
              className="w-full h-full object-cover grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-card"></div>
        </div>

        <div className="relative z-10 max-w-5xl px-6 w-full">
            <h2 className="text-sm font-mono uppercase tracking-widest text-primary mb-8 text-center">
                02 — The Shadow
            </h2>
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                    <h3 className="text-4xl md:text-6xl font-serif leading-none">
                        The Fear of <br/>
                        <span className="italic text-muted-foreground">[Placeholder]</span>
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        It wasn't a sudden crash, but a slow erosion. The feeling that [describe the feeling of the fear here]. It paralyzed the very creativity I relied on.
                    </p>
                </div>
                <div className="border-l border-white/10 pl-8 md:pl-16 space-y-8">
                    <blockquote className="text-xl italic font-serif text-white/60">
                        "The cave you fear to enter holds the treasure you seek."
                    </blockquote>
                    <p className="font-mono text-xs text-muted-foreground">— Joseph Campbell</p>
                </div>
            </div>
        </div>
      </section>

      {/* Section 4: The Experience (Timeline) */}
      <section className="min-h-screen py-32 px-6 md:px-24">
        <h2 className="text-9xl md:text-[12rem] font-serif opacity-5 leading-[0.8] select-none -ml-4 md:-ml-12 mb-16">
            Works
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-24">
            {[
                { year: "2024", role: "Principal Architect", company: "Studio X", desc: "Redefining the digital landscape for enterprise clients." },
                { year: "2021", role: "Senior Designer", company: "Agency Y", desc: "Led the rebrand of a Fortune 500 company." },
                { year: "2018", role: "Freelance", company: "Self-Employed", desc: "Founding a practice based on authentic storytelling." },
            ].map((item, index) => (
                <div key={index} className="group relative pl-8 md:pl-0 border-l md:border-l-0 border-white/10 md:grid md:grid-cols-12 gap-8 items-baseline transition-all duration-500 hover:opacity-100 opacity-60">
                    <div className="col-span-2 font-mono text-sm text-primary mb-2 md:mb-0">
                        {item.year}
                    </div>
                    <div className="col-span-4">
                        <h4 className="text-2xl font-serif group-hover:translate-x-2 transition-transform duration-300">
                            {item.role}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">{item.company}</p>
                    </div>
                    <div className="col-span-6 text-muted-foreground mt-2 md:mt-0 font-light">
                        {item.desc}
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* Section 5: The Resolution */}
      <section className="h-[80vh] flex flex-col justify-center items-center px-6 text-center bg-zinc-900/30">
        <h2 className="text-3xl md:text-5xl font-serif italic mb-8">
            "And yet, I rise."
        </h2>
        <p className="max-w-xl text-muted-foreground leading-relaxed mb-12">
            The fear didn't disappear. I just learned to dance with it. This site is a living document of that dance—a place where my past works and future hopes collide.
        </p>
        <a href="mailto:hello@example.com" className="inline-block px-8 py-4 border border-white/20 hover:bg-white hover:text-black transition-colors duration-300 font-mono text-sm uppercase tracking-widest">
            Get in Touch
        </a>
      </section>

      <footer className="py-12 px-6 text-center border-t border-white/5">
        <p className="font-mono text-xs text-white/20 uppercase">
            © {new Date().getFullYear()} The Unfolding. All rights reserved.
        </p>
      </footer>
    </div>
  );
}