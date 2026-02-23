import { useState, useEffect, useRef } from "react";
import georgePhoto from "../assets/george.jpg";
import sabrinaCover from "../assets/sabrina carpenter.webp";
import ttpdCover from "../assets/ttpd.jpg";
import manchildAudio from "../assets/audio/manchild.mp3";
import guiltyAudio from "../assets/audio/guilty.mp3";
import p1  from "../assets/photos/1.JPG";
import p2  from "../assets/photos/2.jpg";
import p3  from "../assets/photos/3.JPG";
import p4  from "../assets/photos/4.JPG";
import p5  from "../assets/photos/5.png";
import p6  from "../assets/photos/6.png";
import p7  from "../assets/photos/7.jpg";
import p8  from "../assets/photos/8.png";
import p9  from "../assets/photos/9.png";
import p10 from "../assets/photos/10.jpg";
import p11 from "../assets/photos/11.jpg";
import p12 from "../assets/photos/12.jpg";
import p13 from "../assets/photos/13.png";
import p14 from "../assets/photos/14.png";
import p15 from "../assets/photos/15.png";
import p16 from "../assets/photos/16.png";
import p17 from "../assets/photos/17.jpg";
import p18 from "../assets/photos/18.png";
import p19 from "../assets/photos/19.png";
import p20 from "../assets/photos/20.png";

// ── Fonts ─────────────────────────────────────────────────────────────────────
const fl = document.createElement("link");
fl.rel = "stylesheet";
fl.href = "https://fonts.googleapis.com/css2?family=Shrikhand&family=Bricolage+Grotesque:wght@400;600;800&family=Alex+Brush&display=swap";
document.head.appendChild(fl);

// ── Design tokens ─────────────────────────────────────────────────────────────
const LIGHT = {
  fg:        "hsl(240,10%,10%)",
  primary:   "hsl(330,81%,60%)",
  secondary: "hsl(190,90%,40%)",
  accent:    "hsl(45,100%,50%)",
  muted:     "hsl(45,30%,90%)",
  white:     "#ffffff",
  surface:   "#ffffff",
  grad:      "linear-gradient(135deg,hsl(45,100%,96%) 0%,hsl(330,60%,94%) 35%,hsl(190,60%,92%) 70%,hsl(45,80%,90%) 100%)",
  cardBg:    "#ffffff",
  mapSea:    "hsl(205,55%,82%)",
  mapDot:    "hsl(205,62%,68%)",
  mapLand:   "hsl(44,22%,80%)",
  mapStroke: "hsl(240,8%,50%)",
  bodyText:  "rgba(10,10,25,0.76)",
  subText:   "rgba(10,10,25,0.45)",
  dimText:   "rgba(10,10,25,0.3)",
  border:    "hsl(240,10%,10%)",
  dashed:    "rgba(10,10,25,0.2)",
};
const DARK = {
  fg:        "hsl(240,10%,92%)",
  primary:   "hsl(330,90%,72%)",
  secondary: "hsl(190,90%,55%)",
  accent:    "hsl(45,100%,55%)",
  muted:     "hsl(240,10%,18%)",
  white:     "hsl(240,10%,14%)",
  surface:   "hsl(240,10%,14%)",
  grad:      "linear-gradient(135deg,hsl(240,12%,7%) 0%,hsl(260,10%,9%) 50%,hsl(240,12%,8%) 100%)",
  cardBg:    "hsl(240,10%,14%)",
  mapSea:    "hsl(205,30%,18%)",
  mapDot:    "hsl(205,30%,28%)",
  mapLand:   "hsl(240,10%,28%)",
  mapStroke: "hsl(240,10%,42%)",
  bodyText:  "rgba(220,220,240,0.82)",
  subText:   "rgba(220,220,240,0.42)",
  dimText:   "rgba(220,220,240,0.28)",
  border:    "hsl(240,10%,92%)",
  dashed:    "rgba(220,220,240,0.2)",
};

// ── Translations ──────────────────────────────────────────────────────────────
const T = {
  en: {
    badge: "Hi There!",
    headline1: "Who are", headline2: "you?",
    subheadline: "or really who am I?",
    tabStory: "📖 Story", tabEssay: "📝 Full Essay", tabAbout: "👤 About Me", tabGallery: "📸 Gallery",
    switchLang: "🇵🇭 Filipino",
    quoteHero: "Travel is the only thing you can buy that makes you richer.",
    introBody: "My name is George Ethan Go Sarmago, and I believe I am amazing. I believe we all are. What drives a person is their passion.",
    card1Title: "The Visible Border",
    card1Body: "Dubai was the flashiest country I've visited. Step outside and there's a whole other world. It taught me humility. Not everywhere will feel like Cebu.",
    card2Title: "The Unique Cold",
    card2Body: "Türkiye was unique. The architecture, the food, the climate that turned my fingers purple. But their people didn't feel like home.",
    homeTitle: "Homecoming",
    homeLeft: "The Philippines raised me right. Whenever I return to Cebu, I appreciate the brotherhood we have as Cebuanos.",
    homeRight: '"Me and my parents always get Lechon after leaving Cebu. That is how much I believe Cebu has one of the best foods on this planet."',
    nextTitle: "Next Chapter",
    nextLeft: "It's almost time for college, and I am soon to face that daunting, dreaded transition.",
    nextRight: '"I adopted the mindset I use when travelling somewhere new. Do my research. Turning a foreign land into an itinerary."',
    closingQuote: '"The damage of being lost in a city cannot compare to the damage of losing yourself."',
    closingTag: "✨ STAY TRUE TO YOUR ROOTS ✨",
    mapTitle: "Where I've Been",
    mapSub: "countries · click to explore",
    mapHome: "Home", mapVisited: "Visited",
    mapPrompt: "Click a highlighted country to read George's take",
    essayEn: "English", essayFil: "Filipino",
    essayTitle: "The Full Journey",
    schoolLabel: "School", repeatLabel: "Currently On Repeat", intoLabel: "What I'm Into",
    musicTitle: "Currently On Repeat",
    bioTitle: "Bionote",
    bioByline: "by George Ethan Go Sarmago · Grade 11, SHS-HJ",
    websitesTitle: "Websites I've Built",
    websiteVisit: "↗ Visit site",
    connectTitle: "HMU! 🤝",
    emailBtn: "✉ Email Me",
    galleryTitle: "Gallery",
    galleryCount: "photos",
    galleryEmpty: "photos coming soon",
    galleryPlaceholder: "Assets loading in soon. Check back later!",
    gallerySubtitle: "9 countries · memories from every trip",
    notes: {
      PH:"Cebu lechon, brotherhood & where the heart is.",
      AE:"Taught me humility. Not everywhere feels like home.",
      TR:"Architecture, purple fingers & the closest I've been to Europe.",
      HK:"Close second to Dubai's glamour.",
      TH:"Food was good, not Cebu good but good.",
      JP:"Always go Disney Sea and Tower Records Shibuya.",
      SG:"Eras Tour was the best thing to happen there.",
      MY:"Georgetown on top.", AU:"Kangaroo tasted amazing.",
    },
    bionote: [
      `George Ethan Go Sarmago is a Grade 11 ABM student at Sacred Heart School Hijas de Jesus (SHS-HDJ) under SPJP in Cebu. He is passionate about coding, graphic design, travel, and music that makes you feel like you are living in a movie. He has built real, live websites including landing pages for The Rise at Monterrazas and Mantawi Residences, with more on the way. He has visited nine countries, and every uncomfortable moment abroad has pushed him to understand himself better and come home more grounded. Wherever he goes, Cebu is the standard, and his heart is always there.`,
    ],
    websiteDescs: [
      "Real estate landing page for a Cebu residential development.",
      "Property website for a modern Cebu coastal community.",
      "The bionote you're reading right now. Designed and built by George.",
    ],
  },
  fil: {
    badge: "Kamusta ka na",
    headline1: "Sino ka", headline2: "ba?",
    subheadline: "o sino talaga ako?",
    tabStory: "📖 Kwento", tabEssay: "📝 Buong Sanaysay", tabAbout: "👤 Tungkol sa Akin", tabGallery: "📸 Galería",
    switchLang: "🇺🇸 English",
    quoteHero: "Ang paglalakbay ay ang tanging bagay na mabibili mo na nagpapayaman sa iyo.",
    introBody: "Ang pangalan ko ay George Ethan Go Sarmago, at naniniwala akong ako ay kahanga-hanga. Naniniwala akong lahat tayo ay gayon. Ang nagtutulak sa isang tao ay ang kanilang hilig.",
    card1Title: "Ang Nakikitang Hangganan",
    card1Body: "Ang Dubai ang pinaka-magarbong bansang nabisita ko. Ngunit lumabas ka lang nang kaunti at mayroon nang ibang mundo. Itinuro nito sa akin ang kababaang-loob. Hindi lahat ng lugar ay pakiramdam na Cebu.",
    card2Title: "Ang Natatanging Lamig",
    card2Body: "Natatangi ang Türkiye. Ang arkitektura, ang pagkain, ang klima na nagpakulay-ube sa aking mga daliri. Ngunit ang kanilang mga tao ay hindi pakiramdam na tahanan.",
    homeTitle: "Pag-uwi",
    homeLeft: "Pinalaki ako ng Pilipinas nang tama. Sa tuwing bumabalik ako sa Cebu, pinahahalagahan ko ang pagkakapatiran namin bilang mga Cebuano.",
    homeRight: '"Palagi kaming kumakain ng Lechon pagkatapos umalis sa Cebu. Ganoon kalakas ang aking paniniwala na isa sa pinakamainam na pagkain sa mundo ang nasa Cebu."',
    nextTitle: "Susunod na Kabanata",
    nextLeft: "Malapit na ang kolehiyo, at malapit na akong harapin ang nakakatakot na paglipat.",
    nextRight: '"Ginamit ko ang pag-iisip na ginagamit ko sa paglalakbay sa bagong lugar. Gumawa ng pananaliksik. Ginagawa kong itineraryo ang isang banyagang lupain."',
    closingQuote: '"Hindi maihahalintulad ang pinsala ng mawala sa isang lungsod sa pinsala ng mawala ang sarili mo."',
    closingTag: "✨ MANATILING TAPAT SA IYONG UGAT ✨",
    mapTitle: "Kung Saan Na Ako Nakapunta",
    mapSub: "bansa · pindutin upang tuklasin",
    mapHome: "Tahanan", mapVisited: "Nabisita",
    mapPrompt: "Pindutin ang isang bansang naka-highlight upang basahin ang opinyon ni George",
    essayEn: "Ingles", essayFil: "Filipino",
    essayTitle: "Ang Buong Paglalakbay",
    schoolLabel: "Paaralan", repeatLabel: "Paulit-ulit na Naririnig", intoLabel: "Mga Hilig Ko",
    musicTitle: "Paulit-ulit na Naririnig",
    bioTitle: "Bionote",
    bioByline: "ni George Ethan Go Sarmago · Baitang 11, SHS-HJ",
    websitesTitle: "Mga Website na Ginawa Ko",
    websiteVisit: "↗ Bisitahin",
    connectTitle: "HMU! 🤝",
    emailBtn: "✉ Mag-email",
    galleryTitle: "Galería",
    galleryCount: "mga larawan",
    galleryEmpty: "mga larawang paparating",
    galleryPlaceholder: "Paparating na ang mga larawan. Bumalik ka mamaya!",
    gallerySubtitle: "9 bansa · mga alaala mula sa bawat biyahe",
    notes: {
      PH:"Lechon sa Cebu, pagkakapatiran, at kung nasaan ang puso.",
      AE:"Itinuro nito sa akin ang kababaang-loob. Hindi lahat ng lugar ay pakiramdam na tahanan.",
      TR:"Arkitektura, purple na mga daliri, at pinaka-malapit ako sa Europe.",
      HK:"Pangalawa sa ganda ng Dubai.",
      TH:"Masarap ang pagkain, ngunit hindi kasing-galing ng Cebu.",
      JP:"Palagi na lang Disney Sea at Tower Records Shibuya.",
      SG:"Ang Eras Tour ang pinakamahusay na nangyari roon.",
      MY:"Georgetown ang nanalo.", AU:"Masarap pala ang kangaroo.",
    },
    bionote: [
      `Si George Ethan Go Sarmago ay isang Grade 11 ABM na mag-aaral sa Sacred Heart School Hijas de Jesus (SHS-HDJ) sa ilalim ng SPJP sa Cebu. Mahilig siya sa coding, graphic design, paglalakbay, at musika na nagpaparamdam sa iyo na parang nasa pelikula ka. Nagawa na niyang mga tunay na live na website kabilang ang mga landing page para sa The Rise at Monterrazas at Mantawi Residences, at marami pa ang darating. Nakapunta na siya sa siyam na bansa, at bawat di-komportableng sandali sa ibang bansa ay nagturo sa kanya na mas mapag-aralan ang kanyang sarili at makauwi nang mas matatag. Saan man siya pumunta, ang Cebu ang palaging pamantayan.`,
    ],
    websiteDescs: [
      "Landing page para sa isang residential development sa Cebu.",
      "Website ng ari-arian para sa isang modernong coastal community sa Cebu.",
      "Ang bionote na binabasa mo ngayon. Dinisenyo at ginawa ni George.",
    ],
  },
};

// ── Scatter photos ────────────────────────────────────────────────────────────
const TAB_PHOTOS = {
  story: [
    {src:p1,top:"2%",left:"-2%",rotate:-8,w:200},{src:p7,top:"2%",right:"-1%",rotate:6,w:180},
    {src:p3,top:"22%",left:"-3%",rotate:12,w:170},{src:p10,top:"22%",right:"-2%",rotate:-10,w:190},
    {src:p5,top:"44%",left:"-1%",rotate:-5,w:160},{src:p12,top:"44%",right:"-3%",rotate:9,w:175},
    {src:p2,top:"64%",left:"-2%",rotate:7,w:185},{src:p15,top:"64%",right:"-1%",rotate:-6,w:165},
    {src:p17,top:"82%",left:"-1%",rotate:-11,w:170},{src:p9,top:"82%",right:"-2%",rotate:8,w:180},
  ],
  essay: [
    {src:p4,top:"3%",left:"-2%",rotate:9,w:185},{src:p6,top:"3%",right:"-1%",rotate:-7,w:175},
    {src:p11,top:"25%",left:"-3%",rotate:-12,w:165},{src:p8,top:"25%",right:"-2%",rotate:5,w:190},
    {src:p13,top:"50%",left:"-1%",rotate:8,w:170},{src:p16,top:"50%",right:"-3%",rotate:-9,w:180},
    {src:p18,top:"72%",left:"-2%",rotate:-6,w:160},{src:p20,top:"72%",right:"-1%",rotate:11,w:175},
  ],
  about: [
    {src:p14,top:"2%",left:"-2%",rotate:-7,w:180},{src:p19,top:"2%",right:"-1%",rotate:10,w:170},
    {src:p2,top:"20%",left:"-3%",rotate:5,w:190},{src:p5,top:"20%",right:"-2%",rotate:-8,w:165},
    {src:p7,top:"40%",left:"-1%",rotate:11,w:175},{src:p1,top:"40%",right:"-3%",rotate:-5,w:185},
    {src:p10,top:"60%",left:"-2%",rotate:-10,w:170},{src:p3,top:"60%",right:"-1%",rotate:7,w:180},
    {src:p12,top:"78%",left:"-1%",rotate:6,w:160},{src:p17,top:"78%",right:"-2%",rotate:-9,w:175},
    {src:p6,top:"92%",left:"-2%",rotate:-4,w:165},{src:p9,top:"92%",right:"-1%",rotate:8,w:185},
  ],
};

// ── topojson loader ───────────────────────────────────────────────────────────
function loadTopo() {
  return new Promise((res,rej)=>{
    if(window.topojson){res(window.topojson);return;}
    const s=document.createElement("script");
    s.src="https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js";
    s.onload=()=>res(window.topojson); s.onerror=rej;
    document.head.appendChild(s);
  });
}

// ── Map base data ─────────────────────────────────────────────────────────────
const VISITED_BASE = {
  PH:{name:"Philippines",flag:"🇵🇭",isHome:true,numericId:608,c:[122.5,12.8]},
  AE:{name:"UAE (Dubai)",flag:"🇦🇪",numericId:784,c:[54.5,24.0]},
  TR:{name:"Türkiye",    flag:"🇹🇷",numericId:792,c:[35.0,39.0]},
  HK:{name:"Hong Kong",  flag:"🇭🇰",numericId:344,c:[114.2,22.3]},
  TH:{name:"Thailand",   flag:"🇹🇭",numericId:764,c:[100.5,15.0]},
  JP:{name:"Japan",      flag:"🇯🇵",numericId:392,c:[138.0,37.0]},
  SG:{name:"Singapore",  flag:"🇸🇬",numericId:702,c:[103.8,1.4]},
  MY:{name:"Malaysia",   flag:"🇲🇾",numericId:458,c:[109.5,2.5]},
  AU:{name:"Australia",  flag:"🇦🇺",numericId:36, c:[134.0,-25.0]},
};
const ID2ISO=Object.fromEntries(Object.entries(VISITED_BASE).map(([k,v])=>[v.numericId,k]));
const W=960,H=500,VB="0 55 960 390";
const proj=(lon,lat)=>[(lon+180)/360*W,(90-lat)/180*H];
const geomPath=g=>{
  if(!g)return"";
  const rings=g.type==="Polygon"?g.coordinates:g.type==="MultiPolygon"?g.coordinates.flat(1):[];
  return rings.map(r=>`M${r.map(([lo,la])=>proj(lo,la).map(v=>v.toFixed(1)).join(",")).join("L")}Z`).join("");
};
const arc=(a,b)=>{
  const[x1,y1]=proj(...VISITED_BASE[a].c),[x2,y2]=proj(...VISITED_BASE[b].c);
  return`M${x1},${y1} Q${(x1+x2)/2},${(y1+y2)/2-Math.hypot(x2-x1,y2-y1)*.18} ${x2},${y2}`;
};
const FLIGHTS=[["PH","AE"],["PH","HK"],["PH","TH"],["PH","JP"],["PH","SG"],["PH","MY"],["PH","AU"],["AE","TR"]];

// ── Scroll reveal ─────────────────────────────────────────────────────────────
function useVis(){
  const r=useRef(null),[v,sv]=useState(false);
  useEffect(()=>{
    const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)sv(true);},{threshold:.08});
    if(r.current)o.observe(r.current);
    return()=>o.disconnect();
  },[]);
  return[r,v];
}
function Rev({children,dir="up",delay=0}){
  const[r,v]=useVis();
  const Tr={up:"translateY(44px)",left:"translateX(-50px)",right:"translateX(50px)",scale:"scale(.9)"};
  return<div ref={r} style={{transition:`opacity .65s ${delay}s cubic-bezier(.22,1,.36,1),transform .65s ${delay}s cubic-bezier(.22,1,.36,1)`,opacity:v?1:0,transform:v?"none":Tr[dir]}}>{children}</div>;
}

// ── Language Splash Screen ────────────────────────────────────────────────────
function LangSplash({onSelect}){
  const[hov,setHov]=useState(null);
  return(
    <div style={{minHeight:"100vh",background:LIGHT.grad,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Bricolage Grotesque',sans-serif",color:LIGHT.fg,padding:24}}>
      <style>{`
        @keyframes fadeDown{from{opacity:0;transform:translateY(-24px)}to{opacity:1;transform:none}}
        @keyframes popIn{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
        *{box-sizing:border-box} button{cursor:pointer;font-family:inherit;border:none}
      `}</style>
      <div style={{position:"fixed",inset:0,pointerEvents:"none",opacity:.1,backgroundImage:"radial-gradient(circle,rgba(10,10,25,.55) 1px,transparent 1px)",backgroundSize:"28px 28px"}}/>
      <div style={{background:LIGHT.white,border:`4px solid ${LIGHT.fg}`,borderRadius:48,boxShadow:`14px 14px 0 ${LIGHT.fg}`,padding:"clamp(48px,6vw,80px) clamp(32px,6vw,80px)",display:"flex",flexDirection:"column",alignItems:"center",gap:40,textAlign:"center",maxWidth:760,width:"100%",animation:"popIn .6s cubic-bezier(.22,1,.36,1) both",position:"relative",zIndex:1}}>
        <div style={{background:LIGHT.accent,border:`2px solid ${LIGHT.fg}`,borderRadius:999,padding:"6px 20px",fontWeight:900,fontSize:13,boxShadow:`3px 3px 0 ${LIGHT.fg}`,transform:"rotate(-2deg)",animation:"fadeDown .5s .1s both"}}>Hi There!</div>
        <div style={{animation:"fadeDown .6s .2s both"}}>
          <div style={{fontFamily:"Shrikhand",fontSize:"clamp(40px,9vw,80px)",color:LIGHT.primary,lineHeight:.95,textShadow:`3px 3px 0 ${LIGHT.fg}`}}>Kumusta / Hello!</div>
          <div style={{fontWeight:700,fontSize:"clamp(14px,2vw,18px)",color:"rgba(10,10,25,.55)",marginTop:16,lineHeight:1.7}}>
            Choose your language<br/>
            <span style={{fontSize:"clamp(12px,1.6vw,15px)",opacity:.75}}>Piliin ang iyong wika</span>
          </div>
        </div>
        <div style={{display:"flex",gap:20,flexWrap:"wrap",justifyContent:"center",animation:"fadeDown .5s .35s both"}}>
          {[
            {code:"en",label:"English",  sublabel:"Ingles",  flagUrl:"https://flagcdn.com/w80/us.png",bg:LIGHT.secondary},
            {code:"fil",label:"Filipino",sublabel:"Filipino",flagUrl:"https://flagcdn.com/w80/ph.png",bg:LIGHT.primary},
          ].map(({code,label,sublabel,flagUrl,bg})=>(
            <button key={code} onClick={()=>onSelect(code)}
              onMouseEnter={()=>setHov(code)} onMouseLeave={()=>setHov(null)}
              style={{display:"flex",flexDirection:"column",alignItems:"center",gap:12,padding:"32px 40px",background:hov===code?bg:LIGHT.white,color:hov===code?LIGHT.white:LIGHT.fg,border:`3px solid ${LIGHT.fg}`,borderRadius:28,boxShadow:hov===code?`8px 8px 0 ${LIGHT.fg}`:`4px 4px 0 ${LIGHT.fg}`,cursor:"pointer",transition:"all .18s",transform:hov===code?"translateY(-4px)":"none",minWidth:150}}>
              <img src={flagUrl} alt={label} style={{width:64,height:"auto",borderRadius:6,border:`2px solid rgba(0,0,0,.12)`}}/>
              <span style={{fontFamily:"Shrikhand",fontSize:26}}>{label}</span>
              <span style={{fontWeight:700,fontSize:12,opacity:.6}}>{sublabel}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── TravelMap ─────────────────────────────────────────────────────────────────
function TravelMap({t, C}){
  const[cs,setCs]=useState([]);
  const[load,setLoad]=useState(true);
  const[sel,setSel]=useState(null);
  const[hov,setHov]=useState(null);
  useEffect(()=>{
    Promise.all([loadTopo(),fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then(r=>r.json())])
    .then(([tj,topo])=>{
      const shapes=tj.feature(topo,topo.objects.countries).features
        .map(f=>({id:+f.id,iso:ID2ISO[+f.id]??null,d:geomPath(f.geometry)})).filter(c=>c.d);
      setCs(shapes);setLoad(false);
    }).catch(()=>setLoad(false));
  },[]);
  const act=sel??hov,ad=act?{...VISITED_BASE[act],note:t.notes[act]}:null;
  return(
    <div style={{background:C.cardBg,borderRadius:48,border:`4px solid ${C.border}`,boxShadow:`12px 12px 0 ${C.border}`,overflow:"hidden",transition:"background .4s,border-color .4s,box-shadow .4s"}}>
      <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:16,padding:"28px 28px 12px"}}>
        <div>
          <div style={{fontFamily:"Shrikhand",fontSize:28,color:C.fg}}>{t.mapTitle}</div>
          <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:12,color:C.subText,marginTop:3}}>{Object.keys(VISITED_BASE).length} {t.mapSub}</div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {[[t.mapHome,C.primary],[t.mapVisited,C.secondary]].map(([l,dot])=>(
            <div key={l} style={{display:"flex",alignItems:"center",gap:7,background:C.muted,border:`2px solid ${C.border}`,borderRadius:999,padding:"4px 14px"}}>
              <div style={{width:9,height:9,borderRadius:"50%",background:dot,border:`1px solid ${C.border}`}}/><span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:11,color:C.fg}}>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{margin:"0 20px 14px",borderRadius:28,overflow:"hidden",border:`4px solid ${C.border}`,background:C.mapSea,position:"relative",minHeight:160}}>
        {load&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",zIndex:10}}><div style={{width:36,height:36,border:`4px solid ${C.border}`,borderTopColor:C.primary,borderRadius:"50%",animation:"spin 1s linear infinite"}}/></div>}
        <svg viewBox={VB} style={{width:"100%",display:"block"}}>
          <defs>
            <pattern id="od" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1.1" fill={C.mapDot}/></pattern>
            <filter id="cg" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <rect x="0" y="0" width={W} height={H} fill="url(#od)"/>
          {cs.filter(c=>!c.iso).map(c=><path key={c.id} d={c.d} fill={C.mapLand} stroke={C.mapStroke} strokeWidth=".4" strokeLinejoin="round"/>)}
          {FLIGHTS.map(([a,b],i)=>{const lit=act===a||act===b;return<path key={i} d={arc(a,b)} fill="none" stroke={lit?"hsl(330,81%,65%)":"hsl(330,60%,74%)"} strokeWidth={lit?2:1} strokeDasharray="5 4" opacity={lit?1:.4} style={{transition:"all .3s"}}/>;})}
          {cs.filter(c=>c.iso).map(c=>{const d=VISITED_BASE[c.iso],ia=act===c.iso;return(
            <g key={c.iso} onMouseEnter={()=>setHov(c.iso)} onMouseLeave={()=>setHov(null)} onClick={()=>setSel(sel===c.iso?null:c.iso)} style={{cursor:"pointer"}} filter={ia?"url(#cg)":undefined}>
              <path d={c.d} fill={ia?(d.isHome?"hsl(330,81%,50%)":"hsl(190,90%,34%)"):(d.isHome?"hsl(330,81%,68%)":"hsl(190,90%,55%)")} stroke={C.border} strokeWidth={ia?2:1.2} strokeLinejoin="round" style={{transition:"fill .2s"}}/>
            </g>
          );})}
          {Object.entries(VISITED_BASE).map(([iso,d])=>{const[px,py]=proj(...d.c),ia=act===iso;return(
            <g key={`p${iso}`} style={{pointerEvents:"none"}}>
              <circle cx={px+1.5} cy={py+1.5} r={ia?8:5.5} fill="rgba(0,0,0,.2)"/>
              <circle cx={px} cy={py} r={ia?8:5.5} fill={d.isHome?"hsl(330,81%,55%)":"hsl(190,90%,36%)"} stroke="white" strokeWidth="2"/>
              <text x={px} y={py+4} textAnchor="middle" fontSize={ia?9:7} fill="white" fontWeight="bold">{d.isHome?"★":"✦"}</text>
              {ia&&<><rect x={px-15} y={py-34} width={30} height={18} rx={4} fill="white" stroke={C.border} strokeWidth="1.8"/><text x={px} y={py-20} textAnchor="middle" fontSize="12">{d.flag}</text></>}
            </g>
          );})}
        </svg>
      </div>
      <div style={{padding:"0 28px 28px"}}>
        <div style={{minHeight:80,marginBottom:24}}>
          {ad?(
            <div style={{borderRadius:16,padding:18,display:"flex",alignItems:"flex-start",gap:16,background:ad.isHome?C.muted:"hsl(190,60%,15%)",border:`3px solid ${C.border}`,boxShadow:`5px 5px 0 ${C.border}`}}>
              <span style={{fontSize:36,lineHeight:1,flexShrink:0}}>{ad.flag}</span>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3,flexWrap:"wrap"}}>
                  <span style={{fontFamily:"Shrikhand",fontSize:20,color:C.fg}}>{ad.name}</span>
                  {ad.isHome&&<span style={{background:C.primary,color:"white",fontSize:9,fontFamily:"'Bricolage Grotesque'",fontWeight:900,padding:"2px 7px",borderRadius:999,border:`1px solid ${C.border}`}}>{t.mapHome.toUpperCase()}</span>}
                </div>
                <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:14,color:C.bodyText,lineHeight:1.6}}>{ad.note}</div>
              </div>
            </div>
          ):(
            <div style={{borderRadius:14,border:`2px dashed ${C.dashed}`,padding:14,display:"flex",alignItems:"center",gap:10,color:C.dimText}}>
              <span>📍</span><span style={{fontFamily:"'Bricolage Grotesque'",fontSize:13}}>{t.mapPrompt}</span>
            </div>
          )}
        </div>
        <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
          {Object.entries(VISITED_BASE).map(([code,d])=>{const s=sel===code;return(
            <button key={code} onClick={()=>setSel(s?null:code)} style={{display:"flex",alignItems:"center",gap:5,padding:"5px 12px",borderRadius:999,border:`2px solid ${C.border}`,fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:12,background:s?"hsl(240,10%,28%)":C.cardBg,color:s?"#fff":C.fg,boxShadow:s?"2px 2px 0 rgba(0,0,0,.3)":"none",cursor:"pointer",transition:"all .15s"}}>
              {d.flag} {d.name}
            </button>
          );})}
        </div>
      </div>
    </div>
  );
}

// ── Essay strings ─────────────────────────────────────────────────────────────
const EN=`My name is George Ethan Go Sarmago, and I believe I am amazing. I believe we all are, and to me, what drives a person is their passion. Passions are a subjective thing, and one of my many passions is travelling. I haven't been to the most countries, I barely entered Europe and never touched the Americas, but I like to think I have a very diverse travel history. I heard that "Travel is the only thing you can buy that makes you richer" and I always stand by that. Experiences are a subjective thing, but travel is something I will never forget.

Two countries that stand out to me in what they have taught me is the UAE (Dubai specifically) and Turkiye. Dubai no doubt was the flashiest country I've visited, Hongkong being a close second, and I call Dubai out because there is a border. A border between the rich and the poor. In the city proper, you see where all the Instagram posts really are. But step outside and there's a whole other world.

What really struck me in Dubai though was the very strong Filipino community in the area, at the outer regions of Dubai. Dubai did not have that brotherhood we Filipinos have with our tourists. I was yelled at in a language I did not understand for going the wrong way. It shocked me so much.

The Philippines raised me right. We were raised to be friendly, hospitable, respectful. Not every other country has that privilege.

Turkey was unique, I loved Turkey. The architecture, the food, the climate which turned my fingers purple. But their people are no Filipino. They didn't feel like home.

Whenever I return to Cebu after my travels, it helps me appreciate our culture a lot. Me and my parents always go get Lechon after we leave Cebu. That is how much I truly believe Cebu has one of the best foods on this planet.

If I am being honest, travel has always carried a quiet fear in it. Every new country is unfamiliar ground, and there were moments where I felt small and out of place, especially in Dubai when a stranger yelled at me and I did not understand a word. That moment scared me more than I admitted. But I think that is exactly where the growth happened. Every uncomfortable moment abroad pushed me to understand myself better, to hold my values tighter, and to come home more grateful than I left.

There is no place like home. I stick to my roots, my faith, my values, because the damage of being lost cannot compare to the damage of losing yourself. Home is where the heart is.`;

const FIL=`Ang pangalan ko ay George Ethan Go Sarmago, at naniniwala akong ako ay kahanga-hanga. Naniniwala akong lahat tayo ay gayon, at para sa akin, ang nagtutulak sa isang tao ay ang kanilang hilig. Isa sa aking maraming hilig ay ang paglalakbay. Narinig ko na "Ang paglalakbay ay ang tanging bagay na mabibili mo na nagpapayaman sa iyo" at palagi ko itong pinaninindigan.

Dalawang bansa ang namumukod-tangi. Ang UAE at Turkiye. Ang Dubai ang pinaka-magarbong bansang nabisita ko. Sa sentro mismo, makikita mo kung nasaan ang lahat ng mga post sa Instagram. Ngunit lumabas ka lang nang kaunti at mayroon nang ibang mundo.

Ang talagang tumatak sa akin sa Dubai ay ang napakalakas na komunidad ng mga Pilipino. Walang ganoong pagkakapatiran ang Dubai. Sinigawan ako sa isang wikang hindi ko naiintindihan. Iyon ang unang pagkakataon na may nangyaring ganoon sa akin.

Pinalaki ako ng Pilipinas nang tama. Tinuruan kaming maging palakaibigan, magalang sa bisita, at may respeto.

Ang Turkey ay kakaiba at minahal ko ito. Ang arkitektura, ang pagkain, ang klima na nagpakulay-ube sa aking mga daliri. Ngunit ang kanilang mga tao ay hindi gaya ng mga Pilipino.

Sa tuwing bumabalik ako sa Cebu, tinutulungan ako nitong mas mapahalagahan ang aming kultura. Palagi kaming kumakain ng Lechon pagkaalis namin ng Cebu.

Kung tutuusin, laging may kasamang tahimik na takot ang paglalakbay. Bawat bagong bansa ay hindi pamilyar, at may mga sandali kung saan naramdaman kong maliit at hindi sa lugar, lalo na sa Dubai nang may sumigaw sa akin sa wikang hindi ko naiintindihan. Natakot ako nang higit pa sa inaamin ko. Ngunit sa tingin ko, doon mismo nangyari ang paglago. Bawat sandali ng kakulangan sa ginhawa sa ibang bansa ay nagtulak sa akin na mas mapag-aralan ang aking sarili, mas mahigpit na yakapin ang aking mga halaga, at makauwi nang mas nagpapasalamat kaysa noong umalis ako.

Walang katulad ang tahanan. Naninindigan ako sa aking pinagmulan, sa aking pananampalataya, sa aking mga halaga. Ang tahanan ay kung nasaan ang puso.`;

// ── Bionote section ───────────────────────────────────────────────────────────
const websites=[
  {name:"The Rise at Monterrazas",url:"https://theriseatmonterrazas.com/",emoji:"🏙️"},
  {name:"Mantawi Residences",url:"https://mantawiresidences.net/",emoji:"🌊"},
  {name:"This Very Site",url:null,emoji:"🌏"},
];

function Bionote({t, C}){
  return(
    <div style={{display:"flex",flexDirection:"column",gap:32}}>
      <Rev dir="scale">
        <div style={{background:C.cardBg,borderRadius:48,border:`4px solid ${C.border}`,boxShadow:`12px 12px 0 ${C.border}`,overflow:"hidden",transition:"background .4s,border-color .4s"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))"}}>
            <div style={{background:`linear-gradient(160deg,hsl(330,40%,${C===DARK?"14%":"94%"}) 0%,hsl(190,40%,${C===DARK?"14%":"92%"}) 100%)`,borderRight:`4px solid ${C.border}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"48px 32px",gap:20,position:"relative"}}>
              <div style={{width:160,height:160,borderRadius:32,border:`4px solid ${C.border}`,boxShadow:`8px 8px 0 ${C.border}`,overflow:"hidden",flexShrink:0}}>
                <img src={georgePhoto} alt="George Ethan Go Sarmago" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center top"}}/>
              </div>
              <div style={{textAlign:"center"}}>
                <div style={{fontFamily:"Shrikhand",fontSize:22,lineHeight:1.15,color:C.fg}}>George Ethan</div>
                <div style={{fontFamily:"Shrikhand",fontSize:22,lineHeight:1.15,color:C.primary}}>Go Sarmago</div>
                <div style={{fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:11,color:C.subText,textTransform:"uppercase",letterSpacing:"0.12em",marginTop:8}}>Grade 11 · SHS-HJ</div>
              </div>
              <div style={{position:"absolute",top:16,right:16,background:C.accent,border:`2px solid ${C.border}`,borderRadius:999,padding:"4px 12px",fontFamily:"'Bricolage Grotesque'",fontWeight:900,fontSize:11,transform:"rotate(3deg)",boxShadow:`2px 2px 0 ${C.border}`,color:LIGHT.fg}}>he/him ✦</div>
            </div>
            <div style={{padding:"44px 40px",display:"flex",flexDirection:"column",gap:28,background:C.cardBg}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><div style={{width:3,height:20,background:C.primary,borderRadius:4}}/><span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:10,textTransform:"uppercase",letterSpacing:"0.12em",color:C.subText}}>{t.schoolLabel}</span></div>
                <div style={{fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:18,lineHeight:1.3,color:C.fg}}>Sacred Heart School</div>
                <div style={{fontFamily:"'Bricolage Grotesque'",fontWeight:600,fontSize:15,color:C.subText}}>Hijas de Jesus</div>
              </div>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}><div style={{width:3,height:20,background:C.secondary,borderRadius:4}}/><span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:10,textTransform:"uppercase",letterSpacing:"0.12em",color:C.subText}}>{t.repeatLabel}</span></div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {[["🎀","Sabrina Carpenter"],["✨","Taylor Swift"]].map(([em,name])=>(
                    <span key={name} style={{display:"flex",alignItems:"center",gap:6,background:C.muted,border:`2px solid ${C.border}`,borderRadius:999,padding:"6px 14px",fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:13,boxShadow:`2px 2px 0 ${C.border}`,color:C.fg}}><span style={{fontSize:16}}>{em}</span>{name}</span>
                  ))}
                </div>
              </div>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}><div style={{width:3,height:20,background:C.accent,border:`1px solid ${C.border}`,borderRadius:4}}/><span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:10,textTransform:"uppercase",letterSpacing:"0.12em",color:C.subText}}>{t.intoLabel}</span></div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {[["💻","Coding"],["🎨","Graphic Design"],["📐","Layout Design"],["✈️","Travel"],["🎵","Music"]].map(([em,label])=>(
                    <span key={label} style={{display:"flex",alignItems:"center",gap:5,background:C.white,border:`2px solid ${C.border}`,borderRadius:999,padding:"5px 12px",fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:12,color:C.fg}}>{em} {label}</span>
                  ))}
                </div>
              </div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap",paddingTop:4}}>
                <a href="mailto:gworgiegreat@gmail.com" style={{display:"flex",alignItems:"center",gap:7,background:C.primary,color:"white",border:`2px solid ${C.border}`,borderRadius:999,padding:"8px 18px",fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:13,boxShadow:`3px 3px 0 ${C.border}`,textDecoration:"none"}}>✉ gworgiegreat@gmail.com</a>
                <a href="https://instagram.com/gwor.gie" target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",gap:7,background:C.cardBg,color:C.fg,border:`2px solid ${C.border}`,borderRadius:999,padding:"8px 18px",fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:13,boxShadow:`3px 3px 0 ${C.border}`,textDecoration:"none"}}>📸 @gwor.gie</a>
              </div>
            </div>
          </div>
        </div>
      </Rev>

      <Rev dir="up" delay={0.05}>
        <div style={{background:C.cardBg,borderRadius:48,border:`4px solid ${C.border}`,boxShadow:`10px 10px 0 ${C.border}`,padding:"44px 44px",transition:"background .4s,border-color .4s"}}>
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:28}}><span style={{fontSize:32}}>🎵</span><span style={{fontFamily:"Shrikhand",fontSize:36,color:C.fg}}>{t.musicTitle}</span></div>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            {[
              {title:"Manchild",artist:"Sabrina Carpenter",cover:sabrinaCover,audio:manchildAudio},
              {title:"Guilty as Sin?",artist:"Taylor Swift",cover:ttpdCover,audio:guiltyAudio},
            ].map(({title,artist,cover,audio})=>(
              <div key={title} style={{display:"flex",alignItems:"center",gap:16,background:C.muted,border:`3px solid ${C.border}`,borderRadius:24,padding:"16px 20px",boxShadow:`4px 4px 0 ${C.border}`}}>
                <div style={{width:64,height:64,borderRadius:12,border:`2px solid ${C.border}`,background:C.muted,flexShrink:0,overflow:"hidden"}}>
                  <img src={cover} alt={title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontFamily:"Shrikhand",fontSize:18,lineHeight:1.2,color:C.fg}}>{title}</div>
                  <div style={{fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:12,color:C.subText,marginBottom:10}}>{artist}</div>
                  <audio controls src={audio} style={{width:"100%",height:32,accentColor:C.primary}}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Rev>

      <Rev dir="up" delay={0.05}>
        <div style={{background:C.cardBg,borderRadius:48,border:`4px solid ${C.border}`,boxShadow:`12px 12px 0 ${C.border}`,padding:"44px 44px",transition:"background .4s,border-color .4s"}}>
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:8}}><span style={{fontSize:32}}>📄</span><span style={{fontFamily:"Shrikhand",fontSize:36,color:C.fg}}>{t.bioTitle}</span></div>
          <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:12,color:C.subText,marginBottom:36,paddingLeft:2}}>{t.bioByline}</div>
          <div style={{display:"flex",flexDirection:"column",gap:24}}>
            {t.bionote.map((para,i)=>(
              <p key={i} style={{fontFamily:"'Bricolage Grotesque'",fontSize:"clamp(14px,1.6vw,16px)",lineHeight:1.85,color:C.bodyText,margin:0}}>{para}</p>
            ))}
          </div>
          <div style={{marginTop:44,paddingTop:24,borderTop:`3px dashed ${C.dashed}`,display:"flex",justifyContent:"flex-end"}}>
            <div style={{background:C.accent,padding:"11px 26px",borderRadius:999,border:`2px solid ${C.border}`,fontFamily:"Shrikhand",fontSize:19,transform:"rotate(2deg)",boxShadow:`3px 3px 0 ${C.border}`,color:LIGHT.fg}}> George Ethan Go Sarmago</div>
          </div>
        </div>
      </Rev>

      <Rev dir="up" delay={0.1}>
        <div style={{background:C.cardBg,borderRadius:48,border:`4px solid ${C.border}`,boxShadow:`10px 10px 0 ${C.border}`,padding:"44px 44px",transition:"background .4s,border-color .4s"}}>
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:28}}><span style={{fontSize:32}}>💻</span><span style={{fontFamily:"Shrikhand",fontSize:36,color:C.fg}}>{t.websitesTitle}</span></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
            {websites.map(({name,url,emoji},i)=>(
              <a key={name} href={url??undefined} target={url?"_blank":undefined} rel="noreferrer"
                style={{display:"flex",flexDirection:"column",gap:12,background:C.muted,borderRadius:24,border:`2px solid ${C.border}`,padding:24,boxShadow:`4px 4px 0 ${C.border}`,textDecoration:"none",color:C.fg,cursor:url?"pointer":"default"}}>
                <span style={{fontSize:36}}>{emoji}</span>
                <span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:900,fontSize:15,lineHeight:1.3}}>{name}</span>
                <span style={{fontFamily:"'Bricolage Grotesque'",fontSize:13,color:C.subText,lineHeight:1.65,flex:1}}>{t.websiteDescs[i]}</span>
                {url&&<span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:11,color:C.secondary,textTransform:"uppercase",letterSpacing:"0.08em"}}>{t.websiteVisit}</span>}
              </a>
            ))}
          </div>
        </div>
      </Rev>

      <Rev dir="up" delay={0.18}>
        <div style={{background:C.secondary,borderRadius:48,border:`4px solid ${C.border}`,boxShadow:`10px 10px 0 ${C.border}`,padding:"52px 44px",color:"white",textAlign:"center"}}>
          <div style={{fontFamily:"Shrikhand",fontSize:"clamp(36px,6vw,64px)",lineHeight:1.1,marginBottom:28}}>{t.connectTitle}</div>
          <div style={{display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap"}}>
            <a href="mailto:gworgiegreat@gmail.com" style={{display:"flex",alignItems:"center",gap:8,background:"white",color:LIGHT.fg,border:"2px solid white",borderRadius:999,padding:"12px 24px",fontFamily:"'Bricolage Grotesque'",fontWeight:900,fontSize:15,boxShadow:`4px 4px 0 rgba(0,0,0,.25)`,textDecoration:"none"}}>{t.emailBtn}</a>
            <a href="https://instagram.com/gwor.gie" target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",gap:7,background:"rgba(255,255,255,.12)",color:"white",border:"2px solid rgba(255,255,255,.4)",borderRadius:999,padding:"12px 24px",fontFamily:"'Bricolage Grotesque'",fontWeight:900,fontSize:15,textDecoration:"none"}}>📸 @gwor.gie</a>
          </div>
        </div>
      </Rev>
    </div>
  );
}

// ── Gallery helpers ───────────────────────────────────────────────────────────
function isNativeVideo(src) {
  return typeof src === "string" && /\.(mp4|webm|mov|ogg)$/i.test(src);
}
function isDriveLink(src) {
  return typeof src === "string" && /drive\.google\.com/.test(src);
}
function isVideo(src) {
  return isNativeVideo(src) || isDriveLink(src);
}
function driveEmbedUrl(src) {
  const match = src.match(/\/file\/d\/([^/?#]+)/);
  if (match) return `https://drive.google.com/file/d/${match[1]}/preview`;
  return src;
}

// ── FIX 1: toUrls handles both module objects AND plain string exports ─────────
// Vite eager glob returns { default: "/resolved/url" } for most asset types,
// but the exact shape can vary. We safely coerce to a string URL either way.
const toUrls = (mod) =>
  Object.values(mod)
    .map(m => {
      if (typeof m === "string") return m;           // plain string export
      if (m && typeof m.default === "string") return m.default; // {default: url}
      return null;
    })
    .filter(Boolean);

// ── Glob modules ──────────────────────────────────────────────────────────────
const globModules = {
  ph:  import.meta.glob("../assets/gallery/Philippines Album/*.{webp,png,jpg,JPG,jpeg}", {eager:true}),
  ae:  import.meta.glob("../assets/gallery/UAE Album/*.{webp,png,jpg,JPG,jpeg}",         {eager:true}),
  tr:  import.meta.glob("../assets/gallery/Turkiye Album/*.{webp,png,jpg,JPG,jpeg}",     {eager:true}),
  hk:  import.meta.glob("../assets/gallery/Hong Kong Album/*.{webp,png,jpg,JPG,jpeg}",   {eager:true}),
  th:  import.meta.glob("../assets/gallery/Thailand Album/*.{webp,png,jpg,JPG,jpeg}",    {eager:true}),
  jp:  import.meta.glob("../assets/gallery/Japan Album/*.{webp,png,jpg,JPG,jpeg}",       {eager:true}),
  sg:  import.meta.glob("../assets/gallery/Singapore Album/*.{webp,png,jpg,JPG,jpeg}",   {eager:true}),
  au:  import.meta.glob("../assets/gallery/Australia Album/*.{webp,png,jpg,JPG,jpeg}",   {eager:true}),
};

const GALLERY_SECTIONS = [
  { country:"Philippines", flag:"🇵🇭", imgs: [
    ...toUrls(globModules.ph),
    "https://drive.google.com/file/d/19gMxTkqejSb9YK0stg6Sk2dHD9gwTgRo/view?usp=sharing",
    "https://drive.google.com/file/d/1ZLrUBrjxzHRtiIBujey389YwdfgtPvwi/view?usp=drive_link",
    "https://drive.google.com/file/d/1YBsRydGXsVkw55hAuklJErWeYwnf5OtD/view?usp=sharing",
    "https://drive.google.com/file/d/1Ia2oHdWriZ9MZ19uprmdFvc7Tv2yY6XN/view?usp=sharing",
    "https://drive.google.com/file/d/19h3Nm9Pqt6e-vTTr2kF4DtdKhw38bp6F/view?usp=sharing",
    "https://drive.google.com/file/d/1A9jB_emdBbzP9ZHgOkb_O7EWV8Wk0AEQ/view?usp=sharing",
  ]},
  { country:"UAE (Dubai)", flag:"🇦🇪", imgs: toUrls(globModules.ae) },
  { country:"Türkiye",     flag:"🇹🇷", imgs: toUrls(globModules.tr), note:"I lost my digital copies, but I still have my polaroids." },
  { country:"Hong Kong",   flag:"🇭🇰", imgs: toUrls(globModules.hk) },
  { country:"Thailand",    flag:"🇹🇭", imgs: toUrls(globModules.th) },
  { country:"Japan",       flag:"🇯🇵", imgs: toUrls(globModules.jp) },
  { country:"Singapore",   flag:"🇸🇬", imgs: [
    ...toUrls(globModules.sg),
    "https://drive.google.com/file/d/1axzGiq6_GLaWVuTBoARnz2prkaGaWZxO/view?usp=sharing",
    "https://drive.google.com/file/d/1r97vyF3krvYFm1Feve9GcW6Iv984efSj/view?usp=sharing",
    "https://drive.google.com/file/d/1wIz9ocxztbnHfBLt5QUKUwJJWB1hZLcx/view?usp=sharing",
    "https://drive.google.com/file/d/1cl4OluAXDi985lY_0reK00hTw0g70oEn/view?usp=sharing",
  ]},
  { country:"Australia",   flag:"🇦🇺", imgs: toUrls(globModules.au) },
];

// ── FIX 2: Concert videos list — stable at module level, correct shape ─────────
// Each entry stores the src AND which section it belongs to.
// The lightbox imgs array for concerts is just the Drive srcs in order —
// we never mix it with per-section arrays so indices always match.
const ALL_CONCERT_VIDEOS = GALLERY_SECTIONS.flatMap(section =>
  section.imgs
    .filter(src => isDriveLink(src))
    .map(src => ({ src, country: section.country, flag: section.flag }))
);
const CONCERT_SRCS = ALL_CONCERT_VIDEOS.map(v => v.src); // stable reference

// ── MediaThumb ────────────────────────────────────────────────────────────────
function MediaThumb({ src, onClick, C }) {
  const drive = isDriveLink(src);
  const native = isNativeVideo(src);

  if (drive) {
    return (
      <div onClick={onClick} title="Click to play video"
        style={{borderRadius:12,border:`3px solid ${C.border}`,overflow:"hidden",aspectRatio:"1/1",cursor:"pointer",boxShadow:`3px 3px 0 ${C.border}`,background:"#000",position:"relative",transition:"transform .15s"}}
        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"}
        onMouseLeave={e=>e.currentTarget.style.transform="none"}>
        <div style={{position:"absolute",inset:0,overflow:"hidden"}}>
          <iframe src={driveEmbedUrl(src)}
            style={{width:"300%",height:"300%",transform:"scale(0.333)",transformOrigin:"top left",border:"none",pointerEvents:"none"}}
            allow="autoplay" tabIndex={-1}/>
        </div>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,.28)",gap:6}}>
          <div style={{width:44,height:44,borderRadius:"50%",background:"rgba(255,255,255,.92)",border:`2px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,paddingLeft:3,boxShadow:"0 2px 12px rgba(0,0,0,.4)"}}>▶</div>
        </div>
        <div style={{position:"absolute",top:6,left:6,background:"white",borderRadius:5,padding:"1px 6px",fontSize:8,fontWeight:900,color:"#1a73e8",fontFamily:"'Bricolage Grotesque',sans-serif",letterSpacing:"0.05em",boxShadow:"1px 1px 0 rgba(0,0,0,.25)"}}>DRIVE</div>
      </div>
    );
  }

  // FIX: native video AND plain image both handled in the same branch —
  // images now correctly render as <img> instead of falling into video logic
  return (
    <div onClick={onClick}
      style={{borderRadius:12,border:`3px solid ${C.border}`,overflow:"hidden",aspectRatio:"1/1",cursor:"pointer",boxShadow:`3px 3px 0 ${C.border}`,background:C.muted,transition:"transform .15s",position:"relative"}}
      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"}
      onMouseLeave={e=>e.currentTarget.style.transform="none"}>
      {native ? (
        <>
          <video src={src} muted playsInline preload="metadata"
            style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,.25)"}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,.9)",border:`2px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,paddingLeft:3}}>▶</div>
          </div>
        </>
      ) : (
        // Plain image — always renders correctly now
        <img loading="lazy" src={src} alt=""
          style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
      )}
    </div>
  );
}

// ── Lightbox media renderer ───────────────────────────────────────────────────
function LightboxMedia({ src, C }) {
  if (isDriveLink(src)) {
    return (
      <iframe src={driveEmbedUrl(src)} allow="autoplay; encrypted-media" allowFullScreen
        style={{width:"100%",height:"75vh",borderRadius:20,border:`4px solid ${C.border}`,display:"block",background:"#000"}}/>
    );
  }
  if (isNativeVideo(src)) {
    return (
      <video src={src} controls autoPlay
        style={{width:"100%",maxHeight:"85vh",borderRadius:20,border:`4px solid ${C.border}`,display:"block",background:"#000"}}/>
    );
  }
  return (
    <img src={src} alt=""
      style={{width:"100%",maxHeight:"85vh",objectFit:"contain",borderRadius:20,border:`4px solid ${C.border}`,display:"block"}}/>
  );
}

// ── GallerySection ────────────────────────────────────────────────────────────
function GallerySection({ section, onOpen, C }) {
  const items = section.imgs;
  const isEmpty = items.length === 0;
  const photoCount = items.filter(s => !isVideo(s)).length;
  const videoCount = items.filter(s => isVideo(s)).length;
  const countLabel = isEmpty
    ? "coming soon"
    : [photoCount && `${photoCount} photo${photoCount>1?"s":""}`, videoCount && `${videoCount} video${videoCount>1?"s":""}`]
        .filter(Boolean).join(" · ");

  return (
    <div style={{background:C.cardBg,borderRadius:36,border:`4px solid ${C.border}`,boxShadow:`8px 8px 0 ${C.border}`,overflow:"hidden",transition:"background .4s,border-color .4s"}}>
      <div style={{padding:"24px 28px 16px",display:"flex",alignItems:"center",gap:12,borderBottom:`3px solid ${C.muted}`}}>
        <span style={{fontSize:28}}>{section.flag}</span>
        <div>
          <div style={{fontFamily:"Shrikhand",fontSize:22,color:C.fg}}>{section.country}</div>
          {section.note && (
            <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:12,color:C.subText,marginTop:2,fontStyle:"italic"}}>📷 {section.note}</div>
          )}
          <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:12,color:C.subText,marginTop:2}}>{countLabel}</div>
        </div>
      </div>
      {isEmpty ? (
        <div style={{padding:"28px 24px",display:"flex",alignItems:"center",gap:12,color:C.dimText}}>
          <span style={{fontSize:32}}>🖼️</span>
          <span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:13}}>
            {section.note ? "Check back when I dig out the polaroids!" : "Assets coming soon"}
          </span>
        </div>
      ) : (
        <div style={{padding:"16px 24px 24px",display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:10}}>
          {items.map((src, i) => (
            <MediaThumb key={`${section.country}-${i}`} src={src} onClick={() => onOpen(items, i)} C={C} />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Gallery ───────────────────────────────────────────────────────────────────
function Gallery({ t, C }) {
  const [lightbox, setLightbox] = useState(null);
  const [subtab, setSubtab] = useState("countries");
  const openLightbox = (imgs, idx) => setLightbox({ imgs, idx });
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox(l => ({ ...l, idx: l.idx - 1 }));
  const next = () => setLightbox(l => ({ ...l, idx: l.idx + 1 }));

  const SUBTABS = [
    { id:"countries", label:"🌍 By Country" },
    { id:"concerts",  label:"🎤 Concerts" },
  ];

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      {/* Header card */}
      <div style={{background:C.cardBg,borderRadius:48,border:`4px solid ${C.border}`,boxShadow:`12px 12px 0 ${C.border}`,padding:"32px 36px",transition:"background .4s,border-color .4s"}}>
        <div style={{display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
          <span style={{fontSize:36}}>📸</span>
          <div style={{flex:1}}>
            <div style={{fontFamily:"Shrikhand",fontSize:32,color:C.fg}}>{t.galleryTitle}</div>
            <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:13,color:C.subText,marginTop:4}}>{t.gallerySubtitle}</div>
          </div>
          <div style={{background:C.primary,color:"white",border:`3px solid ${C.border}`,borderRadius:20,padding:"10px 18px",fontFamily:"'Bricolage Grotesque'",fontWeight:800,fontSize:13,lineHeight:1.4,boxShadow:`4px 4px 0 ${C.border}`,transform:"rotate(-1.5deg)",maxWidth:180,textAlign:"center"}}>
            🎤 you can tell i really like concerts
          </div>
        </div>
        {/* Subtabs */}
        <div style={{display:"flex",gap:8,marginTop:24,background:C.muted,borderRadius:999,padding:5,width:"fit-content",border:`2px solid ${C.border}`}}>
          {SUBTABS.map(({id,label}) => (
            <button key={id} onClick={() => setSubtab(id)}
              style={{padding:"9px 22px",borderRadius:999,fontFamily:"'Bricolage Grotesque'",fontWeight:900,fontSize:14,border:"none",cursor:"pointer",transition:"all .2s",background:subtab===id?C.cardBg:"transparent",color:subtab===id?C.fg:C.subText,boxShadow:subtab===id?`3px 3px 0 ${C.border}`:"none"}}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Concerts subtab — FIX: uses stable CONCERT_SRCS, no recomputation */}
      {subtab === "concerts" && (
        <Rev dir="up">
          <div style={{background:C.cardBg,borderRadius:36,border:`4px solid ${C.border}`,boxShadow:`8px 8px 0 ${C.border}`,padding:"28px",transition:"background .4s,border-color .4s"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
              <span style={{fontSize:28}}>🎤</span>
              <div>
                <div style={{fontFamily:"Shrikhand",fontSize:24,color:C.fg}}>Concert Videos</div>
                <div style={{fontFamily:"'Bricolage Grotesque'",fontSize:12,color:C.subText,marginTop:2}}>
                  {ALL_CONCERT_VIDEOS.length} video{ALL_CONCERT_VIDEOS.length!==1?"s":""} · across {[...new Set(ALL_CONCERT_VIDEOS.map(v=>v.country))].length} countries
                </div>
              </div>
            </div>
            {ALL_CONCERT_VIDEOS.length === 0 ? (
              <div style={{padding:"28px 0",display:"flex",alignItems:"center",gap:12,color:C.dimText}}>
                <span style={{fontSize:32}}>🎬</span>
                <span style={{fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:13}}>No concert videos yet. Add Drive links to GALLERY_SECTIONS above.</span>
              </div>
            ) : (
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14}}>
                {ALL_CONCERT_VIDEOS.map(({src, country, flag}, i) => (
                  <div key={i} style={{display:"flex",flexDirection:"column",gap:6}}>
                    {/* FIX: pass CONCERT_SRCS so lightbox navigates within concerts only */}
                    <MediaThumb src={src} onClick={() => openLightbox(CONCERT_SRCS, i)} C={C}/>
                    <div style={{fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:12,color:C.subText,display:"flex",alignItems:"center",gap:5,paddingLeft:2}}>
                      <span>{flag}</span><span>{country}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Rev>
      )}

      {/* Country sections */}
      {subtab === "countries" && GALLERY_SECTIONS.map(section => (
        <Rev key={section.country} dir="up">
          <GallerySection section={section} onOpen={openLightbox} C={C}/>
        </Rev>
      ))}

      {/* Lightbox */}
      {lightbox && (
        <div onClick={closeLightbox}
          style={{position:"fixed",inset:0,background:"rgba(0,0,0,.88)",zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",padding:24,cursor:"zoom-out"}}>
          <div style={{position:"relative",maxWidth:900,width:"100%"}} onClick={e=>e.stopPropagation()}>
            <LightboxMedia src={lightbox.imgs[lightbox.idx]} C={C}/>
            <div onClick={closeLightbox}
              style={{position:"absolute",top:-16,right:-16,background:C.accent,border:`3px solid ${C.border}`,borderRadius:999,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:18,cursor:"pointer",color:LIGHT.fg}}>×</div>
            {lightbox.idx > 0 && (
              <button onClick={prev}
                style={{position:"absolute",left:-20,top:"50%",transform:"translateY(-50%)",background:C.cardBg,color:C.fg,border:`3px solid ${C.border}`,borderRadius:999,width:44,height:44,fontWeight:900,fontSize:20,cursor:"pointer"}}>‹</button>
            )}
            {lightbox.idx < lightbox.imgs.length - 1 && (
              <button onClick={next}
                style={{position:"absolute",right:-20,top:"50%",transform:"translateY(-50%)",background:C.cardBg,color:C.fg,border:`3px solid ${C.border}`,borderRadius:999,width:44,height:44,fontWeight:900,fontSize:20,cursor:"pointer"}}>›</button>
            )}
            <div style={{textAlign:"center",marginTop:12,fontFamily:"'Bricolage Grotesque'",fontWeight:700,fontSize:13,color:"rgba(255,255,255,.6)"}}>
              {lightbox.idx + 1} / {lightbox.imgs.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState(null);
  const [tab, setTab] = useState("story");
  const [essayLang, setEssayLang] = useState("en");
  const [dark, setDark] = useState(false);

  const C = dark ? DARK : LIGHT;
  const handleLangSelect = (l) => { setLang(l); setEssayLang(l === "fil" ? "fil" : "en"); };

  if (!lang) return <LangSplash onSelect={handleLangSelect}/>;

  const t = T[lang];
  const TABS = [
    { id:"story",   label:t.tabStory,   bg:C.primary },
    { id:"essay",   label:t.tabEssay,   bg:C.secondary },
    { id:"about",   label:t.tabAbout,   bg:C.accent, fgOverride:LIGHT.fg },
    { id:"gallery", label:t.tabGallery, bg:"hsl(280,70%,60%)" },
  ];

  return (
    <div style={{minHeight:"100vh",background:C.grad,fontFamily:"'Bricolage Grotesque',sans-serif",color:C.fg,overflowX:"hidden",transition:"background .4s,color .4s"}}>
      <style>{`
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes rock{0%,100%{transform:rotate(0)}25%{transform:rotate(-1.5deg)}75%{transform:rotate(1.5deg)}}
        @keyframes fadeDown{from{opacity:0;transform:translateY(-22px)}to{opacity:1;transform:none}}
        *{box-sizing:border-box} button{cursor:pointer;font-family:inherit;border:none}
        a:hover{opacity:.88} .scatter-photo{transition:opacity .4s ease;}
      `}</style>

      <div style={{position:"fixed",inset:0,pointerEvents:"none",opacity:dark?.06:.13,backgroundImage:"radial-gradient(circle,rgba(128,128,200,.6) 1px,transparent 1px)",backgroundSize:"28px 28px",zIndex:0}}/>

      {/* Dark mode toggle */}
      <button onClick={() => setDark(d => !d)}
        style={{position:"fixed",top:20,right:20,zIndex:200,background:C.cardBg,color:C.fg,border:`3px solid ${C.border}`,borderRadius:999,padding:"9px 18px",fontFamily:"'Bricolage Grotesque'",fontWeight:900,fontSize:14,boxShadow:`4px 4px 0 ${C.border}`,display:"flex",alignItems:"center",gap:8,transition:"all .2s"}}
        onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
        onMouseLeave={e=>e.currentTarget.style.transform="none"}>
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>

      {/* Scattered photos */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
        {(TAB_PHOTOS[tab]||[]).map((p,i) => (
          <div key={`${tab}-${i}`} className="scatter-photo" style={{position:"absolute",...(p.top?{top:p.top}:{}),...(p.bottom?{bottom:p.bottom}:{}),...(p.left?{left:p.left}:{}),...(p.right?{right:p.right}:{}),width:p.w,transform:`rotate(${p.rotate}deg)`,borderRadius:12,border:`3px solid ${C.border}`,boxShadow:"6px 6px 0 rgba(0,0,0,0.18)",overflow:"hidden",aspectRatio:"3/4",background:C.muted}}>
            <img src={p.src} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
          </div>
        ))}
      </div>

      {/* Header */}
      <header style={{position:"relative",padding:"56px 20px 28px",display:"flex",flexDirection:"column",alignItems:"center",zIndex:1}}>
        <div style={{maxWidth:780,width:"100%",background:C.cardBg,border:`4px solid ${C.border}`,borderRadius:32,boxShadow:`12px 12px 0 ${C.border}`,padding:"clamp(36px,5vw,64px) clamp(24px,5vw,52px)",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:24,animation:"fadeDown .7s cubic-bezier(.22,1,.36,1) both",transition:"background .4s,border-color .4s"}}>
          <div style={{background:C.accent,padding:"7px 22px",borderRadius:999,border:`2px solid ${C.border}`,fontWeight:900,fontSize:16,boxShadow:`4px 4px 0 ${C.border}`,transform:"rotate(-2deg)",animation:"fadeDown .6s .2s both",color:LIGHT.fg}}>{t.badge}</div>
          <div style={{fontFamily:"Shrikhand",fontSize:"clamp(52px,11vw,108px)",color:C.primary,lineHeight:.9,textShadow:`4px 4px 0 ${C.border}`,fontStyle:"italic",animation:"fadeDown .7s .35s both"}}>{t.headline1}<br/>{t.headline2}</div>
          <div style={{fontWeight:900,fontSize:"clamp(15px,2.5vw,22px)",color:C.subText,animation:"fadeDown .6s .5s both"}}>{t.subheadline}</div>
        </div>
        <div style={{marginTop:44,display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",justifyContent:"center",animation:"fadeDown .5s .65s both"}}>
          <div style={{display:"flex",background:C.cardBg,border:`4px solid ${C.border}`,borderRadius:999,padding:7,boxShadow:`6px 6px 0 ${C.border}`,position:"sticky",top:16,zIndex:50,gap:4,transition:"background .4s,border-color .4s"}}>
            {TABS.map(({id,label,bg,fgOverride}) => (
              <button key={id} onClick={() => setTab(id)} style={{padding:"10px 20px",borderRadius:999,fontWeight:900,fontSize:15,transition:"all .2s",background:tab===id?bg:"transparent",color:tab===id?(fgOverride??"#fff"):C.fg,boxShadow:tab===id?`2px 2px 0 ${C.border}`:"none"}}>{label}</button>
            ))}
          </div>
          <button onClick={() => setLang(null)}
            style={{display:"flex",alignItems:"center",gap:7,padding:"10px 18px",borderRadius:999,border:`3px solid ${C.border}`,background:C.cardBg,color:C.fg,fontWeight:900,fontSize:13,boxShadow:`4px 4px 0 ${C.border}`,position:"sticky",top:16,zIndex:50,transition:"all .15s"}}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="none"}>
            {t.switchLang}
          </button>
        </div>
      </header>

      <main style={{maxWidth:1080,margin:"0 auto",padding:"0 20px 88px",position:"relative",zIndex:1}}>

        {/* STORY */}
        {tab==="story"&&(
          <div style={{display:"flex",flexDirection:"column",gap:64,marginTop:36}}>
            <Rev dir="scale">
              <div style={{background:C.cardBg,padding:"clamp(28px,5vw,52px)",borderRadius:44,border:`4px solid ${C.border}`,boxShadow:`10px 10px 0 ${C.border}`,textAlign:"center",position:"relative",overflow:"hidden",transition:"background .4s,border-color .4s"}}>
                <div style={{position:"absolute",top:0,right:20,fontSize:80,color:`${C.primary}1a`,fontFamily:"Shrikhand",lineHeight:1}}>❝</div>
                <div style={{fontFamily:"'Alex Brush'",fontSize:"clamp(20px,4vw,38px)",color:C.primary,lineHeight:1.35,marginBottom:18,position:"relative",zIndex:1}}>{t.quoteHero}</div>
                <div style={{fontSize:"clamp(14px,2vw,17px)",lineHeight:1.8,maxWidth:560,margin:"0 auto",color:C.bodyText}}>{t.introBody}</div>
              </div>
            </Rev>
            <Rev dir="up"><TravelMap t={t} C={C}/></Rev>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:24}}>
              <Rev dir="left">
                <div style={{background:C.cardBg,padding:32,borderRadius:32,border:`4px solid ${C.border}`,boxShadow:`12px 12px 0 ${C.secondary}`,height:"100%",transition:"background .4s,border-color .4s"}}>
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}><span style={{fontSize:24}}>🌐</span><span style={{fontFamily:"Shrikhand",fontSize:22,color:C.fg}}>{t.card1Title}</span></div>
                  <p style={{fontSize:15,lineHeight:1.78,color:C.bodyText}}>{t.card1Body}</p>
                </div>
              </Rev>
              <Rev dir="right" delay={.15}>
                <div style={{background:C.cardBg,padding:32,borderRadius:32,border:`4px solid ${C.border}`,boxShadow:`12px 12px 0 ${C.primary}`,height:"100%",transition:"background .4s,border-color .4s"}}>
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}><span style={{fontSize:24}}>📍</span><span style={{fontFamily:"Shrikhand",fontSize:22,color:C.fg}}>{t.card2Title}</span></div>
                  <p style={{fontSize:15,lineHeight:1.78,color:C.bodyText}}>{t.card2Body}</p>
                </div>
              </Rev>
            </div>
            <Rev dir="up">
              <div style={{background:C.accent,padding:"clamp(36px,5vw,60px)",borderRadius:56,border:`4px solid ${C.border}`,boxShadow:`16px 16px 0 ${C.border}`}}>
                <div style={{fontFamily:"Shrikhand",fontSize:"clamp(40px,8vw,76px)",marginBottom:24,lineHeight:1,color:LIGHT.fg}}>{t.homeTitle}</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:24}}>
                  <Rev dir="left" delay={.2}><p style={{fontWeight:700,fontSize:"clamp(15px,2vw,18px)",lineHeight:1.7,color:LIGHT.fg}}>{t.homeLeft}</p></Rev>
                  <Rev dir="right" delay={.35}><div style={{background:"rgba(255,255,255,.42)",backdropFilter:"blur(8px)",padding:24,borderRadius:20,border:`2px solid ${C.border}`,fontStyle:"italic",fontSize:15,lineHeight:1.78,color:LIGHT.fg}}>{t.homeRight}</div></Rev>
                </div>
              </div>
            </Rev>
            <Rev dir="up">
              <div style={{background:C.secondary,padding:"clamp(36px,5vw,60px)",borderRadius:56,border:`4px solid ${C.border}`,boxShadow:`16px 16px 0 ${C.border}`,color:"white"}}>
                <div style={{fontFamily:"Shrikhand",fontSize:"clamp(40px,8vw,76px)",marginBottom:24,lineHeight:1}}>{t.nextTitle}</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:24}}>
                  <Rev dir="left" delay={.2}><p style={{fontWeight:700,fontSize:"clamp(15px,2vw,18px)",lineHeight:1.7}}>{t.nextLeft}</p></Rev>
                  <Rev dir="right" delay={.35}><div style={{background:"rgba(255,255,255,.1)",padding:24,borderRadius:20,border:"2px solid rgba(255,255,255,.2)",fontSize:15,lineHeight:1.78}}>{t.nextRight}</div></Rev>
                </div>
              </div>
            </Rev>
            <Rev dir="scale">
              <div style={{textAlign:"center"}}>
                <div style={{background:C.cardBg,padding:"clamp(28px,4vw,48px)",borderRadius:44,border:`4px solid ${C.border}`,boxShadow:`12px 12px 0 ${C.border}`,display:"inline-block",maxWidth:740,transition:"background .4s,border-color .4s"}}>
                  <div style={{fontFamily:"'Alex Brush'",fontSize:"clamp(18px,3.5vw,34px)",color:C.primary,lineHeight:1.5,marginBottom:18}}>{t.closingQuote}</div>
                  <div style={{display:"inline-flex",alignItems:"center",gap:10,background:C.muted,border:`2px solid ${C.border}`,borderRadius:999,padding:"7px 22px",fontWeight:700,fontSize:12,animation:"rock 4s ease-in-out infinite",color:C.fg}}>{t.closingTag}</div>
                </div>
              </div>
            </Rev>
          </div>
        )}

        {/* ESSAY */}
        {tab==="essay"&&(
          <div style={{marginTop:36,display:"flex",flexDirection:"column",gap:20,alignItems:"center"}}>
            <div style={{display:"flex",gap:10}}>
              {[["en",t.essayEn],["fil",t.essayFil]].map(([l,lbl])=>(
                <button key={l} onClick={()=>setEssayLang(l)} style={{padding:"8px 22px",borderRadius:999,border:`2px solid ${C.border}`,fontWeight:700,fontSize:14,background:essayLang===l?C.accent:C.cardBg,color:essayLang===l?LIGHT.fg:C.fg,boxShadow:essayLang===l?`4px 4px 0 ${C.border}`:"none",transition:"all .15s"}}>{lbl}</button>
              ))}
            </div>
            <div style={{background:C.cardBg,padding:"clamp(28px,5vw,52px)",borderRadius:44,border:`4px solid ${C.border}`,boxShadow:`12px 12px 0 ${C.border}`,maxWidth:800,width:"100%",transition:"background .4s,border-color .4s"}}>
              <div style={{fontFamily:"Shrikhand",fontSize:"clamp(26px,5vw,46px)",color:C.secondary,textAlign:"center",marginBottom:32,textDecoration:"underline",textDecorationColor:C.accent,textDecorationThickness:5,textUnderlineOffset:8}}>{essayLang==="fil"?T.fil.essayTitle:T.en.essayTitle}</div>
              <div style={{display:"flex",flexDirection:"column",gap:18}}>
                {(essayLang==="fil"?FIL:EN).split("\n\n").map((p,i)=><p key={i} style={{fontSize:"clamp(13px,2vw,16px)",lineHeight:1.88,color:C.bodyText,margin:0}}>{p}</p>)}
              </div>
              <div style={{marginTop:36,paddingTop:18,borderTop:`3px dashed ${C.dashed}`,display:"flex",justifyContent:"center"}}>
                <div style={{background:C.accent,padding:"11px 26px",borderRadius:999,border:`2px solid ${C.border}`,fontFamily:"Shrikhand",fontSize:19,transform:"rotate(2deg)",color:LIGHT.fg}}> George Ethan Go Sarmago</div>
              </div>
            </div>
          </div>
        )}

        {/* ABOUT */}
        {tab==="about"&&(
          <div style={{marginTop:36}}>
            <Bionote t={t} C={C}/>
          </div>
        )}

        {/* GALLERY */}
        {tab==="gallery"&&(
          <div style={{marginTop:36}}>
            <Rev dir="up"><Gallery t={t} C={C}/></Rev>
          </div>
        )}

      </main>
    </div>
  );
}
