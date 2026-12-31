(() => {
 const $ = (s,root=document)=>root.querySelector(s);
 const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
 const roleSets = {fa:["مهندس نرم‌افزار","توسعه‌دهنده فول‌استک","توسعه‌دهنده بک‌اند","مهندس دواپس","تحلیلگر نرم‌افزار"],en:["Software Engineer","Full-Stack Developer","Backend Developer","DevOps Engineer","Software Analyst"]};
 let roles = roleSets.fa;
 let roleIndex=0, charIndex=roles[0].length, deleting=false;
 const roleEl=$("#roleText");
 function typeRole(){
  if(!roleEl)return;
  const current=roles[roleIndex];
  if(!deleting){charIndex++;roleEl.textContent=current.slice(0,charIndex);if(charIndex>=current.length){deleting=true;setTimeout(typeRole,1450);return;}}
  else{charIndex--;roleEl.textContent=current.slice(0,charIndex);if(charIndex<=0){deleting=false;roleIndex=(roleIndex+1)%roles.length;}}
  setTimeout(typeRole,deleting?42:75);
 }
 setTimeout(typeRole,1500);

 const savedTheme=localStorage.getItem("mh-theme");
 const preferred=window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";
 document.documentElement.dataset.theme=savedTheme||preferred;
 function updateThemeIcon(){ $("#themeIcon").textContent=document.documentElement.dataset.theme==="dark"?"☼":"☾"; }
 updateThemeIcon();
 $("#themeToggle").addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;localStorage.setItem("mh-theme",next);updateThemeIcon();});

 let lang=localStorage.getItem("mh-lang")||"fa";
 function applyLanguage(next){
  lang=next;roles=roleSets[next];roleIndex=0;charIndex=0;deleting=false;localStorage.setItem("mh-lang",next);
  const dict=window.PORTFOLIO_I18N[next];document.documentElement.lang=next;document.documentElement.dir=dict.dir;document.title=dict.title;
  $$("[data-i18n]").forEach(el=>{const value=el.dataset.i18n.split(".").reduce((o,k)=>o&&o[k],dict);if(value!==undefined)el.textContent=value;});
  $("#langToggle").textContent=next==="fa"?"EN":"فا";
 }
 $("#langToggle").addEventListener("click",()=>applyLanguage(lang==="fa"?"en":"fa"));
 applyLanguage(lang);

 const nav=$("#mainNav");
 $("#menuToggle").addEventListener("click",()=>nav.classList.toggle("open"));
 $$("#mainNav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
 $$(".reveal").forEach(el=>observer.observe(el));

 $("#year").textContent=new Date().getFullYear();
 const toast=$("#toast");
 $$("[data-placeholder-link]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();toast.textContent=lang==="fa"?"لینک این شبکه اجتماعی بعداً اضافه می‌شود.":"This social link will be added later.";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2300);}));
 if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("service-worker.js").catch(()=>{}));
})();