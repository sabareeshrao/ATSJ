function bugStatus(defects,day,step){return defects.filter(d=>d.day===day&&d.opened<=step).map(d=>({...d,fixed:Number.isInteger(d.verifiedAt)&&step>=d.verifiedAt}))}
if(typeof module!=="undefined")module.exports=bugStatus;
else {
 window.ATSJ_BUG_STATUS=bugStatus;
 const ide=window.CODE_IDE,root=document.getElementById("replayBugStatus"),selection=document.getElementById("selection");
 const byStep=new Map(Object.values(window.ATSJ_DEMO).map(d=>[d.step,d]));
 const defects=window.ATSJ_COMMUNICATIONS.defects||[];
 let lastStep=-1;
 function render(){
  const step=ide.state.step;
  if(step===lastStep)return;
  lastStep=step;
  const current=byStep.get(step),statuses=current?bugStatus(defects,current.day,step):[];
  root.replaceChildren();root.hidden=!statuses.length;
  for(const d of statuses){
   const chip=document.createElement("span");chip.className="bugChip";chip.dataset.fixed=String(d.fixed);
   chip.textContent=d.fixed?"FIXED":"BUG · NOT FIXED";
   const id=document.createElement("span");id.className="bugId";id.textContent=d.id;chip.append(id);
   chip.title=d.title+(d.fixed?" · Verified at step "+d.verifiedAt+": "+d.proof:" · Open since step "+d.opened);
   chip.setAttribute("aria-label",chip.textContent+" · "+chip.title);
   root.append(chip);
  }
 }
 new MutationObserver(render).observe(selection,{childList:true,subtree:true,characterData:true});
 render();
}
