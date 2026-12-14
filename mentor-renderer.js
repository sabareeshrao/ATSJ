(()=>{"use strict";
function mentorParts(text){
 const lines=String(text||"").split("\n"),out=[];let para=[],code=[],fenced=false;
 const pushPara=()=>{if(para.length){out.push({kind:"paragraph",text:para.join("\n")});para=[]}};
 const pushCode=()=>{if(code.length){out.push({kind:"code",text:code.join("\n")});code=[]}};
 const standalone=line=>{const t=line.trim();return !!t&&/^[\x20-\x7e]+$/.test(t)&&(/^(?:\$env:|Get-Command\b|New-Item\b|Set-Location\b|Get-ChildItem\b|Test-Path\b|where\.exe\b|java(?:c|p)?\s+-|public\s+(?:class|static)\b|private\s+static\b|System\.out\.|(?:int|long|double|float|byte|short|boolean|char|String|Integer)(?:\[\])?\s+\w+\s*=|(?:for|while|if)\s*\(|do\s*\{|return\s+|[{}]+$)/.test(t)||/^\s{2,}\S/.test(line))};
 // A leading Java statement followed by narration on the same line is displayed as a snippet.
 const lead=line=>{const m=line.match(/^((?:(?:int|long|double|float|byte|short|boolean|char|String|Integer)(?:\[\])?\s+\w+\s*=|(?:if|for|while)\s*\(|return\s+)[\x20-\x7e]*?;)(?=\s)/);return m&&/[\u0c00-\u0c7f]/.test(line.slice(m[1].length))?m[1]:null};
 for(const line of lines){
  if(/^\s*```(?:[\w+-]+)?\s*$/.test(line)){if(fenced){pushCode();fenced=false}else{pushPara();pushCode();fenced=true}continue}
  if(fenced){code.push(line);continue}
  if(!line.trim()){pushPara();pushCode();continue}
  if(/^\d+\.\s+[\x20-\x7e]+$/.test(line.trim())){pushPara();pushCode();out.push({kind:"heading",text:line});continue}
  if(standalone(line)){pushPara();code.push(line);continue}
  pushCode();
  const first=lead(line);if(first){pushPara();out.push({kind:"code",text:first});const rest=line.slice(first.length).trimStart();if(rest)para.push(rest)}else para.push(line);
 }
 pushPara();pushCode();return out;
}
function mentorTokens(source,text){
 const items=new Set(["$env:JAVA_HOME","$env:Path","$env:","-ErrorAction","SilentlyContinue","Get-Command","Get-ChildItem","New-Item","Set-Location","Test-Path","-ItemType","-Force","-Path","where.exe","java -version","javac -version","-classpath","-cp","-d","System.out.println","System.out.printf","String[] args","Integer.MAX_VALUE","Double.NaN","Double.isFinite(latitude)","Double.isFinite(value)","Double.isNaN","Double.POSITIVE_INFINITY","Double.NEGATIVE_INFINITY","NumberFormatException","NullPointerException","ClassNotFoundException","ArithmeticException","ArrayIndexOutOfBoundsException","AssertionError","Integer.parseInt","Integer.toString","Math.addExact","counts.length","counts[i]","result[0]","result[1]","%.2f","%n","Ctrl+Shift+N","Ctrl+Alt+L","Ctrl+/","Alt+Enter"]);
 for(const line of String(source||"").split("\n")){
  const t=line.trim().replace(/\s+\/\/.*$/,"").trim();
  if(t.length>=4&&t.length<=220&&/^(?:\$env:|Get-Command\b|New-Item\b|Set-Location\b|Get-ChildItem\b|Test-Path\b|where\.exe\b|java(?:c|p)?\s+-|(?:public|private)\s+|System\.out\.|(?:int|long|double|float|byte|short|boolean|char|String|Integer)(?:\[\])?\s+\w+\s*=|(?:for|while|if)\s*\(|return\s+|check\()/.test(t)){
   items.add(t);if(t.endsWith("{"))items.add(t.slice(0,-1).trim());if(t.endsWith(";"))items.add(t.slice(0,-1).trim());
  }
 }
 // Explicit inline code markers for future narration; source matches and known technical tokens are supplementary.
 return [...items].filter(t=>text.includes(t)).sort((a,b)=>b.length-a.length);
}
function appendMentorText(target,text,tokens){
 const pattern=/(?:`([^`\n]+)`)/g;let pos=0;
 const appendPlain=value=>{let i=0;while(i<value.length){let hit=null,at=value.length;for(const t of tokens){const k=value.indexOf(t,i);if(k<0||k>at)continue;const a=value[k-1]||"",b=value[k+t.length]||"";if((/[\w$]/.test(t[0])&&/[\w$]/.test(a))||(/[\w$]/.test(t.at(-1))&&/[\w$]/.test(b)))continue;if(k<at||!hit){at=k;hit=t}}if(!hit){target.append(document.createTextNode(value.slice(i)));break}if(at>i)target.append(document.createTextNode(value.slice(i,at)));const code=document.createElement("code");code.className="mentorInline";code.textContent=hit;target.append(code);i=at+hit.length}};
 for(const match of text.matchAll(pattern)){appendPlain(text.slice(pos,match.index));const code=document.createElement("code");code.className="mentorInline";code.textContent=match[1];target.append(code);pos=match.index+match[0].length}
 appendPlain(text.slice(pos));
}
function renderMentorNarration(target,text,source=""){
 const tokens=mentorTokens(source,text);target.className="mentorNarration";
 for(const part of mentorParts(text)){
  if(part.kind==="code"){const pre=document.createElement("pre"),code=document.createElement("code");pre.className="mentorCodeBlock";code.textContent=part.text;pre.append(code);target.append(pre)}
  else if(part.kind==="heading"){const h=document.createElement("h4");h.className="mentorSubheading";h.textContent=part.text;target.append(h)}
  else{const p=document.createElement("p");appendMentorText(p,part.text,tokens);target.append(p)}
 }
}
window.ATSJ_MENTOR_RENDER={parts:mentorParts,render:renderMentorNarration};
})();
