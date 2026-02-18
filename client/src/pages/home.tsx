import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, ArrowRight, Heart, Zap, Globe, MapPin, Compass, Anchor, Info } from "lucide-react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="bg-background min-h-screen text-foreground overflow-x-hidden selection:bg-primary/30 relative font-sans">
      <div className="bg-noise fixed inset-0 pointer-events-none opacity-[0.03] z-50"></div>
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-grid-pattern text-primary/10"></div>
      
      {/* Floating background shapes */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="fixed -top-20 -right-20 w-96 h-96 bg-accent/30 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="fixed -bottom-20 -left-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="bg-white/80 backdrop-blur-md border-2 border-foreground px-4 py-2 rounded-full font-heading font-bold text-lg rotate-[-2deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          George Ethan.
        </div>
        <div className="flex gap-4">
           <div className="bg-accent text-foreground px-4 py-2 rounded-full border-2 border-foreground font-mono font-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
             CEBU ➔ THE WORLD
           </div>
        </div>
      </nav>

      {/* Section 1: The Lead (Introduction) */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 relative pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl w-full text-center z-10"
        >
          <h1 className="text-5xl md:text-8xl mb-8 text-primary drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            The Lead
          </h1>
          
          <div className="bg-white p-8 md:p-12 rounded-[2rem] border-4 border-foreground shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden mb-12">
            <div className="absolute top-4 right-8 text-6xl text-primary/20 font-display">"</div>
            <p className="text-2xl md:text-4xl font-display text-primary leading-tight italic mb-8 relative z-10">
              Travel is the only thing you can buy that makes you richer.
            </p>
            <p className="text-lg md:text-xl font-heading font-medium leading-relaxed text-left border-t-2 border-dashed border-muted pt-8">
              My name is George Ethan Go Sarmago, and I believe I am amazing. I believe we all are, and to me, what drives a person is their passion. Passions are a subjective thing, and one of my many passions is travelling. I haven’t been to the most countries, I barely entered Europe and never touched the Americas, but I like to think I have a very diverse travel history.
            </p>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white border-2 border-foreground p-3 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <Compass className="w-6 h-6 text-secondary" />
        </motion.div>
      </section>

      {/* Section 2: Global Contrast (World Perspectives) */}
      <section className="py-24 px-6 md:px-24 bg-secondary/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-baseline gap-4 mb-16">
            <h2 className="text-6xl md:text-8xl text-secondary rotate-[-1deg]">World Perspectives</h2>
            <div className="bg-accent px-4 py-1 rounded-full border-2 border-foreground font-mono font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              DUBAI VS. TÜRKİYE
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Dubai Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(190,90%,40%,1)] flex flex-col h-full"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-secondary p-3 rounded-2xl border-2 border-foreground">
                  <Globe className="text-white w-6 h-6" />
                </div>
                <h3 className="text-3xl font-display">The Visible Border</h3>
              </div>
              <p className="font-heading text-lg leading-relaxed flex-grow">
                Dubai no doubt was the flashiest country I’ve visited... and I call Dubai out because there is a border. A border between the rich and the poor. In the city proper, you see where all the Instagram posts really are, but at the outer regions, it really was mini Philippines there. Dubai did not have that brotherhood we Filipinos have; they weren’t as hospitable. I was yelled at in a language I did not understand for going the wrong way—it shocked me because I didn’t think I would ever experience being treated that way as a tourist.
              </p>
              <div className="mt-8 pt-6 border-t-2 border-muted font-mono text-xs font-bold uppercase tracking-widest text-secondary">
                LOCATION: UAE (DUBAI)
              </div>
            </motion.div>

            {/* Türkiye Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(330,81%,60%,1)] flex flex-col h-full"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary p-3 rounded-2xl border-2 border-foreground">
                  <MapPin className="text-white w-6 h-6" />
                </div>
                <h3 className="text-3xl font-display">The Unique Cold</h3>
              </div>
              <p className="font-heading text-lg leading-relaxed flex-grow">
                Türkiye was unique, I loved Türkiye, it was very new to me. It was the closest I had been to Europe and I felt it. The architecture, the food I was fed, the climate which turned my fingers purple. But their people are no Filipino, they didn’t feel like home. I was blessed to be in an environment where home means brotherhood, a respectful environment, that familial sense where we are all family.
              </p>
              <div className="mt-8 pt-6 border-t-2 border-muted font-mono text-xs font-bold uppercase tracking-widest text-primary">
                LOCATION: TÜRKİYE
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Cebu Heart (Homecoming) */}
      <section className="py-24 px-6 md:px-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto bg-accent p-12 md:p-20 rounded-[4rem] border-4 border-foreground shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] relative z-10">
          <div className="absolute -top-10 -right-10 bg-white border-4 border-foreground p-6 rounded-full rotate-[15deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Heart className="w-12 h-12 text-primary fill-primary" />
          </div>
          
          <h2 className="text-6xl md:text-8xl mb-8 leading-tight">Homecoming</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-3xl font-heading font-black uppercase text-foreground/80">Cebuano Brotherhood</h3>
              <p className="text-xl font-heading font-medium leading-relaxed">
                The Philippines raised me right. Whenever I return to Cebu after my travels, it helps me appreciate our culture a lot. I appreciate the brotherhood we have as Cebuanos, I appreciate hearing our language even though I barely understand it.
              </p>
            </div>
            <div className="bg-white/40 backdrop-blur-sm p-8 rounded-3xl border-2 border-foreground">
              <div className="flex items-center gap-3 mb-4">
                <Anchor className="text-foreground" />
                <h4 className="font-display text-2xl">The Ritual: Lechon</h4>
              </div>
              <p className="text-lg font-heading italic">
                "Me and my parents have this urge to always go get Lechon after we leave Cebu... that is how much I truly believe Cebu has one of the best foods on this planet."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: The Transition (Looking Forward) */}
      <section className="py-32 px-6 md:px-24 bg-foreground text-white relative">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-primary text-white px-6 py-2 rounded-full border-2 border-white font-heading font-bold mb-8 rotate-[-2deg]">
            Next Chapter
          </div>
          <h2 className="text-6xl md:text-9xl mb-12 font-display">Looking Forward</h2>
          
          <div className="space-y-12 font-heading text-xl md:text-2xl leading-relaxed text-white/90">
            <p>
              It’s almost time for college, and I am soon to face that daunting, dreaded transition. Although more often than not I have to embrace it, it doesn’t change the fact that I fear the unknown.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 p-8 rounded-3xl border-2 border-white/20">
                <div className="flex items-center gap-3 mb-4 text-accent">
                  <Info className="w-6 h-6" />
                  <h4 className="font-mono text-sm font-bold uppercase tracking-widest">The Strategy</h4>
                </div>
                <p className="text-lg">
                  To challenge this fear, I have adopted the mindset I use whenever I travel somewhere new. Do my research. Turning a foreign land into an itinerary, or my ambition to a goal with a road.
                </p>
              </div>
              <div className="bg-white/10 p-8 rounded-3xl border-2 border-white/20">
                <div className="flex items-center gap-3 mb-4 text-secondary">
                  <Zap className="w-6 h-6" />
                  <h4 className="font-mono text-sm font-bold uppercase tracking-widest">Growth</h4>
                </div>
                <p className="text-lg">
                  I have intentionally placed myself in uncomfortable situations, a process of desensitization to make the unknown known. "Going the wrong way" is often part of the journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Sentiment / Footer Statement */}
      <section className="py-32 px-6 text-center bg-accent/20">
        <motion.div 
          whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white p-12 md:p-20 rounded-[4rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative">
            <h2 className="text-4xl md:text-6xl text-primary leading-tight mb-8">
              "The damage of being lost in a city cannot compare to the damage of losing yourself."
            </h2>
            <p className="text-xl font-heading font-bold text-muted-foreground italic">
              — George Ethan Go Sarmago
            </p>
            <div className="mt-12 space-y-4">
               <p className="font-heading text-lg max-w-2xl mx-auto">
                 I stick to my roots, my faith, my values... knowing who I am at heart ensures I stay true to myself, no matter how cold the country I’ll visit will be, no matter how different I find college to be. Home is where the heart is.
               </p>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="py-12 px-6 text-center">
        <div className="font-mono font-bold text-sm bg-white border-2 border-foreground inline-flex items-center gap-3 px-6 py-3 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>THE UNFOLDING ARCHIVE © {new Date().getFullYear()}</span>
            <Sparkles className="w-4 h-4 text-primary" />
        </div>
      </footer>
    </div>
  );
}