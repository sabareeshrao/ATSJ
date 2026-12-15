(()=>{
"use strict";
const {people,messages,defects=[]}=window.ATSJ_COMMUNICATIONS,ide=window.CODE_IDE,$=x=>document.getElementById(x),pane=$("commsPane"),body=$("commsBody"),handle=$("commsHandle"),resize=$("commsResize"),toggle=$("toggleComms"),buttons=[...pane.querySelectorAll("nav button")];
let eventState={step:-1,dismissed:false,channel:"Teams"},font=13,lastKey="",min=false,drag=null;
function arrivals(messages,step){return messages.filter(m=>m.step===step)}
function transition(state,step,items){if(state.step!==step){const channels=[...new Set(items.map(m=>m.channel))];return {step,dismissed:false,channel:channels.length>1?"All new":channels[0]||"Teams"}}return state}
const byStep=new Map(Object.values(window.ATSJ_DEMO).map(d=>[d.step,d]));
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function show(v){eventState={...eventState,dismissed:!v};render(true)}
function setMin(v){min=v;pane.dataset.min=String(v);$("commsMin").textContent=v?"□":"−";$("commsMin").setAttribute("aria-expanded",String(!v))}
function changeFont(n){font=Math.min(21,Math.max(10,n));pane.style.setProperty("--comm-font",font+"px")}
function reset(){pane.style.removeProperty("left");pane.style.removeProperty("right");pane.style.removeProperty("top");pane.style.removeProperty("width");pane.style.removeProperty("height");changeFont(13);setMin(false)}
function clamp(){const r=pane.getBoundingClientRect();if(!r.width)return;const x=Math.max(0,Math.min(r.left,innerWidth-r.width)),y=Math.max(0,Math.min(r.top,innerHeight-r.height));if(x!==r.left||y!==r.top){pane.style.left=x+"px";pane.style.top=y+"px";pane.style.right="auto"}}
function start(e,type){if(e.button!==0||e.target.closest("button"))return;const r=pane.getBoundingClientRect();drag={type,id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top,w:r.width,h:r.height};e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault()}
function move(e){if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(drag.type==="move"){pane.style.right="auto";pane.style.left=Math.max(0,Math.min(innerWidth-drag.w,drag.left+dx))+"px";pane.style.top=Math.max(0,Math.min(innerHeight-drag.h,drag.top+dy))+"px"}else{pane.style.right="auto";pane.style.left=drag.left+"px";pane.style.width=Math.max(230,Math.min(innerWidth-drag.left,drag.w+dx))+"px";pane.style.height=Math.max(130,Math.min(innerHeight-drag.top,drag.h+dy))+"px"}}
for(const [node,type] of [[handle,"move"],[resize,"size"]]){node.addEventListener("pointerdown",e=>start(e,type));node.addEventListener("pointermove",move);for(const ev of ["pointerup","pointercancel","lostpointercapture"])node.addEventListener(ev,()=>{drag=null});node.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)||e.target!==node)return;e.preventDefault();const r=pane.getBoundingClientRect(),dx=e.key==="ArrowLeft"?-12:e.key==="ArrowRight"?12:0,dy=e.key==="ArrowUp"?-12:e.key==="ArrowDown"?12:0;pane.style.right="auto";if(type==="move"){pane.style.left=r.left+dx+"px";pane.style.top=r.top+dy+"px";clamp()}else{pane.style.width=Math.max(230,Math.min(innerWidth-r.left,r.width+dx))+"px";pane.style.height=Math.max(130,Math.min(innerHeight-r.top,r.height+dy))+"px"}})}
window.addEventListener("resize",clamp);toggle.onclick=()=>show(pane.hidden);$("commsClose").onclick=()=>show(false);$("commsMin").onclick=()=>setMin(!min);$("commsReset").onclick=reset;$("commsSmaller").onclick=()=>changeFont(font-1);$("commsLarger").onclick=()=>changeFont(font+1);
for(const b of buttons)b.onclick=()=>{eventState={...eventState,channel:b.dataset.channel};render(true)};
function render(force=false){
 const step=ide.state.step,current=byStep.get(step),day=current?.day||1,items=arrivals(messages,step),changed=eventState.step!==step;
 const statuses=window.ATSJ_BUG_STATUS(defects,day,step),footer=$("commsBugStatus"),statusOnly=statuses.some(d=>!d.fixed||d.verifiedAt===step),visible=items.length>0||statusOnly;
 footer.replaceChildren();footer.hidden=!statuses.length;
 if(statuses.length){footer.append(el("div","Bug status · current replay step","bugHeading"));for(const d of statuses){const row=el("div",undefined,"bugRow"),chip=el("span",d.fixed?"FIXED":"BUG · NOT FIXED","bugChip");chip.dataset.fixed=String(d.fixed);const desc=el("span",d.id+" · "+d.title,"bugDesc");row.append(chip,desc);if(d.fixed)row.title="Verified at step "+d.verifiedAt+": "+d.proof;footer.append(row)}}
 eventState=transition(eventState,step,items);
 if(changed){setMin(false);body.replaceChildren()}
 const channel=eventState.channel,key=step+"|"+channel+"|"+eventState.dismissed;
 if(!force&&key===lastKey)return;lastKey=key;
 toggle.hidden=!visible;toggle.disabled=!visible;
 $("commsCount").textContent=items.length?"("+items.length+")":"";
 pane.hidden=!visible||eventState.dismissed;toggle.setAttribute("aria-pressed",String(!pane.hidden));
 if(!items.length){body.replaceChildren();$("commsContext").textContent=visible?"Day "+String(day).padStart(3,"0")+" · Bug status update":"";for(const b of buttons)b.hidden=true;return}
 const channels=[...new Set(items.map(m=>m.channel))];
 pane.dataset.channel=channel==="All new"?"Teams":channel;
 $("commsContext").textContent="Day "+String(day).padStart(3,"0")+" · "+(current?.time||"09:00")+" · "+items.length+" new at this step";
 for(const b of buttons){const c=b.dataset.channel,count=c==="All new"?items.length:items.filter(m=>m.channel===c).length;b.hidden=c==="All new"?channels.length<2:count===0;b.textContent=c+" ("+count+")";b.setAttribute("aria-pressed",String(c===channel))}
 if(pane.hidden){body.replaceChildren();return}
 const list=channel==="All new"?items:items.filter(m=>m.channel===channel);body.replaceChildren();
 for(const m of list){const p=people[m.from],kind=m.channel;if(channel==="All new")body.append(el("div",kind+" · "+m.time,"commDay"));
 if(kind==="Teams"){const card=el("article",undefined,"commMsg");card.dataset.self=String(m.from==="you");const avatar=el("div",p.initial,"commAvatar");avatar.style.background=p.color;const content=el("div"),meta=el("div",undefined,"commMeta");meta.append(el("strong",p.name),el("span",m.time,"commTime"));content.append(meta,el("div",p.role,"commRole"),el("div",m.subject,"commSubject"),el("div",m.body,"commText"));card.append(avatar,content);body.append(card)}
 else{const card=el("article",undefined,kind==="Outlook"?"commMail":"commMeeting");card.append(el("div",m.subject,"commSubject"),el("div",p.name+" · "+p.role+" · "+m.time,"commRole"));if(kind==="Outlook")card.append(el("div","To: "+m.to,"commTo"));card.append(el("div",m.body,"commText"));body.append(card)}
 }body.scrollTop=0;
}
new MutationObserver(()=>render()).observe($("selection"),{childList:true,subtree:true,characterData:true});render(true);
})();
