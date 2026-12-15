(()=>{"use strict";
function fromReplay(phases,demos,replay){
 const days=[],seen=new Set(),byStep=new Map(Object.values(demos).map(d=>[d.step,d]));
 let start=1;
 for(const phase of phases){
  const match=phase.name.match(/^Day (\d+) · (.+)$/);
  if(!match||!phase.ids.length)throw Error("Invalid working-day phase: "+phase.name);
  const day=Number(match[1]),end=start+phase.ids.length-1;
  if(seen.has(day))throw Error("Duplicate working day: "+day);
  for(let step=start;step<=end;step++){
   const demo=byStep.get(step),event=replay[step-1];
   if(demo?.day!==day||!event||demos[event.block?.lessonId]?.step!==step)
    throw Error("Working-day/replay mismatch at step "+step);
  }
  seen.add(day);
  days.push({day,title:match[2],start,end,actions:end-start+1,status:"published"});
  start=end+1;
 }
 if(start-1!==replay.length||byStep.size!==replay.length)throw Error("Working-day/replay length mismatch");
 return days;
}
function findDay(raw,days){const value=String(raw).trim();if(!/^\d+$/.test(value)||!Number.isSafeInteger(Number(value))||Number(value)<1)return {error:"Enter a valid day number."};const n=Number(value),day=days.find(d=>d.day===n);return day?{day}:{error:"Day "+n+" is not published yet. Latest: "+Math.max(0,...days.map(d=>d.day))+"."}}
window.ATSJ_DAY_JUMP={fromReplay,findDay,bind(form,days,onJump){const input=form.querySelector("input"),message=form.querySelector(".dayJumpMessage");function clear(){message.textContent="";message.hidden=true;input.removeAttribute("aria-invalid")}input.addEventListener("input",clear);form.addEventListener("submit",e=>{e.preventDefault();const result=findDay(input.value,days);if(result.error){message.textContent=result.error;message.hidden=false;input.setAttribute("aria-invalid","true");return}clear();input.value=String(result.day.day);onJump(result.day)});return {clear,setDay(n){if(document.activeElement!==input){input.value=String(n);clear()}}}}};
})();
