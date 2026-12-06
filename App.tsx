import {useEffect,useState} from 'react';import {AnimatePresence,motion} from 'framer-motion';import {Menu,X,Stethoscope,Heart} from 'lucide-react';
import Home from './sections/Home';import Journey from './sections/Journey';import Study from './sections/Study';import Hub from './sections/Hub';
import Gallery from './sections/Gallery';import Moments from './sections/Moments';import Letter from './sections/Letter';import {useLocal} from './lib';
export type Go={go:(id:string)=>void};
const PAGES:{id:string;label:string;C:React.FC<Go>}[]=[{id:'home',label:'Home',C:Home},{id:'journey',label:'Her Journey',C:Journey},{id:'study',label:'Study Sanctuary',C:Study},{id:'hub',label:'Knowledge Hub',C:Hub},{id:'anatomy',label:'Anatomy Gallery',C:Gallery},{id:'moments',label:'Little Moments',C:Moments},{id:'letter',label:'A Letter for Her',C:Letter}];
export default function App(){
 const [id,setId]=useState(()=>PAGES.find(p=>p.id===location.hash.slice(1))?.id??'home');const [open,setOpen]=useState(false);const [taps,setTaps]=useState(0);const [secret,setSecret]=useState(false);
 const [to]=useLocal('to','Doctor');
 const go=(i:string)=>{location.hash=i;setId(i);setOpen(false);scrollTo({top:0})};
 useEffect(()=>{const h=()=>setId(PAGES.find(p=>p.id===location.hash.slice(1))?.id??'home');addEventListener('hashchange',h);return()=>removeEventListener('hashchange',h)},[]);
 const tap=()=>{const n=taps+1;if(n>=5){setSecret(true);setTaps(0)}else setTaps(n)};
 const Page=PAGES.find(p=>p.id===id)!.C;
 return <div className="min-h-screen">
  <header className="sticky top-0 z-30 border-b border-burgundy/10 bg-ivory/80 backdrop-blur">
   <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
    <button onClick={tap} className="flex items-center gap-2 font-serif text-xl font-semibold text-burgundy" aria-label="Her Journey in Medicine"><Stethoscope size={22}/>Her Journey in Medicine</button>
    <ul className="hidden gap-1 lg:flex">{PAGES.slice(1).map(p=><li key={p.id}><button onClick={()=>go(p.id)} aria-current={p.id===id} className={`chip ${p.id===id?'bg-burgundy text-ivory':'hover:bg-burgundy/10'}`}>{p.label}</button></li>)}</ul>
    <button className="lg:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button>
   </nav>
   <AnimatePresence>{open&&<motion.ul initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden px-5 pb-3 lg:hidden">{PAGES.map(p=><li key={p.id}><button onClick={()=>go(p.id)} className="w-full py-2.5 text-left font-serif text-xl">{p.label}</button></li>)}</motion.ul>}</AnimatePresence>
  </header>
  <main className="mx-auto max-w-6xl px-5 pb-24 pt-6"><AnimatePresence mode="wait"><motion.div key={id} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.35}}><Page go={go}/></motion.div></AnimatePresence></main>
  <footer className="pb-10 text-center text-sm text-ink/60">Made with care, for a future doctor. <span className="opacity-60">Some hearts beat for a reason; try tapping the stethoscope.</span></footer>
  <AnimatePresence>{secret&&<motion.div role="dialog" aria-label="A secret message" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-burgundy px-6 text-center text-ivory">
   {Array.from({length:18}).map((_,i)=><motion.span key={i} className="absolute text-rose" style={{left:`${(i*37)%100}%`,bottom:-40}} animate={{y:-900,opacity:[0,1,0]}} transition={{duration:7+i%5,repeat:Infinity,delay:i*.4}}><Heart fill="currentColor" size={14+i%4*8}/></motion.span>)}
   <div className="relative max-w-xl"><motion.div animate={{scale:[1,1.15,1]}} transition={{duration:1.1,repeat:Infinity}} className="mx-auto mb-6 w-fit text-rose"><Heart size={64} fill="currentColor"/></motion.div>
    <h2 className="text-4xl sm:text-5xl">Dr. {to}, you found it.</h2>
    <p className="mt-5 text-lg leading-relaxed text-ivory/85">Someday a stranger will feel less afraid because you walked into the room. Every late night, every flashcard, every doubt you pushed through is already part of that moment. We are so proud of who you are becoming.</p>
    <button className="btn2 mt-8 !border-ivory/40 !text-ivory hover:!bg-ivory/10" onClick={()=>setSecret(false)}>Close and keep going</button></div></motion.div>}</AnimatePresence>
 </div>}
