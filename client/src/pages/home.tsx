import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Globe, MapPin, Heart, Zap, Compass, Anchor, Info, FileText, Layout } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("story");
  const [essayLang, setEssayLang] = useState("en");

  const essayEn = `My name is George Ethan Go Sarmago, and I believe I am amazing. I believe we all are, and to me, what drives a person is their passion. Passions are a subjective thing, and one of my many passions is travelling. I haven’t been to the most countries, I barely entered Europe and never touched the Americas, but I like to think I have a very diverse travel history. I heard that “Travel is the only thing you can buy that makes you richer” and I always stand by that. Experiences are a subjective thing, but travel is something I will never forget.

Two countries that stand out to me in what they have taught me is the UAE (Dubai specifically) and Turkiye. Dubai no doubt was the flashiest country I’ve visited, Hongkong being a close second, and I call Dubai out because there is a border. A border between the rich and the poor. The hotel I stayed at was close to the city main but it was in the poorer side of Dubai, and there really is a difference. In the city proper, you see where all the Instagram posts really are, the people there are all wealthy, flashy, showing off their money, but step outside and there’s a whole other world.

What really struck me in Dubai though was the very strong Filipino community in the area, they weren’t located in the city main though, it was at the outer regions of Dubai, we visited this Filipino weekend fair that they have, and it really was mini Philippines there, but it wasn’t the most pleasing site, it seemed as it were unofficially put up, which I discovered later was true. Dubai did not have that brotherhood we Filipinos have with our tourists, they weren’t as hospitable. I was yelled at in a language I did not understand for going the wrong way the first time I visited Dubai, it was the first time anything like that had happened to me and it shocked me so much because I’ll be honest, I didn’t think I would ever experience that.

The Philippines raised me right. We were raised to be friendly, hospitable, respectful. Not every other country has that privilege. The mentality is very obvious in Dubai, people are nice to you if they’re paid to be nice. I was yelled at in a language I did not understand for going the wrong way... it shocked me so much.

Turkey was unique, I loved Turkey, it was very new to me. It was the closest I had been to Europe and I felt it. The architecture, the food I was fed, the climate which turned my fingers purple. But their people are no Filipino, they didn’t feel like home. I was blessed to be in an environment where home means brotherhood, a respectful environment, that familial sense where we are all family.

Whenever I return to Cebu after my travels, it helps me appreciate our culture a lot. Me and my parents have this urge to always go get Lechon after we leave Cebu, not only for international trips, but for domestic trips too, that is how much I truly believe Cebu has one of the best foods on this planet. I appreciate the brotherhood we have as Cebuanos, I appreciate hearing our language even though I barely understand it, and I can appreciate it all the more when I return from a long trip.

Going back a bit to Dubai, getting yelled at a language I didn’t understand was very unusually and borderline scarring, but it taught me humility. It taught me the reality that not everywhere will feel like Cebu, “going the wrong way” is often part of the journey. It’s almost time for college, and I am soon to face that daunting, dreaded transition. Although more often than not I have to embrace it, it doesn’t change the fact that I fear the unknown.

To challenge this fear that lingers until I get to college, I have adopted the mindset I use whenever I travel somewhere new. Do my research. Research every possibility, ever road I want to travel, every destination. Gathering information for college to me has the same significance as packing for a new country. Turning a foreign land into an itinerary, or turn my ambition to a goal with a road. I have intentionally placed myself in uncomfortable situations, a process of desensitization to make the unknown known.

There is no place like home. That is a statement I have grown very close to, because when you know nothing around you, you still have the knowledge of yourself. I stick to my roots, my faith, my values, because the damage of being lost cannot compare to the damage of losing yourself. Believing in myself, knowing who I am at heart, that ensures I stay true to myself, no matter how cold the country I’ll visit will be, no matter how different I find college to be. Home is where the heart is.`;

  const essayFil = `Ang pangalan ko ay George Ethan Go Sarmago, at naniniwala akong ako ay kahanga-hanga. Naniniwala akong lahat tayo ay gayon, at para sa akin, ang nagtutulak sa isang tao ay ang kanilang hilig o passion. Ang mga hilig ay subhektibong bagay, at isa sa aking maraming hilig ay ang paglalakbay. Hindi pa ako nakapunta sa pinakamaraming bansa, bahagya pa lang akong nakatapak sa Europa at hindi pa nakakarating sa Amerika, ngunit nais kong isipin na mayroon akong napaka-magkakaibang kasaysayan ng paglalakbay. Narinig ko na "Ang paglalakbay ay ang tanging bagay na mabibili mo na nagpapayaman sa iyo" at palagi ko itong pinaninindigan. Ang mga karanasan ay subhektibo, ngunit ang paglalakbay ay isang bagay na hinding-hindi ko malilimutan.

Dalawang bansa ang namumukod-tangi sa akin sa kung ano ang itinuro nila sa akin: ang UAE (partikular ang Dubai) at Turkiye. Ang Dubai ang walang alinlangan na pinaka-magarbong bansang nabisita ko, pumapangalawa ang Hongkong, at binabanggit ko ang Dubai dahil mayroong hangganan doon. Isang hangganan sa pagitan ng mayayaman at mahihirap. Ang hotel na tinuluyan ko ay malapit sa sentro ng lungsod ngunit nasa mas mahirap na bahagi ng Dubai, at talagang may pagkakaiba. Sa sentro mismo, makikita mo kung nasaan ang lahat ng mga post sa Instagram, ang mga tao doon ay pawang mayayaman, magarbo, nagpapakitang-gilas ng kanilang salapi, ngunit lumabas ka lang nang kaunti at mayroon nang ibang mundo.

Ang talagang tumatak sa akin sa Dubai ay ang napakalakas na komunidad ng mga Pilipino sa lugar. Hindi sila matatagpuan sa sentro ng lungsod; nasa labas na rehiyon sila ng Dubai. Binibisita namin ang Filipino weekend fair na mayroon sila doon, at para itong maliit na Pilipinas, ngunit hindi ito ang pinaka-kaaya-ayang tingnan. Mukhang hindi opisyal ang pagkakatatag nito, na nalaman ko kalaunan na totoo nga. Walang ganoong pagkakapatiran ang Dubai gaya ng mayroon kaming mga Pilipino sa aming mga turista; hindi sila ganoon kagalang sa bisita. Sinigawan ako sa isang wikang hindi ko naiintindihan dahil sa maling daan noong unang beses kong bumisita sa Dubai. Iyon ang unang pagkakataon na may nangyaring ganoon sa akin at sobrang nagulat ako dahil sa totoo lang, hindi ko inakalang mararanasan ko iyon.

Pinalaki ako ng Pilipinas nang tama. Tinuruan kaming maging palakaibigan, magalang sa bisita, at may respeto. Hindi lahat ng bansa ay may ganoong pribilehiyo. Napakalinaw ng mentalidad sa Dubai; ang mga tao ay mabait sa iyo kung binabayaran silang maging mabait.

Ang Turkey ay kakaiba, minahal ko ang Turkey, bago ito sa akin. Ito ang pinakamalapit na narating ko sa Europa at naramdaman ko iyon. Ang arkitektura, ang pagkaing ibinigay sa akin, ang klima na nagpakulay-ube sa aking mga daliri. Ngunit ang kanilang mga tao ay hindi gaya ng mga Pilipino; hindi nila naramdamang parang tahanan. Pinagpala akong mapabilang sa isang kapaligiran kung saan ang tahanan ay nangangahulugang pagkakapatiran, isang magalang na kapaligiran, ang pakiramdam na parang pamilya tayong lahat.

Sa tuwing bumabalik ako sa Cebu pagkatapos ng aking mga paglalakbay, tinutulungan ako nitong mas mapahalagahan ang aming kultura. Kami ng aking mga magulang ay palaging may pagnanais na kumain ng Lechon pagkaalis namin ng Cebu, hindi lang para sa mga biyaheng internasyonal kundi pati sa mga lokal na biyahe rin. Ganoon ko pinaniniwalaang ang Cebu ay may isa sa pinakamasarap na pagkain sa mundong ito. Pinapahalagahan ko ang pagkakapatiran namin bilang mga Cebuano, pinapahalagahan ko ang marinig ang aming wika kahit bahagya ko lang itong naiintindihan, at mas napapahalagahan ko ito lalo sa tuwing bumabalik ako mula sa isang mahabang biyahe.

Babalik nang kaunti sa Dubai, ang masigawan sa wikang hindi ko naiintindihan ay hindi pangkaraniwan at tila nakaka-trauma, ngunit itinuro nito sa akin ang kababaang-loob. Itinuro nito sa akin ang katotohanan na hindi lahat ng lugar ay parang Cebu; ang "pagpunta sa maling daan" ay madalas na bahagi ng paglalakbay. Malapit na ang panahon para sa kolehiyo, at haharapin ko na ang nakakatakot na pagbabagong iyon. Bagama't kailangan ko itong tanggapin, hindi nito binabago ang katotohanan na natatakot ako sa hindi pa nalalaman.

Upang hamunin ang takot na ito na nananatili hanggang sa mag-kolehiyo ako, ginamit ko ang mentalidad na ginagamit ko sa tuwing naglalakbay ako sa bagong lugar. Magsaliksik. Magsaliksik sa bawat posibilidad, bawat daang nais kong tahakin, bawat destinasyon. Ang pangangalap ng impormasyon para sa kolehiyo para sa akin ay may parehong kahalagahan sa pag-eempake para sa isang bagong bansa. Gawing isang itinerary ang isang dayuhang lupain, o gawing isang layunin na may landas ang aking ambisyon. Sinasadya kong ilagay ang aking sarili sa mga hindi komportableng sitwasyon, isang proseso ng desensitization upang gawing pamilyar ang hindi pa nalalaman.

Walang katulad ang tahanan. Iyan ay isang pahayag na naging malapit sa akin, dahil kapag wala kang alam sa paligid mo, mayroon ka pa ring kaalaman sa iyong sarili. Naninindigan ako sa aking pinagmulan, sa aking pananampalataya, sa aking mga halaga, dahil ang pinsala ng pagkaligaw ay hindi maikukumpara sa pinsala ng pagkawala ng iyong sarili. Ang paniniwala sa aking sarili, ang pagkilala kung sino ako sa aking puso, ay tumitiyak na mananatili akong tapat sa aking sarili, gaano man kalamig ang bansang bibisitahin ko, gaano man kaiba ang matatagpuan ko sa kolehiyo. Ang tahanan ay kung nasaan ang puso.`;

  return (
    <div className="bg-background min-h-screen text-foreground overflow-x-hidden relative font-sans">
      <div className="bg-noise fixed inset-0 pointer-events-none opacity-[0.03] z-50"></div>
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-grid-pattern text-primary/10"></div>

      {/* Recreated Header Section */}
      <header className="relative w-full pt-16 pb-8 px-6 flex flex-col items-center">
        <div className="max-w-4xl w-full bg-background border-4 border-foreground rounded-[2rem] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-12 md:p-24 flex flex-col items-center justify-center text-center space-y-8 bg-gradient-to-br from-white to-accent/5">
          <div className="bg-accent px-6 py-2 rounded-full border-2 border-foreground font-heading font-black text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-[-2deg]">
            George's Bionote!
          </div>
          <h1 className="text-7xl md:text-[10rem] font-display text-primary leading-none drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] italic">
            Who are <br/> you?
          </h1>
          <p className="text-2xl md:text-3xl font-heading font-black text-foreground/80">
            or really who am I?
          </p>
        </div>
        
        {/* Navigation Tabs */}
        <div className="mt-12 flex bg-white border-4 border-foreground rounded-full p-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sticky top-6 z-50">
          <button 
            onClick={() => setActiveTab("story")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-heading font-black text-lg transition-all ${activeTab === 'story' ? 'bg-primary text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'hover:bg-muted'}`}
          >
            <Layout className="w-5 h-5" /> Story
          </button>
          <button 
            onClick={() => setActiveTab("essay")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-heading font-black text-lg transition-all ${activeTab === 'essay' ? 'bg-secondary text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'hover:bg-muted'}`}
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

              {/* Transition Section */}
              <section className="bg-secondary p-12 md:p-20 rounded-[4rem] border-4 border-foreground shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] text-white">
                <h2 className="text-6xl md:text-8xl mb-8 leading-tight font-display">Next Chapter</h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <p className="text-2xl font-heading font-bold leading-relaxed">
                    It’s halos time for college, and I am soon to face that daunting, dreaded transition.
                  </p>
                  <div className="bg-white/10 p-8 rounded-3xl border-2 border-white/20 text-xl font-heading">
                    "To challenge this fear, I have adopted the mindset I use whenever I travel somewhere new. Do my research. Turning a foreign land into an itinerary."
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
              className="mt-12 space-y-8"
            >
              {/* Language Sub-tabs */}
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => setEssayLang("en")}
                  className={`px-6 py-2 rounded-full border-2 border-foreground font-heading font-bold transition-all ${essayLang === 'en' ? 'bg-accent shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-white hover:bg-muted'}`}
                >
                  English
                </button>
                <button 
                  onClick={() => setEssayLang("fil")}
                  className={`px-6 py-2 rounded-full border-2 border-foreground font-heading font-bold transition-all ${essayLang === 'fil' ? 'bg-accent shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-white hover:bg-muted'}`}
                >
                  Filipino
                </button>
              </div>

              <div className="bg-white p-8 md:p-16 rounded-[3rem] border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-6xl text-secondary mb-12 font-display text-center underline decoration-accent decoration-8 underline-offset-8">
                  {essayLang === 'en' ? 'The Full Journey' : 'Ang Buong Paglalakbay'}
                </h2>
                <div className="space-y-6 text-xl font-heading leading-relaxed text-foreground/80 first-letter:text-6xl first-letter:font-display first-letter:mr-3 first-letter:float-left first-letter:text-primary">
                  {(essayLang === 'en' ? essayEn : essayFil).split('\n\n').map((paragraph, i) => (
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