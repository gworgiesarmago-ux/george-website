import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, ArrowRight, Heart, Zap, Star } from "lucide-react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <div ref={containerRef} className="bg-background min-h-screen text-foreground overflow-x-hidden selection:bg-primary/30 relative font-sans">
      {/* Playful Background Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-grid-pattern text-primary/10"></div>
      
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="fixed -top-20 -right-20 w-96 h-96 bg-accent/30 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="fixed -bottom-20 -left-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="bg-white/80 backdrop-blur-md border-2 border-foreground px-4 py-2 rounded-full font-heading font-bold text-lg rotate-[-2deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          The Archive.
        </div>
        <div className="flex gap-4">
           <button className="bg-primary text-white p-3 rounded-full border-2 border-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
             <Star className="w-5 h-5 fill-current" />
           </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 relative pt-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 12 }}
          className="relative z-10 text-center"
        >
          <div className="inline-block bg-accent px-6 py-2 rounded-full border-2 border-foreground font-heading font-bold mb-8 rotate-[3deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            A Bionote on Becoming! ✨
          </div>
          <h1 className="text-7xl md:text-[10rem] leading-none mb-4 text-primary drop-shadow-[6px_6px_0px_rgba(0,0,0,1)]">
            The <br/> Unfolding
          </h1>
          <p className="text-xl md:text-2xl font-heading font-semibold max-w-xl mx-auto mt-8 text-balance">
            RECOUNTING EXPERIENCES, CELEBRATING WINS, AND DANCING THROUGH THE FEARS.
          </p>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white border-2 border-foreground p-3 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <Zap className="w-6 h-6 text-accent fill-current" />
        </motion.div>
      </section>

      {/* Identity Section */}
      <section className="py-24 px-6 md:px-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            whileInView={{ x: [-50, 0], opacity: [0, 1] }}
            className="bg-secondary p-8 rounded-3xl border-4 border-foreground shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-[-1deg]"
          >
            <h2 className="text-4xl md:text-5xl text-white mb-6">01 — Identity</h2>
            <p className="text-xl md:text-2xl font-heading text-white leading-relaxed">
              I AM A BUILDER OF THINGS AND A BREAKER OF BOUNDARIES. MY WORK EXISTS AT THE INTERSECTION OF <span className="underline decoration-accent decoration-4">LOGIC</span> AND <span className="underline decoration-primary decoration-4">EMOTION</span>.
            </p>
          </motion.div>
          
          <div className="space-y-8 font-heading font-medium text-lg md:text-xl">
            <p className="leading-relaxed">
              For years, I defined myself by what I could produce. The output was the metric. But the story isn't about the trophies on the shelf.
            </p>
            <div className="flex items-center gap-4 p-4 bg-white border-2 border-foreground rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               <Heart className="text-primary fill-current w-8 h-8 shrink-0" />
               <p>It's about the quiet wars fought in the empty rooms of the mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Shadow Section */}
      <section className="py-24 px-6 bg-primary/10 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl mb-12 rotate-[2deg]">02 — The Shadow</h2>
          <div className="bg-white p-12 rounded-[3rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(330,81%,60%,1)] mb-12">
            <h3 className="text-4xl md:text-6xl text-secondary mb-6 italic">
              The Fear of [Placeholder]
            </h3>
            <p className="text-xl md:text-2xl font-heading leading-relaxed">
              IT WASN'T A SUDDEN CRASH, BUT A SLOW EROSION. THE FEELING THAT [DESCRIBE THE FEELING OF THE FEAR HERE]. IT PARALYZED THE VERY CREATIVITY I RELIED ON.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 font-mono font-bold text-lg bg-accent px-6 py-3 border-2 border-foreground rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            STILL GROWING <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-32 px-6 md:px-24">
        <h2 className="text-7xl md:text-9xl mb-20 text-center text-secondary rotate-[-3deg]">Works!</h2>
        <div className="max-w-5xl mx-auto space-y-12">
          {[
            { year: "2024", role: "Principal Architect", company: "Studio X", color: "bg-accent" },
            { year: "2021", role: "Senior Designer", company: "Agency Y", color: "bg-primary" },
            { year: "2018", role: "Freelance Practice", company: "Self-Employed", color: "bg-secondary" },
          ].map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ x: 20, rotate: 1 }}
              className={`${item.color} p-8 rounded-2xl border-4 border-foreground shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row md:items-center justify-between gap-6 group`}
            >
              <div className="flex flex-col gap-2">
                <span className="font-mono font-black text-2xl bg-white border-2 border-foreground px-3 py-1 rounded-lg w-fit">
                  {item.year}
                </span>
                <h4 className={`text-3xl md:text-4xl ${item.color === 'bg-accent' ? 'text-foreground' : 'text-white'} group-hover:scale-105 transition-transform`}>
                  {item.role}
                </h4>
                <p className={`font-heading font-bold ${item.color === 'bg-accent' ? 'text-foreground/70' : 'text-white/80'}`}>
                  {item.company}
                </p>
              </div>
              <div className="bg-white p-4 rounded-full border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-45 transition-transform shrink-0 w-fit">
                <ArrowRight className="w-8 h-8" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Resolution */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            animate={{ rotate: [0, -2, 2, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="mb-12 inline-block"
          >
            <h2 className="text-5xl md:text-8xl text-primary leading-tight">"And yet, I rise."</h2>
          </motion.div>
          <p className="text-xl md:text-2xl font-heading font-bold leading-relaxed mb-12">
            The fear didn't disappear. I just learned to dance with it. This site is a living document of that dance—a place where my past works and future hopes collide.
          </p>
          <a href="mailto:hello@example.com" className="inline-block px-12 py-6 bg-foreground text-white border-4 border-foreground hover:bg-primary transition-colors font-heading font-black text-2xl rounded-full shadow-[8px_8px_0px_0px_rgba(330,81%,60%,1)] uppercase tracking-wider">
            Let's Chat!
          </a>
        </div>
      </section>

      <footer className="py-12 px-6 text-center">
        <p className="font-mono font-bold text-sm bg-white border-2 border-foreground inline-block px-4 py-2 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            © {new Date().getFullYear()} The Unfolding. Stay Bright.
        </p>
      </footer>
    </div>
  );
}