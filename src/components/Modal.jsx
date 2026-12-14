import React, { useEffect, useRef } from 'react';

export function Modal({className,label,id,onClose,initialFocus,trapFocus=false,children}){
  const ref=useRef(null);
  useEffect(()=>{const dialog=ref.current;dialog.showModal();if(initialFocus)dialog.querySelector(initialFocus)?.focus({preventScroll:true});dialog.scrollTop=0;return ()=>{if(dialog.open)dialog.close();};},[]);
  function onKeyDown(e){
    if(!trapFocus||e.key!=='Tab')return;
    const controls=[...ref.current.querySelectorAll('input:not([type="hidden"]), select, textarea, button')].filter(el=>!el.disabled&&el.getClientRects().length);
    const first=controls[0],last=controls.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
  return <dialog ref={ref} id={id} className={className} aria-labelledby={label} onKeyDown={onKeyDown} onCancel={e=>{e.preventDefault();onClose();}}>{children}</dialog>;
}
