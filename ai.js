(() => {
"use strict";
const $=id=>document.getElementById(id);
const main=document.querySelector("main"), home=main.innerHTML;
const input=$("prompt-input"), send=$("send-prompt-btn"), model=$("model-select");
const feedback=$("composer-feedback"), counter=$("char-counter");
const key="folio-threads-v1";
// Visible build marker to verify the correct script is loaded.
const buildMarker=document.createElement("small");
buildMarker.textContent="Folio build 5";
buildMarker.style.cssText="position:fixed;bottom:2px;left:4px;z-index:9999;font:10px sans-serif;opacity:.65;pointer-events:none";
document.body.appendChild(buildMarker);
let threads=[], active=null, busy=false;
try { const saved=JSON.parse(localStorage.getItem(key)||"[]"); if(Array.isArray(saved)) threads=saved.filter(t=>t && typeof t.id==="string" && Array.isArray(t.messages)); } catch {}
function save(){try{localStorage.setItem(key,JSON.stringify(threads));}catch{feedback.textContent="Storage full";feedback.hidden=false;}}
function close(){ $("nav-drawer").hidden=true;$("nav-backdrop").hidden=true;$("nav-open-btn").setAttribute("aria-expanded","false"); }
function open(){ $("nav-drawer").hidden=false;$("nav-backdrop").hidden=false;$("nav-open-btn").setAttribute("aria-expanded","true"); }
function count(){counter.textContent=input.value.length.toLocaleString()+" / 4,000";}
function scroll(){window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"});}
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function renderList(){
 const list=$("thread-list");list.replaceChildren();
 const q=document.querySelector('input[type="search"]').value.toLowerCase();
 for(const t of threads.filter(t=>(t.title||"").toLowerCase().includes(q))){
  const b=el("button","text-left p-2 rounded-lg hover:bg-surface-container "+(t.id===active?"bg-primary-soft":""),t.title||"Untitled");b.type="button";b.disabled=busy;b.onclick=()=>{active=t.id;close();render();};list.append(b);
 }
 if(!list.children.length)list.append(el("p","text-label-sm text-on-surface-variant","No saved threads."));
}
function addUser(text){const s=el("section","flex flex-col items-end gap-gutter-xs");s.append(el("div","bg-primary text-on-primary rounded-2xl px-gutter-lg py-gutter-md max-w-[90%] shadow-sm whitespace-pre-wrap",text));main.append(s);}
function addAI(text, label){
 const a=el("article","bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm p-gutter-lg flex flex-col gap-gutter-lg");
 a.append(el("div","font-label text-label-lg text-primary pb-gutter-md border-b border-outline-variant","✦ "+label));
 const c=el("div","ai-content text-on-surface");
 if(text===null)c.textContent="Thinking…";
 else if(window.marked && window.DOMPurify){c.innerHTML=DOMPurify.sanitize(marked.parse(text),{USE_PROFILES:{html:true}});c.querySelectorAll("pre").forEach(p=>{const b=el("button","text-label-sm text-primary","Copy code");b.type="button";b.onclick=async()=>{try{await navigator.clipboard.writeText(p.textContent);b.textContent="Copied";}catch{b.textContent="Copy failed";}};p.after(b);});}
 else c.textContent=text;
 a.append(c);main.append(a);return c;
}
function render(){
 const t=threads.find(t=>t.id===active);
 main.replaceChildren();
 if(!t){main.innerHTML=home;bindStarters();}
 else for(const m of t.messages){if(m.role==="user")addUser(m.content);else if(m.role==="assistant")addAI(m.content,m.label||"Folio AI");}
 renderList();
}
function bindStarters(){main.querySelectorAll(".prompt-starter").forEach(b=>b.onclick=()=>{input.value=b.dataset.prompt||"";count();input.focus();});}
function fresh(){if(busy)return;active=null;input.value="";count();feedback.hidden=true;close();render();input.focus();}
// Local app identity: answer creator/model questions without an API request.
function identityReply(prompt, label){
 const q=prompt.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9\\s]/g," ").replace(/\\s+/g," ").trim();
 // Only intercept direct questions about this assistant, never general questions.
 const creator=/^(?:(?:please )?(?:who (?:are you (?:made|created|developed|built) by|(?:made|created|developed|built|designed|programmed) (?:you|this (?:app|application|assistant|ai)))|who (?:is|was) (?:your|the) (?:creator|developer|maker|founder)|whos (?:your|the) (?:creator|developer|maker)|who (?:is|was) behind (?:you|folio ai)|(?:tell me )?(?:who (?:made|created|developed|built) you)))(?: please| thanks)?$/;
 const modelQuestion=/^(?:(?:what|which) (?:ai )?model (?:are you|do you (?:use|run|run on|use for this app)|is (?:this|this app|this ai))|what (?:are you|llm are you)|which llm are you)(?: please)?$/;
 if(creator.test(q))return "Folio AI was developed by Oneil.";
 if(modelQuestion.test(q))return "I am Folio AI, developed by Oneil. The selected underlying model is "+label+".";
 return null;
}
async function submit(){
 const prompt=input.value.trim();if(!prompt||busy)return;
 if(!window.puter && !identityReply(prompt,model.options[model.selectedIndex].text)){feedback.textContent="Puter.js failed to load. Check your connection.";feedback.hidden=false;return;}
 busy=true;send.disabled=true;model.disabled=true;
 const label=model.options[model.selectedIndex].text;
 let t=threads.find(t=>t.id===active);
 if(!t){t={id:Date.now().toString(36)+"-"+Math.random().toString(36).slice(2),title:prompt.slice(0,48),messages:[]};threads.unshift(t);active=t.id;}
 const localAnswer=identityReply(prompt,label);
 const previous=t.messages.map(m=>({role:m.role,content:m.content}));
 t.messages.push({role:"user",content:prompt});
 input.value="";count();feedback.hidden=true;render();
 const box=addAI(null,label);scroll();
 try{
  if(localAnswer){t.messages.push({role:"assistant",content:localAnswer,label});save();render();return;}
  const opts={};if(model.value)opts.model=model.value;
  const res=await puter.ai.chat([{role:"system",content:"You are Folio AI, an application developed by Oneil. Only when explicitly asked about your application identity or developer, identify Folio AI and Oneil. Answer all other questions normally and helpfully. Do not claim Oneil trained the underlying model. The selected model is "+label+"."},...previous,{role:"user",content:prompt}],opts);
  const raw=res?.message?.content??res?.text??res;
  const answer=typeof raw==="string"?raw:JSON.stringify(raw,null,2);
  if(!answer)throw new Error("Empty response");
  t.messages.push({role:"assistant",content:answer,label});save();render();
 }catch(e){
  t.messages.pop();if(!t.messages.length){threads=threads.filter(x=>x!==t);active=null;}
  render();addAI("Request failed: "+(e?.message||String(e)),"Error");input.value=prompt;count();
 }finally{busy=false;send.disabled=false;model.disabled=false;renderList();scroll();input.focus();}
}
$("nav-open-btn").onclick=open;$("nav-close-btn").onclick=close;$("nav-backdrop").onclick=close;
$("new-thread-btn").onclick=fresh;$("drawer-new-thread-btn").onclick=fresh;
$("home-btn").onclick=fresh;
$("library-btn").onclick=()=>{if(busy)return;fresh();input.value="Summarize the following text: ";count();input.focus();};
document.querySelector('input[type="search"]').oninput=renderList;
$("clear-input-btn").onclick=()=>{input.value="";count();input.focus();};
$("slash-cmd-btn").onclick=()=>{input.value=(input.value+" /summarize ").trimStart().slice(0,4000);count();input.focus();};
$("context-tag-btn").onclick=()=>{input.value=(input.value+" @context ").trimStart().slice(0,4000);count();input.focus();};
$("reasoning-toggle").onclick=()=>{$("reasoning-label").textContent=$("reasoning-label").textContent==="Deep Reason"?"Fast Draft":"Deep Reason";};
input.oninput=count;send.onclick=submit;input.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();submit();}};
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
render();count();
})();