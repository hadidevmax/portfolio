import {useEffect,useState} from 'react';import {Play,Pause,RotateCcw,Plus,Trash2,Sparkles} from 'lucide-react';import {useLocal} from '../lib';
const MSG=['Small steps still climb the mountain.','Rest is part of the work.','One more page, then a deep breath.','Future patients are cheering for you.','Your effort today is kindness to someone tomorrow.'];
const LEN={focus:25,break:5};
export default function Study(){
 const [mode,setMode]=useState<'focus'|'break'>('focus');const [left,setLeft]=useState(LEN.focus*60);const [run,setRun]=useState(false);
 const today=new Date().toISOString().slice(0,10);const [log,setLog]=useLocal<Record<string,number>>('log',{});const [goal,setGoal]=useLocal('goal',120);
 const [subs,setSubs]=useLocal<{n:string;p:number}[]>('subs',[{n:'Anatomy',p:40},{n:'Physiology',p:25},{n:'Pharmacology',p:10}]);
 const [tasks,setTasks]=useLocal<{id:number;t:string;d:boolean}[]>('tasks',[{id:1,t:'Review heart anatomy',d:false},{id:2,t:'Make 10 flashcards',d:false}]);
 const [ns,setNs]=useState('');const [nt,setNt]=useState('');const [msg,setMsg]=useState(MSG[0]);
 useEffect(()=>{if(!run)return;const i=setInterval(()=>setLeft(l=>l-1),1000);return()=>clearInterval(i)},[run]);
 useEffect(()=>{if(left>0)return;setRun(false);if(mode==='focus')setLog(l=>({...l,[today]:(l[today]??0)+LEN.focus}));const n=mode==='focus'?'break':'focus';setMode(n);setLeft(LEN[n]*60);setMsg(MSG[Math.floor(Math.random()*MSG.length)])},[left]);// eslint-disable-line
 const swap=(m:'focus'|'break')=>{setMode(m);setLeft(LEN[m]*60);setRun(false)};
 const done=log[today]??0;const pct=Math.min(100,Math.round(done/goal*100));const C=2*Math.PI*54;const frac=left/(LEN[mode]*60);
 return <section className="grid gap-6 lg:grid-cols-2"><div className="lg:col-span-2"><h2 className="text-5xl text-burgundy">Study Sanctuary</h2><p className="mt-2 flex items-center gap-2 text-ink/70"><Sparkles size={16} className="text-rose"/>{msg}</p></div>
  <div className="card text-center"><div className="mb-4 flex justify-center gap-2">{(['focus','break'] as const).map(m=><button key={m} onClick={()=>swap(m)} className={`chip ${mode===m?'bg-burgundy text-ivory':'bg-burgundy/10'}`}>{m==='focus'?'Focus 25':'Break 5'}</button>)}</div>
   <div className="relative mx-auto w-52"><svg viewBox="0 0 120 120" className="-rotate-90"><circle cx="60" cy="60" r="54" fill="none" stroke="#8da48833" strokeWidth="8"/><circle cx="60" cy="60" r="54" fill="none" stroke={mode==='focus'?'#6e1f33':'#8da488'} strokeWidth="8" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C*(1-frac)}/></svg>
    <div className="absolute inset-0 grid place-items-center font-serif text-5xl" role="timer" aria-live="off">{String(Math.floor(left/60)).padStart(2,'0')}:{String(left%60).padStart(2,'0')}</div></div>
   <div className="mt-5 flex justify-center gap-3"><button className="btn flex items-center gap-2" onClick={()=>setRun(!run)}>{run?<Pause size={16}/>:<Play size={16}/>}{run?'Pause':'Start'}</button><button className="btn2" aria-label="Reset timer" onClick={()=>swap(mode)}><RotateCcw size={16}/></button></div></div>
  <div className="card"><h3 className="text-3xl">Today’s goal</h3><p className="mt-1 text-sm text-ink/70">{done} of {goal} focus minutes</p>
   <div className="mt-3 h-3 overflow-hidden rounded-full bg-sage/25"><div className="h-full rounded-full bg-burgundy transition-all" style={{width:`${pct}%`}}/></div>
   <label className="mt-4 block text-sm">Daily goal: {goal} min<input type="range" min={25} max={480} step={5} value={goal} onChange={e=>setGoal(+e.target.value)} className="mt-1 w-full accent-[#6e1f33]"/></label></div>
  <div className="card"><h3 className="text-3xl">Subjects</h3>{subs.map((s,i)=><div key={s.n} className="mt-3"><div className="flex justify-between text-sm"><span>{s.n}</span><span>{s.p}%</span></div>
   <input aria-label={`${s.n} progress`} type="range" value={s.p} onChange={e=>setSubs(subs.map((x,j)=>j===i?{...x,p:+e.target.value}:x))} className="w-full accent-[#8da488]"/></div>)}
   <form className="mt-4 flex gap-2" onSubmit={e=>{e.preventDefault();if(ns.trim()){setSubs([...subs,{n:ns.trim(),p:0}]);setNs('')}}}><input className="inp" aria-label="New subject" placeholder="Add a subject" value={ns} onChange={e=>setNs(e.target.value)}/><button className="btn" aria-label="Add subject"><Plus size={16}/></button></form></div>
  <div className="card"><h3 className="text-3xl">Checklist</h3><ul className="mt-3 space-y-2">{tasks.map(t=><li key={t.id} className="flex items-center gap-3"><input id={`t${t.id}`} type="checkbox" checked={t.d} onChange={()=>setTasks(tasks.map(x=>x.id===t.id?{...x,d:!x.d}:x))} className="h-5 w-5 accent-[#6e1f33]"/>
   <label htmlFor={`t${t.id}`} className={`flex-1 ${t.d?'line-through opacity-50':''}`}>{t.t}</label><button aria-label={`Delete ${t.t}`} className="text-ink/40 hover:text-burgundy" onClick={()=>setTasks(tasks.filter(x=>x.id!==t.id))}><Trash2 size={16}/></button></li>)}</ul>
   <form className="mt-4 flex gap-2" onSubmit={e=>{e.preventDefault();if(nt.trim()){setTasks([...tasks,{id:Date.now(),t:nt.trim(),d:false}]);setNt('')}}}><input className="inp" aria-label="New task" placeholder="Add a task" value={nt} onChange={e=>setNt(e.target.value)}/><button className="btn" aria-label="Add task"><Plus size={16}/></button></form></div></section>}
