function validatePlan(plan){
 let next=1;const ids=new Set(),mids=new Set();
 for(const p of plan.phases){if(ids.has(p.id)||p.start!==next||p.end<p.start||p.requires.some(x=>!ids.has(x)))throw Error("Invalid phase "+p.id);ids.add(p.id);next=p.end+1;for(const m of p.milestones){if(mids.has(m.id)||!["planned","in-progress","verified"].includes(m.status))throw Error("Invalid milestone "+m.id);mids.add(m.id)}}
 if(next!==plan.targetDays+1)throw Error("Day range does not match target");
}
function summarize(plan,days,catalog,questions,skills){
 const published=days.filter(d=>d.status==="published"), publishedSet=new Set(published.map(d=>d.day)), next=Math.max(0,...publishedSet)+1;
 const byStep=new Map(catalog.map(x=>[x.step,x]));
 const phaseRows=plan.phases.map(p=>{
  const done=published.filter(d=>d.day>=p.start&&d.day<=p.end);
  const verified=p.milestones.filter(m=>m.status==="verified").length;
  const active=next>=p.start&&next<=p.end;
  return {...p,daysPublished:done.length,verified,active,status:verified===p.milestones.length?"verified":done.length||verified||p.milestones.some(m=>m.status==="in-progress")?"in-progress":active?"in-progress":"planned"};
 });
 const milestones=phaseRows.flatMap(p=>p.milestones);
 const invalid=milestones.filter(m=>m.status==="verified"&&(!m.evidence.length||m.evidence.some(e=>!publishedSet.has(e.day)||byStep.get(e.step)?.day!==e.day||!e.path)));
 if(invalid.length)throw Error("Invalid milestone evidence: "+invalid.map(m=>m.id).join(", "));
 return {published:published.length,target:plan.targetDays,next,steps:catalog.length,questions:questions.filter(q=>q.status==="introduced").length,questionTotal:questions.length,skills:skills.length,verified:milestones.filter(m=>m.status==="verified").length,milestoneTotal:milestones.length,phaseRows};
}
(function(){
 const $=id=>document.getElementById(id),node=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
 const link=(t,href)=>{const n=node("a",t);n.href=href;return n};
 const label=s=>({"verified":"Verified","in-progress":"In progress","planned":"Planned"}[s]||s);
 const pad=n=>String(n).padStart(3,"0");
 const load=async path=>{const r=await fetch(path,{cache:"no-store"});if(!r.ok)throw Error(path+" returned HTTP "+r.status);return r.json()};
 Promise.all(["plan.json","../training-days.json","../demo-catalog.json","../interview/question-status.json","../experience/skills.json"].map(load)).then(([plan,days,catalog,questions,experience])=>{
 validatePlan(plan);const s=summarize(plan,days,catalog,questions,experience.skills);
 $("product").textContent=plan.product;$("description").textContent=plan.description;$("scope").textContent=plan.scopeNote;
 $("dayCount").textContent=s.published+" / "+s.target;$("dayProgress").max=s.target;$("dayProgress").value=s.published;
 $("dayNote").textContent=(s.published/s.target*100).toFixed(2)+"% of provisional day estimate · Next published-day slot: "+pad(s.next);
 $("milestoneCount").textContent=s.verified+" / "+s.milestoneTotal;$("milestoneProgress").max=s.milestoneTotal;$("milestoneProgress").value=s.verified;
 for(const [v,t] of [[s.steps,"development steps"],[s.questions+" / "+s.questionTotal,"interview questions introduced"],[s.skills,"checklist skills"]]){const n=node("span");n.append(node("strong",v),document.createTextNode(" "+t));$("metrics").append(n)}
 let expanded=false;
 function render(){
 const root=$("phases"),filter=$("filter").value;root.replaceChildren();
 for(const p of s.phaseRows.filter(p=>filter==="all"||p.status===filter)){
 const det=node("details",undefined,"phase");det.open=expanded||p.active;
 const sum=node("summary"),title=node("div",p.title,"phaseTitle");title.append(node("span","Days "+pad(p.start)+"–"+pad(p.end)+" · "+p.daysPublished+" published · provisional","phaseRange"));
 sum.append(node("span","›","chevron"),node("span",p.id,"phaseNo"),title,node("span",p.verified+"/"+p.milestones.length,"phaseCount"),node("span",label(p.status),"status "+p.status));det.append(sum);
 const body=node("div",undefined,"phaseBody");body.append(node("p",p.output));
 if(p.requires.length)body.append(node("p","Dependencies: "+p.requires.map(id=>plan.phases.find(x=>x.id===id).title).join(" · "),"muted"));
 for(const m of p.milestones){const row=node("div",undefined,"milestone"),mark=node("span",m.status==="verified"?"✓":"","mark "+m.status),desc=node("div");mark.setAttribute("aria-hidden","true");desc.append(node("div",m.title,"milestoneTitle"),node("p",m.criteria,"criteria"));if(m.evidence.length){const e=node("div",undefined,"evidence");for(const v of m.evidence){e.append(link("Day "+pad(v.day)+" · Step "+v.step,"../#step="+v.step+"&rv=5"),link("Execution evidence","../"+v.path))}desc.append(e)}row.append(mark,desc,node("span",label(m.status),"status "+m.status));body.append(row)}
 det.append(body);root.append(det);
 }
 if(!root.children.length)root.append(node("p","No phases match this filter.","muted"));
 }
 $("filter").addEventListener("change",render);$("expand").addEventListener("click",()=>{expanded=!expanded;$("expand").textContent=expanded?"Collapse all":"Expand all";for(const p of $("phases").querySelectorAll("details"))p.open=expanded;});
 render();
 }).catch(e=>{$("error").hidden=false;$("error").textContent="Roadmap unavailable: "+e.message});
})();
