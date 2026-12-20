// A small, original family of duotone vector illustrations for the capability list.
export default function CapabilityIcon({kind, className}) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="62" height="62" rx="15" fill="#F0F6FF"/>
      <g stroke="#0058C9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {kind === "product" && <>
          <rect x="11" y="15" width="39" height="29" rx="4" fill="white"/>
          <path d="M11 23h39M21 23v21"/>
          <path d="M15 19h1m4 0h1m4 0h1"/>
          <rect x="25" y="27" width="18" height="10" rx="2" fill="#C8E0FF"/>
          <path d="M34 41h9"/>
          <path d="M39 35l15 6-7 3-3 7-5-16z" fill="#D8EAFF"/>
        </>}
        {kind === "systems" && <>
          <path d="M12 38l20 12 20-12-20-12-20 12z" fill="#D8EAFF"/>
          <path d="M12 31l20 12 20-12-20-12-20 12z" fill="#EAF3FF"/>
          <path d="M12 24l20 12 20-12-20-12-20 12z" fill="white"/>
          <path d="M25 24l7-4 7 4-7 4-7-4z" fill="#C8E0FF"/>
          <path d="M32 20v8m-7-4h14" opacity=".65"/>
        </>}
        {kind === "development" && <>
          <rect x="11" y="15" width="42" height="34" rx="5" fill="white"/>
          <path d="M11 24h42M16 19.5h1m4 0h1m4 0h1"/>
          <rect x="15" y="28" width="34" height="17" rx="3" fill="#E1EFFF" stroke="none"/>
          <path d="M25 31l-5 5 5 5m14-10l5 5-5 5m-5-11l-4 12"/>
        </>}
        {kind === "motion" && <>
          <rect x="20" y="13" width="32" height="28" rx="4" fill="#D8EAFF" opacity=".8"/>
          <rect x="12" y="20" width="32" height="28" rx="4" fill="white"/>
          <path d="M25 27l11 7-11 7V27z" fill="#C8E0FF"/>
          <path d="M15 53h32m-26-3v6m12-6v6m12-6v6"/>
          <path d="M47 33h6m-5 5h5"/>
        </>}
      </g>
    </svg>
  );
}
