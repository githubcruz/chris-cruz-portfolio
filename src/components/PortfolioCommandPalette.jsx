"use client";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {LuSearch,LuX,LuArrowUpRight} from "react-icons/lu";
import {FALLBACK_PROJECTS} from "@/app/work/content";
import {labExperiments} from "@/data/labExperiments";
import styles from "./PortfolioNavigation.module.css";

const entries=[
 {title:"Overview",href:"/",group:"Pages",keywords:"home chris cruz"},
 {title:"Product design",href:"/projects",group:"Pages",keywords:"work projects case studies"},
 {title:"Creative work",href:"/creative",group:"Pages",keywords:"branding visual artwork"},
 {title:"Lab",href:"/lab",group:"Pages",keywords:"experiments motion creative coding"},
 {title:"About me",href:"/about",group:"Pages",keywords:"experience bio"},
 {title:"Get in touch",href:"/contact",group:"Pages",keywords:"email contact"},
 {title:"Résumé",href:"/resume",group:"Pages",keywords:"resume cv career"},
 ...FALLBACK_PROJECTS.map(p=>({title:p.title,href:"/projects/"+p.id,group:"Case studies",keywords:p.category+" "+p.description+" "+(p.id==="meta-image-privacy"?"SafeShare":"")})),
 ...labExperiments.map(p=>({title:p.title,href:"/lab/"+p.slug,group:"Lab experiments",keywords:p.category+" "+p.description})),
];
const isPublic=path=>path==="/"||/^\/(?:projects|creative|lab)(?:\/[^/]+)?\/?$/.test(path||"")||/^\/(?:about|contact|resume)\/?$/.test(path||"");

export default function PortfolioCommandPalette(){
 const path=usePathname();
 const dialogRef=useRef(null),inputRef=useRef(null),resultsRef=useRef(null),trigger=useRef(null),navigating=useRef(false);
 const [query,setQuery]=useState("");
 const terms=query.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/\s+/).filter(Boolean);
 const results=entries.filter(item=>terms.every(term=>(item.title+" "+item.keywords+" "+item.group).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(term)));
 useEffect(()=>{
  if(!isPublic(path))return;
  const open=()=>{
   const dialog=dialogRef.current;
   if(!dialog||dialog.open||document.querySelector("dialog[open]")||!document.querySelector("main.portfolio-light"))return;
   trigger.current=document.activeElement;
   navigating.current=false;
   setQuery("");
   dialog.showModal();
   inputRef.current.focus({preventScroll:true});
  };
  const key=event=>{
   if((event.metaKey||event.ctrlKey)&&!event.altKey&&!event.shiftKey&&event.key.toLowerCase()==="k"){
    if(document.querySelector("dialog[open]")&&!dialogRef.current?.open)return;
    event.preventDefault();
    if(dialogRef.current?.open)dialogRef.current.close();else open();
   }
  };
  window.addEventListener("portfolio:search",open);
  window.addEventListener("keydown",key);
  return()=>{window.removeEventListener("portfolio:search",open);window.removeEventListener("keydown",key);if(dialogRef.current?.open)dialogRef.current.close()};
 },[path]);
 function onClose(){
  if(!navigating.current&&trigger.current?.isConnected)trigger.current.focus({preventScroll:true});
 }
 function navigate(event){
  if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
  navigating.current=true;
  dialogRef.current.close();
 }
 function keys(event){
  const links=[...resultsRef.current.querySelectorAll("a")];
  const index=links.indexOf(document.activeElement);
  if(event.key==="ArrowDown"&&links.length){event.preventDefault();links[(index+1)%links.length].focus()}
  else if(event.key==="ArrowUp"&&links.length){event.preventDefault();if(index===0)inputRef.current.focus();else links[index<0?links.length-1:index-1].focus()}
  else if(event.key==="Enter"&&document.activeElement===inputRef.current&&links.length){event.preventDefault();links[0].click()}
 }
 if(!isPublic(path))return null;
 return <dialog ref={dialogRef} aria-labelledby="portfolio-search-title" className={styles.commandDialog} onClose={onClose} onKeyDown={keys} onClick={event=>{if(event.target===dialogRef.current)dialogRef.current.close()}}>
  <div className={styles.commandInner}>
   <header className={styles.commandHeader}>
    <h2 id="portfolio-search-title">Search portfolio</h2>
    <button type="button" className={styles.closeCommand} aria-label="Close search" onClick={()=>dialogRef.current.close()}><LuX size={20}/></button>
   </header>
   <div className={styles.searchInput}>
    <LuSearch size={20} aria-hidden="true"/>
    <input ref={inputRef} type="search" aria-label="Search pages, projects and experiments" placeholder="Find a page, project or experiment…" value={query} onChange={event=>setQuery(event.target.value)}/>
   </div>
   <p className={styles.resultCount} role="status">{results.length} {results.length===1?"result":"results"}</p>
   <div ref={resultsRef} className={styles.commandResults}>
    {["Pages","Case studies","Lab experiments"].map(group=>{const items=results.filter(item=>item.group===group);return items.length>0&&<section key={group} aria-label={group}><h3>{group}</h3>{items.map(item=><Link key={item.href} href={item.href} onClick={navigate} className={styles.commandLink}>{item.title}<LuArrowUpRight size={16} aria-hidden="true"/></Link>)}</section>})}
    {!results.length&&<p className={styles.noResults}>No matching pages. Try another search.</p>}
   </div>
   <p className={styles.commandHint}>↑ ↓ Navigate · Enter Open · Esc Close</p>
  </div>
 </dialog>;
}
