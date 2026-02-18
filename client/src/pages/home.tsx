import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Globe, MapPin, Heart, Zap, Compass, Anchor, Info, FileText, Layout } from "lucide-react";
import heroImage from "@assets/image_1771437977786.png";

export default function Home() {
  const [activeTab, setActiveTab] = useState("story");

  const essayText = `My name is George Ethan Go Sarmago, and I believe I am amazing. I believe we all are, and to me, what drives a person is their passion. Passions are a subjective thing, and one of my many passions is travelling. I haven’t been to the most countries, I barely entered Europe and never touched the Americas, but I like to think I have a very diverse travel history. I heard that “Travel is the only thing you can buy that makes you richer” and I always stand by that. Experiences are a subjective thing, but travel is something I will never forget.

Two countries that stand out to me in what they have taught me is the UAE (Dubai specifically) and Turkiye. Dubai no doubt was the flashiest country I’ve visited, Hongkong being a close second, and I call Dubai out because there is a border. A border between the rich and the poor. The hotel I stayed at was close to the city main but it was in the poorer side of Dubai, and there really is a difference. In the city proper, you see where all the Instagram posts really are, the people there are all wealthy, flashy, showing off their money, but step outside and there’s a whole other world.

What really struck me in Dubai though was the very strong Filipino community in the area, they weren’t located in the city main though, it was at the outer regions of Dubai, we visited this Filipino weekend fair that they have, and it really was mini Philippines there, but it wasn’t the most pleasing site, it seemed as it were unofficially put up, which I discovered later was true. Dubai did not have that brotherhood we Filipinos have with our tourists, they weren’t as hospitable. I was yelled at in a language I did not understand for going the wrong way the first time I visited Dubai, it was the first time anything like that had happened to me and it shocked me so much because I’ll be honest, I didn’t think I would ever experience that.

The Philippines raised me right. We were raised to be friendly, hospitable, respectful. Not every other country has that privilege. The mentality is very obvious in Dubai, people are nice to you if they’re paid to be nice. I was yelled at in a language I did not understand for going the wrong way... it shocked me so much.

Turkey was unique, I loved Turkey, it was very new to me. It was the closest I had been to Europe and I felt it. The architecture, the food I was fed, the climate which turned my fingers purple. But their people are no Filipino, they didn’t feel like home. I was blessed to be in an environment where home means brotherhood, a respectful environment, that familial sense where we are all family.

Whenever I return to Cebu after my travels, it helps me appreciate our culture a lot. Me and my parents have this urge to always go get Lechon after we leave Cebu, not only for international trips, but for domestic trips too, that is how much I truly believe Cebu has one of the best foods on this planet. I appreciate the brotherhood we have as Cebuanos, I appreciate hearing our language even though I barely understand it, and I can appreciate it all the more when I return from a long trip.

Going back a bit to Dubai, getting yelled at a language I didn’t understand was very unusually and borderline scarring, but it taught me humility. It taught me the reality that not everywhere will feel like Cebu, “going the wrong way” is often part of the journey. It’s almost time for college, and I am soon to face that daunting, dreaded transition. Although more often than not I have to embrace it, it doesn’t change the fact that I fear the unknown.

To challenge this fear that lingers until I get to college, I have adopted the mindset I use whenever I travel somewhere new. Do my research. Research every possibility, ever road I want to travel, every destination. Gathering information for college to me has the same significance as packing for a new country. Turning a foreign land into an itinerary, or turn my ambition to a goal with a road. I have intentionally placed myself in uncomfortable situations, a process of desensitization to make the unknown known.

There is no place like home. That is a statement I have grown very close to, because when you know nothing around you, you still have the knowledge of yourself. I stick to my roots, my faith, my values, because the damage of being lost cannot compare to the damage of losing yourself. Believing in myself, knowing who I am at heart, that ensures I stay true to myself, no matter how cold the country I’ll visit will be, no matter how different I find college to be. Home is where the heart is.`;

  return (
    <div className="bg-background min-h-screen text-foreground overflow-x-hidden relative font-sans">
      <div className="bg-noise fixed inset-0 pointer-events-none opacity-[0.03] z-50"></div>
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-grid-pattern text-primary/10"></div>

      {/* Hero / Header Section from Image */}
      <header className="relative w-full pt-16 pb-8 px-6 flex flex-col items-center">
        <div className="max-w-4xl w-full">
          <img 
            src={heroImage} 
            alt="Who are you?" 
            className="w-full h-auto rounded-[2rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
          />
        </div>
        
        {/* Navigation Tabs */}
        <div className="mt-12 flex bg-white border-4 border-foreground rounded-full p-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sticky top-6 z-50">
          <button 
            onClick={() => setActiveTab("story")}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-heading font-black text-lg transition-all ${activeTab === 'story' ? 'bg-primary text-white' : 'hover:bg-muted'}`}
          >
            <Layout className="w-5 h-5" /> Story
          </button>
          <button 
            onClick={() => setActiveTab("essay")}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-heading font-black text-lg transition-all ${activeTab === 'essay' ? 'bg-secondary text-white' : 'hover:bg-muted'}`}
          >
            <FileText className="w-5 h-5" /> Full Essay
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === "story" ? (
            <motion.div
              key="story"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-24 mt-12"
            >
              {/* Introduction Section */}
              <section className="text-center">
                <div className="bg-white p-12 rounded-[3rem] border-4 border-foreground shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                  <div className="absolute top-4 right-8 text-6xl text-primary/20 font-display">"</div>
                  <p className="text-3xl md:text-5xl font-cursive text-primary leading-tight mb-8 relative z-10 py-4">
                    Travel is the only thing you can buy that makes you richer.
                  </p>
                  <p className="text-xl font-heading font-medium leading-relaxed max-w-2xl mx-auto">
                    My name is George Ethan Go Sarmago, and I believe I am amazing. I believe we all are, and to me, what drives a person is their passion.
                  </p>
                </div>
              </section>

              {/* World Perspectives */}
              <section className="grid md:grid-cols-2 gap-12">
                <div className="bg-white p-10 rounded-[2.5rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(190,90%,40%,1)]">
                  <div className="flex items-center gap-4 mb-6">
                    <Globe className="text-secondary w-8 h-8" />
                    <h3 className="text-3xl font-display">The Visible Border</h3>
                  </div>
                  <p className="font-heading text-lg leading-relaxed">
                    Dubai no doubt was the flashiest country I’ve visited... but step outside and there’s a whole other world. It taught me humility. It taught me the reality that not everywhere will feel like Cebu.
                  </p>
                </div>
                <div className="bg-white p-10 rounded-[2.5rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(330,81%,60%,1)]">
                  <div className="flex items-center gap-4 mb-6">
                    <MapPin className="text-primary w-8 h-8" />
                    <h3 className="text-3xl font-display">The Unique Cold</h3>
                  </div>
                  <p className="font-heading text-lg leading-relaxed">
                    Türkiye was unique, I loved Türkiye. The architecture, the food, the climate which turned my fingers purple. But their people are no Filipino, they didn’t feel like home.
                  </p>
                </div>
              </section>

              {/* Homecoming */}
              <section className="bg-accent p-12 md:p-20 rounded-[4rem] border-4 border-foreground shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
                <h2 className="text-6xl md:text-8xl mb-8 leading-tight font-display">Homecoming</h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <p className="text-2xl font-heading font-bold leading-relaxed">
                    The Philippines raised me right. Whenever I return to Cebu, I appreciate the brotherhood we have as Cebuanos.
                  </p>
                  <div className="bg-white/40 backdrop-blur-sm p-8 rounded-3xl border-2 border-foreground italic text-xl font-heading">
                    "Me and my parents have this urge to always go get Lechon after we leave Cebu... that is how much I truly believe Cebu has one of the best foods on this planet."
                  </div>
                </div>
              </section>

              {/* Final Footer Quote */}
              <footer className="text-center py-12">
                <div className="bg-white p-12 rounded-[3rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] inline-block max-w-4xl">
                   <h2 className="text-3xl md:text-5xl text-primary leading-tight mb-6">
                    "The damage of being lost in a city cannot compare to the damage of losing yourself."
                  </h2>
                  <div className="font-mono font-bold text-sm bg-muted border-2 border-foreground inline-flex items-center gap-3 px-6 py-2 rounded-full">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span>STAY TRUE TO YOUR ROOTS</span>
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </footer>
            </motion.div>
          ) : (
            <motion.div
              key="essay"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="mt-12"
            >
              <div className="bg-white p-8 md:p-16 rounded-[3rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-6xl text-secondary mb-12 font-display text-center underline decoration-accent decoration-8 underline-offset-8">The Full Journey</h2>
                <div className="space-y-6 text-xl font-heading leading-relaxed text-foreground/80 first-letter:text-6xl first-letter:font-display first-letter:mr-3 first-letter:float-left first-letter:text-primary">
                  {essayText.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-16 pt-8 border-t-4 border-dashed border-muted flex justify-center">
                  <div className="bg-accent px-8 py-4 rounded-full border-2 border-foreground font-display text-2xl rotate-2">
                    - George Ethan Go Sarmago
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}