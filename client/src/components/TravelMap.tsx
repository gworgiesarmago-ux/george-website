import { useState, useEffect, useRef } from "react";

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Shrikhand&family=Bricolage+Grotesque:wght@400;600;800&family=Alex+Brush&display=swap";
document.head.appendChild(fontLink);

const C = {
  fg:"hsl(240,10%,10%)", primary:"hsl(330,81%,60%)",
  secondary:"hsl(190,90%,40%)", accent:"hsl(45,100%,50%)",
  muted:"hsl(45,30%,90%)", white:"#ffffff",
};
const gradBg = "linear-gradient(135deg,hsl(45,100%,96%) 0%,hsl(330,60%,94%) 35%,hsl(190,60%,92%) 70%,hsl(45,80%,90%) 100%)";

const VISITED = {
  PH:{ name:"Philippines", flag:"🇵🇭", label:"Home",                    note:"Cebu lechon, brotherhood & where the heart is.",             isHome:true, numericId:608, centroid:[122.5,12.8]  },
  AE:{ name:"UAE (Dubai)", flag:"🇦🇪", label:"The Visible Border",       note:"Taught me humility. Not everywhere feels like home.",                      numericId:784, centroid:[54.5,24.0]   },
  TR:{ name:"Türkiye",     flag:"🇹🇷", label:"The Unique Cold",           note:"Architecture, purple fingers & the closest I've been to Europe.",          numericId:792, centroid:[35.0,39.0]   },
  HK:{ name:"Hong Kong",   flag:"🇭🇰", label:"The Flashy Second",         note:"Close second to Dubai's glamour.",                                         numericId:344, centroid:[114.2,22.3]  },
  TH:{ name:"Thailand",    flag:"🇹🇭", label:"Almost Cebu Good",          note:"Food was good, not Cebu good but good.",                                   numericId:764, centroid:[100.5,15.0]  },
  JP:{ name:"Japan",       flag:"🇯🇵", label:"DisneySea & Tower Records", note:"Always go Disney Sea and Tower Records Shibuya.",                          numericId:392, centroid:[138.0,37.0]  },
  SG:{ name:"Singapore",   flag:"🇸🇬", label:"Eras Tour Capital",         note:"Eras Tour was the best thing to happen there.",                            numericId:702, centroid:[103.8,1.4]   },
  MY:{ name:"Malaysia",    flag:"🇲🇾", label:"Georgetown on Top",         note:"Georgetown on top.",                                                       numericId:458, centroid:[109.5,2.5]   },
  AU:{ name:"Australia",   flag:"🇦🇺", label:"When in Rome",              note:"Kangaroo tasted amazing.",                                                 numericId:36,  centroid:[134.0,-25.0] },
};

const ID_TO_ISO = Object.fromEntries(Object.entries(VISITED).map(([iso,v])=>[v.numericId,iso]));
const W=960, H=500, VIEWBOX="0 60 960 400";

function project(lon, lat) { return [(lon+180)/360*W, (90-lat)/180*H]; }

function topoToSvg(topoArcs, scale, translate, arcIndices) {
  let d = "";
  for (const ring of arcIndices) {
    let first = true;
    for (const idx of ring) {
      const rev = idx < 0;
      const raw = topoArcs[rev ? ~idx : idx];
      const pts = rev ? [...raw].reverse() : raw;
      let dx=0, dy=0;
      for (let i=0; i<pts.length; i++) {
        dx += pts[i][0]; dy += pts[i][1];
        const lon = dx*scale[0]+translate[0], lat = dy*scale[1]+translate[1];
        const [x,y] = project(lon, lat);
        d += (first && i===0) ? `M${x.toFixed(1)},${y.toFixed(1)}` : `L${x.toFixed(1)},${y.toFixed(1)}`;
        first = false;
      }
    }
    d += "Z";
  }
  return d;
}

function flightArc(lon1,lat1,lon2,lat2) {
  const [x1,y1]=project(lon1,lat1), [x2,y2]=project(lon2,lat2);
  const mx=(x1+x2)/2, my=(y1+y2)/2 - Math.hypot(x2-x1,y2-y1)*0.18;
  return `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
}

const FLIGHTS=[["PH","AE"],["PH","HK"],["PH","TH"],["PH","JP"],["PH","SG"],["PH","MY"],["PH","AU"],["AE","TR"]];

function TravelMap() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then(r => r.json())
      .then(topo => {
        const { scale, translate } = topo.transform;
        const result = [];
        for (const geom of topo.objects.countries.geometries) {
          const id = Number(geom.id);
          const iso = ID_TO_ISO[id] ?? null;
          let d = "";
          if (geom.type === "Polygon") d = topoToSvg(topo.arcs, scale, translate, geom.arcs);
          else if (geom.type === "MultiPolygon") for (const poly of geom.arcs) d += topoToSvg(topo.arcs, scale, translate, poly);
          if (d) result.push({ id, iso, d });
        }
        setCountries(result);
        setLoading(false);
      }).catch(() => setLoading(false));
  }, []);

  const active = selected ?? hovered;
  const activeData = active ? VISITED[active] : null;

  return (
    <div style={{background:C.white, borderRadius:48, border:`4px solid ${C.fg}`, boxShadow:`12px 12px 0 ${C.fg}`, overflow:"hidden"}}>
      <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:16,padding:"28px 28px 12px"}}>
        <div>
          <div style={{fontFamily:"Shrikhand",fontSize:28,color:C.fg}}>Where I've Been</div>
          <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:12,color:"rgba(10,10,25,0.45)",marginTop:3}}>
            {Object.keys(VISITED).length} countries · click to explore
          </div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {[["Home",C.primary,"hsl(330,81%,95%)"],["Visited",C.secondary,"hsl(190,60%,93%)"]].map(([lbl,dot,bg]) => (
            <div key={lbl} style={{display:"flex",alignItems:"center",gap:7,background:bg,border:`2px solid ${C.fg}`,borderRadius:999,padding:"4px 14px"}}>
              <div style={{width:9,height:9,borderRadius:"50%",background:dot,border:`1px solid ${C.fg}`}}/>
              <span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:11}}>{lbl}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{margin:"0 20px 14px",borderRadius:28,overflow:"hidden",border:`4px solid ${C.fg}`,background:"hsl(205,55%,82%)",position:"relative",minHeight:160}}>
        {loading && (
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",zIndex:10}}>
            <div style={{width:36,height:36,border:`4px solid ${C.fg}`,borderTopColor:C.primary,borderRadius:"50%",animation:"spin 1s linear infinite"}}/>
          </div>
        )}
        <svg viewBox={VIEWBOX} style={{width:"100%",display:"block"}}>
          <defs>
            <pattern id="od" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="8" cy="8" r="1.1" fill="hsl(205,62%,68%)"/>
            </pattern>
            <filter id="cg" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <rect x="0" y="0" width={W} height={H} fill="url(#od)"/>
          {countries.filter(c=>!c.iso).map(c=>(
            <path key={c.id} d={c.d} fill="hsl(44,22%,80%)" stroke="hsl(240,8%,50%)" strokeWidth="0.4" strokeLinejoin="round"/>
          ))}
          {FLIGHTS.map(([from,to],i) => {
            const lit = active===from||active===to;
            return <path key={i} d={flightArc(...VISITED[from].centroid,...VISITED[to].centroid)} fill="none"
              stroke={lit?"hsl(330,81%,55%)":"hsl(330,60%,74%)"} strokeWidth={lit?2:1} strokeDasharray="5 4" opacity={lit?1:0.4}/>;
          })}
          {countries.filter(c=>c.iso).map(c => {
            const data = VISITED[c.iso], isActive = active===c.iso;
            return (
              <g key={c.iso} onMouseEnter={()=>setHovered(c.iso)} onMouseLeave={()=>setHovered(null)}
                onClick={()=>setSelected(selected===c.iso?null:c.iso)} style={{cursor:"pointer"}}
                filter={isActive?"url(#cg)":undefined}>
                <path d={c.d}
                  fill={isActive?(data.isHome?"hsl(330,81%,50%)":"hsl(190,90%,34%)"):(data.isHome?"hsl(330,81%,68%)":"hsl(190,90%,55%)")}
                  stroke={C.fg} strokeWidth={isActive?2:1.2} strokeLinejoin="round"/>
              </g>
            );
          })}
          {Object.entries(VISITED).map(([iso,data]) => {
            const [px,py] = project(...data.centroid), isActive = active===iso;
            return (
              <g key={`p-${iso}`} style={{pointerEvents:"none"}}>
                <circle cx={px+1.5} cy={py+1.5} r={isActive?8:5.5} fill="rgba(0,0,0,0.2)"/>
                <circle cx={px} cy={py} r={isActive?8:5.5} fill={data.isHome?"hsl(330,81%,55%)":"hsl(190,90%,36%)"} stroke="white" strokeWidth="2"/>
                <text x={px} y={py+4} textAnchor="middle" fontSize={isActive?9:7} fill="white" fontWeight="bold">{data.isHome?"★":"✦"}</text>
                {isActive && <>
                  <rect x={px-15} y={py-34} width={30} height={18} rx={4} fill="white" stroke={C.fg} strokeWidth="1.8"/>
                  <text x={px} y={py-20} textAnchor="middle" fontSize="12">{data.flag}</text>
                </>}
              </g>
            );
          })}
          <text x="920" y="108" fontSize="20" opacity="0.10" transform="rotate(-20 920 108)">✈</text>
        </svg>
      </div>

      <div style={{padding:"0 28px 28px"}}>
        <div style={{minHeight:76,marginBottom:24}}>
          {activeData ? (
            <div style={{borderRadius:14,padding:18,display:"flex",alignItems:"flex-start",gap:16,
              background:activeData.isHome?"hsl(330,81%,96%)":"hsl(190,60%,95%)",
              border:`3px solid ${C.fg}`,boxShadow:`5px 5px 0 ${C.fg}`}}>
              <span style={{fontSize:36,lineHeight:1,flexShrink:0}}>{activeData.flag}</span>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3,flexWrap:"wrap"}}>
                  <span style={{fontFamily:"Shrikhand",fontSize:20}}>{activeData.name}</span>
                  {activeData.isHome && <span style={{background:C.primary,color:"white",fontSize:9,fontFamily:"'Bricolage Grotesque'",fontWeight:900,padding:"2px 7px",borderRadius:999,border:`1px solid ${C.fg}`}}>HOME</span>}
                </div>
                <div style={{fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:9,color:"rgba(10,10,25,0.4)",letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:5}}>{activeData.label}</div>
                <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:14,color:"rgba(10,10,25,0.75)",lineHeight:1.6}}>{activeData.note}</div>
              </div>
            </div>
          ) : (
            <div style={{borderRadius:14,border:`2px dashed rgba(10,10,25,0.2)`,padding:14,display:"flex",alignItems:"center",gap:10,color:"rgba(10,10,25,0.3)"}}>
              <span>📍</span>
              <span style={{fontFamily:"'Bricolage Grotesque'",fontSize:13}}>Click a highlighted country to read George's take</span>
            </div>
          )}
        </div>
        <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
          {Object.entries(VISITED).map(([code,data]) => {
            const sel = selected===code;
            return (
              <button key={code} onClick={()=>setSelected(sel?null:code)} style={{
                display:"flex",alignItems:"center",gap:5,padding:"5px 12px",borderRadius:999,
                border:`2px solid ${C.fg}`,fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:12,
                background:sel?"hsl(240,10%,28%)":C.white, color:sel?C.white:C.fg,
                boxShadow:sel?`2px 2px 0 rgba(0,0,0,0.3)`:"none", cursor:"pointer",
              }}>
                {data.flag} {data.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function useInView() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold:0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

function Reveal({ children, dir="up", delay=0 }) {
  const [ref, vis] = useInView();
  const transforms = { up:"translateY(48px)", left:"translateX(-56px)", right:"translateX(56px)", scale:"scale(0.88)" };
  return (
    <div ref={ref} style={{
      transition:`opacity 0.65s ${delay}s cubic-bezier(0.22,1,0.36,1), transform 0.65s ${delay}s cubic-bezier(0.22,1,0.36,1)`,
      opacity:vis?1:0, transform:vis?"none":transforms[dir],
    }}>
      {children}
    </div>
  );
}

const essay = `My name is George Ethan Go Sarmago, and I believe I am amazing. I believe we all are, and to me, what drives a person is their passion. One of my many passions is travelling. I haven't been to the most countries, I barely entered Europe and never touched the Americas, but I like to think I have a very diverse travel history. "Travel is the only thing you can buy that makes you richer" — I always stand by that.

Two countries that stand out are the UAE (Dubai specifically) and Türkiye. Dubai was the flashiest country I've visited — Hongkong a close second. But I call Dubai out because there is a border. A border between the rich and the poor. Step into the city proper and you see where all the Instagram posts are. Step outside and there's a whole other world.

The Philippines raised me right. We were raised to be friendly, hospitable, respectful. Not every country has that privilege. In Dubai, people are nice to you if they're paid to be nice. I was yelled at in a language I didn't understand — the first time anything like that had happened to me.

Türkiye was unique. The architecture, the food, the climate which turned my fingers purple. But their people didn't feel like home. I was blessed to be raised in an environment where home means brotherhood.

Whenever I return to Cebu, I appreciate our culture even more. Me and my parents always get Lechon after leaving Cebu — that is how much I believe Cebu has one of the best foods on this planet.

There is no place like home. When you know nothing around you, you still have the knowledge of yourself. I stick to my roots, my faith, my values. Home is where the heart is.`;

export default function App() {
  const [tab, setTab] = useState("story");

  return (
    <div style={{minHeight:"100vh", background:gradBg, fontFamily:"'Bricolage Grotesque',sans-serif", color:C.fg, overflowX:"hidden"}}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes rock { 0%,100%{transform:rotate(0)} 25%{transform:rotate(-1.5deg)} 75%{transform:rotate(1.5deg)} }
        @keyframes fadeDown { from{opacity:0;transform:translateY(-24px)} to{opacity:1;transform:none} }
        * { box-sizing: border-box; }
        button { cursor: pointer; font-family: inherit; }
      `}</style>

      {/* Dot grid */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",opacity:0.14,
        backgroundImage:"radial-gradient(circle,rgba(10,10,25,0.5) 1px,transparent 1px)",
        backgroundSize:"28px 28px",zIndex:0}}/>

      {/* HEADER */}
      <header style={{position:"relative",padding:"56px 20px 28px",display:"flex",flexDirection:"column",alignItems:"center",zIndex:1}}>
        <div style={{
          maxWidth:760,width:"100%",background:C.white,border:`4px solid ${C.fg}`,borderRadius:32,
          boxShadow:`12px 12px 0 ${C.fg}`,padding:"clamp(36px,5vw,64px) clamp(24px,5vw,52px)",
          display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:24,
          animation:"fadeDown 0.7s cubic-bezier(0.22,1,0.36,1) both",
        }}>
          <div style={{
            background:C.accent,padding:"7px 22px",borderRadius:999,border:`2px solid ${C.fg}`,
            fontWeight:900,fontSize:16,boxShadow:`4px 4px 0 ${C.fg}`,transform:"rotate(-2deg)",
            animation:"fadeDown 0.6s 0.2s both",
          }}>George's Bionote!</div>

          <div style={{
            fontFamily:"Shrikhand",fontSize:"clamp(52px,11vw,108px)",color:C.primary,lineHeight:0.9,
            textShadow:`4px 4px 0 ${C.fg}`,fontStyle:"italic",animation:"fadeDown 0.7s 0.35s both",
          }}>Who are<br/>you?</div>

          <div style={{fontWeight:900,fontSize:"clamp(15px,2.5vw,22px)",color:"rgba(10,10,25,0.7)",animation:"fadeDown 0.6s 0.5s both"}}>
            or really who am I?
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          marginTop:44,display:"flex",background:C.white,border:`4px solid ${C.fg}`,borderRadius:999,
          padding:7,boxShadow:`6px 6px 0 ${C.fg}`,position:"sticky",top:16,zIndex:50,
          animation:"fadeDown 0.5s 0.65s both",
        }}>
          {[["story","📖 Story"],["essay","📝 Full Essay"]].map(([id,label]) => (
            <button key={id} onClick={()=>setTab(id)} style={{
              padding:"10px 20px",borderRadius:999,fontWeight:900,fontSize:15,border:"none",transition:"all 0.2s",
              background:tab===id?(id==="story"?C.primary:C.secondary):"transparent",
              color:tab===id?C.white:C.fg,
              boxShadow:tab===id?`2px 2px 0 ${C.fg}`:"none",
            }}>{label}</button>
          ))}
        </div>
      </header>

      <main style={{maxWidth:1080,margin:"0 auto",padding:"0 20px 88px",position:"relative",zIndex:1}}>

        {/* STORY */}
        {tab==="story" && (
          <div style={{display:"flex",flexDirection:"column",gap:64,marginTop:36}}>

            {/* Intro quote */}
            <Reveal dir="scale">
              <div style={{background:C.white,padding:"clamp(28px,5vw,52px)",borderRadius:44,border:`4px solid ${C.fg}`,
                boxShadow:`10px 10px 0 ${C.fg}`,textAlign:"center",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,right:20,fontSize:80,color:`${C.primary}18`,fontFamily:"Shrikhand",lineHeight:1}}>❝</div>
                <div style={{fontFamily:"'Alex Brush'",fontSize:"clamp(20px,4vw,38px)",color:C.primary,lineHeight:1.35,marginBottom:18,position:"relative",zIndex:1}}>
                  Travel is the only thing you can buy that makes you richer.
                </div>
                <div style={{fontSize:"clamp(14px,2vw,17px)",lineHeight:1.8,maxWidth:560,margin:"0 auto",color:"rgba(10,10,25,0.7)"}}>
                  My name is George Ethan Go Sarmago, and I believe I am amazing. I believe we all are — what drives a person is their passion.
                </div>
              </div>
            </Reveal>

            {/* Map */}
            <Reveal dir="up"><TravelMap/></Reveal>

            {/* Cards */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:24}}>
              <Reveal dir="left">
                <div style={{background:C.white,padding:32,borderRadius:32,border:`4px solid ${C.fg}`,
                  boxShadow:`12px 12px 0 ${C.secondary}`,height:"100%"}}>
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                    <span style={{fontSize:24}}>🌐</span>
                    <span style={{fontFamily:"Shrikhand",fontSize:22}}>The Visible Border</span>
                  </div>
                  <p style={{fontSize:15,lineHeight:1.78,color:"rgba(10,10,25,0.78)"}}>
                    Dubai was the flashiest country I've visited — but step outside and there's a whole other world. It taught me humility. Not everywhere will feel like Cebu.
                  </p>
                </div>
              </Reveal>
              <Reveal dir="right" delay={0.15}>
                <div style={{background:C.white,padding:32,borderRadius:32,border:`4px solid ${C.fg}`,
                  boxShadow:`12px 12px 0 ${C.primary}`,height:"100%"}}>
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                    <span style={{fontSize:24}}>📍</span>
                    <span style={{fontFamily:"Shrikhand",fontSize:22}}>The Unique Cold</span>
                  </div>
                  <p style={{fontSize:15,lineHeight:1.78,color:"rgba(10,10,25,0.78)"}}>
                    Türkiye was unique — the architecture, the food, the climate that turned my fingers purple. But their people didn't feel like home.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Homecoming */}
            <Reveal dir="up">
              <div style={{background:C.accent,padding:"clamp(36px,5vw,60px)",borderRadius:56,border:`4px solid ${C.fg}`,boxShadow:`16px 16px 0 ${C.fg}`}}>
                <div style={{fontFamily:"Shrikhand",fontSize:"clamp(40px,8vw,76px)",marginBottom:24,lineHeight:1}}>Homecoming</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:24}}>
                  <Reveal dir="left" delay={0.2}>
                    <p style={{fontWeight:700,fontSize:"clamp(15px,2vw,18px)",lineHeight:1.7}}>
                      The Philippines raised me right. Whenever I return to Cebu, I appreciate the brotherhood we have as Cebuanos.
                    </p>
                  </Reveal>
                  <Reveal dir="right" delay={0.35}>
                    <div style={{background:"rgba(255,255,255,0.42)",backdropFilter:"blur(8px)",padding:24,borderRadius:20,border:`2px solid ${C.fg}`,fontStyle:"italic",fontSize:15,lineHeight:1.78}}>
                      "Me and my parents always get Lechon after leaving Cebu — that is how much I believe Cebu has one of the best foods on this planet."
                    </div>
                  </Reveal>
                </div>
              </div>
            </Reveal>

            {/* Next Chapter */}
            <Reveal dir="up">
              <div style={{background:C.secondary,padding:"clamp(36px,5vw,60px)",borderRadius:56,border:`4px solid ${C.fg}`,boxShadow:`16px 16px 0 ${C.fg}`,color:C.white}}>
                <div style={{fontFamily:"Shrikhand",fontSize:"clamp(40px,8vw,76px)",marginBottom:24,lineHeight:1}}>Next Chapter</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:24}}>
                  <Reveal dir="left" delay={0.2}>
                    <p style={{fontWeight:700,fontSize:"clamp(15px,2vw,18px)",lineHeight:1.7}}>
                      It's almost time for college, and I am soon to face that daunting, dreaded transition.
                    </p>
                  </Reveal>
                  <Reveal dir="right" delay={0.35}>
                    <div style={{background:"rgba(255,255,255,0.1)",padding:24,borderRadius:20,border:"2px solid rgba(255,255,255,0.2)",fontSize:15,lineHeight:1.78}}>
                      "I adopted the mindset I use when travelling somewhere new, do my research. Turning a foreign land into an itinerary."
                    </div>
                  </Reveal>
                </div>
              </div>
            </Reveal>

            {/* Final quote */}
            <Reveal dir="scale">
              <div style={{textAlign:"center"}}>
                <div style={{background:C.white,padding:"clamp(28px,4vw,48px)",borderRadius:44,border:`4px solid ${C.fg}`,
                  boxShadow:`12px 12px 0 ${C.fg}`,display:"inline-block",maxWidth:740}}>
                  <div style={{fontFamily:"'Alex Brush'",fontSize:"clamp(18px,3.5vw,34px)",color:C.primary,lineHeight:1.5,marginBottom:18}}>
                    "The damage of being lost in a city cannot compare to the damage of losing yourself."
                  </div>
                  <div style={{display:"inline-flex",alignItems:"center",gap:10,background:C.muted,
                    border:`2px solid ${C.fg}`,borderRadius:999,padding:"7px 22px",fontWeight:700,fontSize:12,
                    animation:"rock 4s ease-in-out infinite"}}>
                    ✨ STAY TRUE TO YOUR ROOTS ✨
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* ESSAY */}
        {tab==="essay" && (
          <div style={{marginTop:36,display:"flex",flexDirection:"column",gap:20,alignItems:"center"}}>
            <div style={{background:C.white,padding:"clamp(28px,5vw,52px)",borderRadius:44,border:`4px solid ${C.fg}`,
              boxShadow:`12px 12px 0 ${C.fg}`,maxWidth:780,width:"100%"}}>
              <div style={{fontFamily:"Shrikhand",fontSize:"clamp(26px,5vw,46px)",color:C.secondary,textAlign:"center",
                marginBottom:32,textDecoration:"underline",textDecorationColor:C.accent,
                textDecorationThickness:5,textUnderlineOffset:8}}>
                The Full Journey
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:18}}>
                {essay.split("\n\n").map((p,i) => (
                  <p key={i} style={{fontSize:"clamp(13px,2vw,16px)",lineHeight:1.88,color:"rgba(10,10,25,0.76)"}}>{p}</p>
                ))}
              </div>
              <div style={{marginTop:36,paddingTop:18,borderTop:`3px dashed ${C.muted}`,display:"flex",justifyContent:"center"}}>
                <div style={{background:C.accent,padding:"11px 26px",borderRadius:999,border:`2px solid ${C.fg}`,fontFamily:"Shrikhand",fontSize:19,transform:"rotate(2deg)"}}>
                  — George Ethan Go Sarmago
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
