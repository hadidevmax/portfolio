import {motion} from 'framer-motion';import {Leaf,Flower2,Sparkles,Pill} from 'lucide-react';import type {Go} from '../App';import {useLocal} from '../lib';
const F=[[8,18,Leaf],[88,12,Flower2],[14,70,Flower2],[82,66,Leaf],[50,6,Sparkles],[92,40,Pill],[4,44,Sparkles]] as const;
export default function Home({go}:Go){const [to]=useLocal('to','Doctor');
 return <section className="relative grid min-h-[80vh] place-items-center overflow-hidden text-center">
  {F.map(([x,y,I],i)=><motion.div key={i} aria-hidden className="absolute text-sage/60" style={{left:`${x}%`,top:`${y}%`}} animate={{y:[0,-16,0],rotate:[0,8,0]}} transition={{duration:6+i,repeat:Infinity,ease:'easeInOut'}}><I size={28+i%3*8}/></motion.div>)}
  <div className="relative max-w-3xl px-2">
   <svg viewBox="0 0 100 96" className="mx-auto mb-4 w-28 text-burgundy" aria-hidden><motion.g animate={{scale:[1,1.06,1]}} style={{transformOrigin:'50% 50%'}} transition={{duration:1.2,repeat:Infinity}}>
    <path d="M50 88C20 62 8 42 8 28 8 16 17 8 29 8c9 0 17 5 21 12 4-7 12-12 21-12 12 0 21 8 21 20 0 14-12 34-42 60z" fill="currentColor" opacity=".9"/>
    <path d="M50 20v30M50 36c8 0 14 6 16 14M50 44c-8 2-12 8-14 16" stroke="#faf5ec" strokeWidth="2" fill="none" strokeLinecap="round"/></motion.g></svg>
   <svg viewBox="0 0 300 30" className="mx-auto mb-6 w-60 text-rose" aria-hidden><motion.path d="M0 15h90l10-12 14 26 12-22 8 8h166" fill="none" stroke="currentColor" strokeWidth="2" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2.4}}/></svg>
   <h1 className="text-5xl leading-[1.05] text-burgundy sm:text-7xl">A Journey of Knowledge, Compassion &amp; Healing.</h1>
   <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/75">Welcome, {to}. This little world is yours: a place to study, to remember how far you have come, and to be reminded that you are already becoming someone wonderful.</p>
   <button className="btn mt-9 px-8 py-3.5 text-base" onClick={()=>go('journey')}>Explore Your Little World</button></div></section>}
