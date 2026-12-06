import {useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import {Check,Trash2,Plus} from 'lucide-react';import {useLocal} from '../lib';
type M={id:number;t:string;w:string;k:string;done:boolean};
const D:M[]=[{id:1,t:'White coat ceremony',w:'Year 1',k:'Milestone',done:true},{id:2,t:'Survived the anatomy lab',w:'Year 1',k:'Achievement',done:true},{id:3,t:'First big physiology exam',w:'Year 2',k:'Exam',done:true},{id:4,t:'Begin clinical rotations',w:'Year 3',k:'Milestone',done:false},{id:5,t:'Step into residency',w:'Future',k:'Goal',done:false}];
export default function Journey(){const [ms,setMs]=useLocal<M[]>('ms',D);const [t,setT]=useState('');const [w,setW]=useState('');const [k,setK]=useState('Milestone');
 const add=()=>{if(!t.trim())return;setMs([...ms,{id:Date.now(),t:t.trim(),w:w.trim()||'Soon',k,done:false}]);setT('');setW('')};
 const done=ms.filter(m=>m.done).length;
 return <section><h2 className="text-5xl text-burgundy">Her Medical Journey</h2><p className="mt-2 text-ink/70">{done} of {ms.length} steps reached. Tap a circle to mark one as done.</p>
  <ol className="relative mt-10 border-l-2 border-sage/50 pl-8">
   <AnimatePresence>{ms.map(m=><motion.li key={m.id} layout initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:20}} className="relative mb-6">
    <button aria-label={`Mark ${m.t} as ${m.done?'not done':'done'}`} onClick={()=>setMs(ms.map(x=>x.id===m.id?{...x,done:!x.done}:x))} className={`absolute -left-[3.15rem] top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-full border-2 ${m.done?'border-burgundy bg-burgundy text-ivory':'border-sage bg-ivory text-transparent'}`}><Check size={16}/></button>
    <div className="card flex items-start justify-between gap-3 !p-5"><div><p className="text-sm text-sage">{m.w} · {m.k}</p><h3 className="text-2xl">{m.t}</h3></div>
     <button aria-label={`Delete ${m.t}`} className="text-ink/40 hover:text-burgundy" onClick={()=>setMs(ms.filter(x=>x.id!==m.id))}><Trash2 size={18}/></button></div></motion.li>)}</AnimatePresence></ol>
  <form className="card mt-8 grid gap-3 sm:grid-cols-[2fr_1fr_1fr_auto]" onSubmit={e=>{e.preventDefault();add()}}>
   <input className="inp" aria-label="Milestone title" placeholder="Add a milestone" value={t} onChange={e=>setT(e.target.value)}/><input className="inp" aria-label="When" placeholder="When? (Year 4)" value={w} onChange={e=>setW(e.target.value)}/>
   <select className="inp" aria-label="Type" value={k} onChange={e=>setK(e.target.value)}>{['Milestone','Exam','Achievement','Goal'].map(o=><option key={o}>{o}</option>)}</select>
   <button className="btn flex items-center justify-center gap-1"><Plus size={16}/>Add</button></form></section>}
