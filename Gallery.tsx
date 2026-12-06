import {useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import {Heart,Brain,Wind,Droplets,FlaskConical,Eye} from 'lucide-react';import {ORGANS} from '../lib';
const IC=[Heart,Brain,Wind,Droplets,FlaskConical,Eye];
export default function Gallery(){const [sel,setSel]=useState<number|null>(null);
 return <section><h2 className="text-5xl text-burgundy">The Anatomy Gallery</h2><p className="mt-2 text-ink/70">Select a plate to read its story.</p>
  <div className="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">{ORGANS.map(([n,s,d],i)=>{const I=IC[i];const on=sel===i;return <motion.button layout key={n} onClick={()=>setSel(on?null:i)} aria-expanded={on} whileHover={{y:-4}} className="card cursor-pointer text-left">
   <div className={`mb-4 grid h-24 w-24 place-items-center rounded-full border border-burgundy/20 ${i%2?'bg-sage/25 text-sage':'bg-rose/25 text-burgundy'}`}><I size={44} strokeWidth={1.3}/></div>
   <p className="text-sm text-sage">{s} system</p><h3 className="text-3xl">{n}</h3>
   <AnimatePresence>{on&&<motion.p initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="mt-3 overflow-hidden text-sm leading-relaxed text-ink/80">{d}</motion.p>}</AnimatePresence></motion.button>})}</div></section>}
