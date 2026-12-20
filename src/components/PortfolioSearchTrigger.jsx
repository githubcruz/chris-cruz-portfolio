"use client";
import {LuSearch} from "react-icons/lu";
import styles from "./PortfolioNavigation.module.css";
export default function PortfolioSearchTrigger({variant="footer"}){
 return <button type="button" className={variant==="sidebar"?styles.sidebarSearch:styles.footerSearch} aria-label="Search portfolio" title="Search portfolio (⌘ K / Ctrl K)" aria-haspopup="dialog" onClick={()=>window.dispatchEvent(new Event("portfolio:search"))}>
  <LuSearch size={18} aria-hidden="true"/>{variant==="footer"&&<span>Search</span>}
 </button>;
}
