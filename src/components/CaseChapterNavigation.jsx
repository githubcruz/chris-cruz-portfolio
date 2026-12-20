"use client";
import {useEffect,useRef,useState} from "react";
import {LuList,LuChevronDown} from "react-icons/lu";
import styles from "./PortfolioNavigation.module.css";

export default function CaseChapterNavigation(){
 const ref=useRef(null), summary=useRef(null);
 const [chapters,setChapters]=useState([]);
 const [active,setActive]=useState(null);
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const article=document.getElementById("portfolio-content-start");
  const original=article?.querySelector("[data-case-study-chapters]");
  if(!original)return;
  const items=[...original.querySelectorAll("a[data-chapter-label]")].map(link=>({id:link.hash.slice(1),label:link.dataset.chapterLabel})).filter(item=>document.getElementById(item.id));
  setChapters(items);
  let frame=0;
  const update=()=>{
   frame=0;
   let current=null;
   for(const item of items){if(document.getElementById(item.id).getBoundingClientRect().top<=Math.min(150,innerHeight*.3))current=item.id;}
   setActive(current);
   const show=original.getBoundingClientRect().bottom<80 && article.getBoundingClientRect().bottom>Math.min(160,innerHeight*.3);
   setVisible(show);
   if(!show && ref.current && !ref.current.contains(document.activeElement))ref.current.open=false;
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const resize=new ResizeObserver(schedule);resize.observe(article);
  const outside=event=>{if(ref.current?.open&&!ref.current.contains(event.target))ref.current.open=false};
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);
  document.addEventListener("pointerdown",outside);
  update();
  return()=>{cancelAnimationFrame(frame);resize.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);document.removeEventListener("pointerdown",outside)};
 },[]);
 function jump(event,id){
  if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
  const target=document.getElementById(id);
  if(!target)return;
  event.preventDefault();
  ref.current.open=false;
  if(!target.hasAttribute("tabindex"))target.setAttribute("tabindex","-1");
  history.pushState(null,"","#"+id);
  target.focus({preventScroll:true});
  const top=target.getBoundingClientRect().top+window.scrollY-92;
  window.scrollTo({top:Math.max(0,top),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
 }
 return <details ref={ref} className={styles.chapterMenu} data-visible={visible} onKeyDown={event=>{if(event.key==="Escape"&&ref.current.open){event.stopPropagation();ref.current.open=false;summary.current.focus()}}}>
  <summary ref={summary} aria-label={"Case study chapters: "+(chapters.find(item=>item.id===active)?.label||"Overview")}>
   <LuList size={17} aria-hidden="true"/><span>{chapters.find(item=>item.id===active)?.label||"Overview"}</span><LuChevronDown size={15} aria-hidden="true"/>
  </summary>
  <nav aria-label="Case study chapter navigation" className={styles.chapterList}>
   <a href="#portfolio-content-start" aria-current={active===null?"location":undefined} onClick={event=>jump(event,"portfolio-content-start")}>Overview</a>
   {chapters.map((item,i)=><a key={item.id} href={"#"+item.id} aria-current={active===item.id?"location":undefined} onClick={event=>jump(event,item.id)}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{item.label}</a>)}
  </nav>
 </details>
}
