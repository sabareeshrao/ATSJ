(()=>{"use strict";
function mentorParts(text){
 const lines=String(text||"").split("\n"),out=[];let para=[],code=[],fenced=false,language="";
 const pushPara=()=>{if(para.length){out.push({kind:"paragraph",text:para.join("\n")});para=[]}};
 const pushCode=()=>{if(code.length){out.push({kind:"code",text:code.join("\n"),language});code=[];language=""}};
 const standalone=line=>{const t=line.trim();return !!t&&/^[\x20-\x7e]+$/.test(t)&&(/^(?:\$env:|Get-Command\b|New-Item\b|Set-Location\b|Get-ChildItem\b|Test-Path\b|where\.exe\b|java(?:c|p)?\s+-|public\s+(?:class|static)\b|private\s+static\b|System\.out\.|(?:int|long|double|float|byte|short|boolean|char|String|Integer)(?:\[\])?\s+\w+\s*=|(?:for|while|if)\s*\(|do\s*\{|return\s+|[{}]+$)/.test(t)||/^\s{2,}\S/.test(line))};
 // A leading Java statement followed by narration on the same line is displayed as a snippet.
 const lead=line=>{const m=line.match(/^((?:(?:int|long|double|float|byte|short|boolean|char|String|Integer)(?:\[\])?\s+\w+\s*=|(?:if|for|while)\s*\(|return\s+)[\x20-\x7e]*?;)(?=\s)/);return m&&/[\u0c00-\u0c7f]/.test(line.slice(m[1].length))?m[1]:null};
 for(const line of lines){
  const fence=line.match(/^\s*```([\w+-]+)?\s*$/);if(fence){if(fenced){pushCode();fenced=false;language=""}else{pushPara();pushCode();fenced=true;language=(fence[1]||"").toLowerCase()}continue}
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
// A small, text-preserving lexical highlighter. Explicit text/output fences are
// never treated as source; unlabelled legacy examples use conservative detection.
// Build DOM text nodes/spans rather than interpreting any narration as HTML.
const javaWords=new Set("abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public record return sealed short static strictfp super switch synchronized this throw throws transient try var void volatile while permits yield non-sealed".split(" "));
const literalWords=new Set(["true","false","null"]);
const shellCommands=/^(?:\$env:|\$\s+|(?:java|javac|jar|javap|make|mkdir|rm|cd|sh|bash|echo|cat|grep|find|pwd|ls|where\.exe|(?:Get|New|Set|Test|Remove|Copy|Select|Write|Join|Resolve)-[\w-]+)(?:\s|$))/m;
function mentorLanguage(text,language=""){
 if(language)return /^(?:java)$/.test(language)?"java":/^(?:bash|sh|shell|zsh|powershell|ps1|makefile)$/.test(language)?"shell":"text";
 if(/^(?:\s*(?:PASS|Exit code:|Exception in thread|\(No stdout\/stderr\))|\s*at java\.)/m.test(text))return "text";
 if(shellCommands.test(text))return "shell";
 if(/(?:[;{}()]|::|->|\b(?:public|private|static|return|class|enum|interface|int|long|boolean|double|void)\b|^\s*[A-Z][\w$]*(?:\.\w+)*(?:\s*<[^>]+>)?\s*$)/.test(text))return "java";
 return "text";
}
function mentorSyntax(text,language=""){
 const mode=mentorLanguage(text,language),out=[];let i=0;
 const add=(value,kind="")=>{if(!value)return;const prev=out.at(-1);if(prev&&prev.kind===kind)prev.text+=value;else out.push({text:value,kind});i+=value.length;};
 if(mode==="text")return [{text,kind:""}];
 while(i<text.length){
  const rest=text.slice(i);let m;
  if(mode==="java"&&(m=rest.match(/^\/\*[\s\S]*?(?:\*\/|$)|^\/\/[^\n]*/))){add(m[0],"comment");continue;}
  if(mode==="shell"&&(m=rest.match(/^#[^\n]*/))){add(m[0],"comment");continue;}
  if(mode==="java"&&(m=rest.match(/^"""[\s\S]*?(?:"""|$)/))){add(m[0],"string");continue;}
  if((m=rest.match(/^(?:"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?)/))){add(m[0],"string");continue;}
  if(mode==="shell"){
   if((m=rest.match(/^\$(?:env:)?[\w:]+|^\$\{[^}\n]*\}/))){add(m[0],"type");continue;}
   if((m=rest.match(/^--?[\w][\w-]*/))){add(m[0],"keyword");continue;}
   if((m=rest.match(/^(?:java|javac|jar|javap|make|mkdir|rm|cd|sh|bash|echo|cat|grep|find|pwd|ls|where\.exe|(?:Get|New|Set|Test|Remove|Copy|Select|Write|Join|Resolve)-[\w-]+)(?![\w.-])/))){add(m[0],"method");continue;}
  }
  if(mode==="java"&&(m=rest.match(/^@[\p{ID_Start}_$][\p{ID_Continue}.$]*/u))){add(m[0],"constant");continue;}
  if((m=rest.match(/^(?:0[xX][0-9a-fA-F_]+[lL]?|0[bB][01_]+[lL]?|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?[\d_]+)?[fFdDlL]?)/))){add(m[0],"number");continue;}
  if((m=rest.match(/^[\p{ID_Start}_$][\p{ID_Continue}$]*/u))){
    const value=m[0],after=rest.slice(value.length);
    const kind=mode==="java"?(javaWords.has(value)?"keyword":literalWords.has(value)||/^[A-Z][A-Z0-9_]*$/.test(value)&&value.length>1?"constant":/^\s*\(/.test(after)?"method":/^[A-Z]/.test(value)?"type":""):"";
    add(value,kind);continue;
  }
  if((m=rest.match(/^(?:->|::|[=!<>]=|&&|\|\||\+\+|--|[+\-*/%=&|^!~<>?:])+/))){add(m[0],"operator");continue;}
  add(String.fromCodePoint(rest.codePointAt(0)));
 }
 return out;
}
function appendSyntax(target,text,language=""){
 for(const token of mentorSyntax(text,language)){
  if(!token.kind){target.append(document.createTextNode(token.text));continue;}
  const span=document.createElement("span");span.className="mentorToken-"+token.kind;span.textContent=token.text;target.append(span);
 }
}
function appendMentorText(target,text,tokens){
 const pattern=/(?:`([^`\n]+)`)/g;let pos=0;
 const appendPlain=value=>{let i=0;while(i<value.length){let hit=null,at=value.length;for(const t of tokens){const k=value.indexOf(t,i);if(k<0||k>at)continue;const a=value[k-1]||"",b=value[k+t.length]||"";if((/[\w$]/.test(t[0])&&/[\w$]/.test(a))||(/[\w$]/.test(t.at(-1))&&/[\w$]/.test(b)))continue;if(k<at||!hit){at=k;hit=t}}if(!hit){target.append(document.createTextNode(value.slice(i)));break}if(at>i)target.append(document.createTextNode(value.slice(i,at)));const code=document.createElement("code");code.className="mentorInline";appendSyntax(code,hit);target.append(code);i=at+hit.length}};
 for(const match of text.matchAll(pattern)){appendPlain(text.slice(pos,match.index));const code=document.createElement("code");code.className="mentorInline";appendSyntax(code,match[1]);target.append(code);pos=match.index+match[0].length}
 appendPlain(text.slice(pos));
}
function renderMentorNarration(target,text,source=""){
 const tokens=mentorTokens(source,text);target.className="mentorNarration";
 for(const part of mentorParts(text)){
  if(part.kind==="code"){const pre=document.createElement("pre"),code=document.createElement("code");pre.className="mentorCodeBlock";appendSyntax(code,part.text,part.language);pre.append(code);target.append(pre)}
  else if(part.kind==="heading"){const h=document.createElement("h4");h.className="mentorSubheading";h.textContent=part.text;target.append(h)}
  else{const p=document.createElement("p");appendMentorText(p,part.text,tokens);target.append(p)}
 }
}
window.ATSJ_MENTOR_RENDER={parts:mentorParts,syntax:mentorSyntax,render:renderMentorNarration};
})();
