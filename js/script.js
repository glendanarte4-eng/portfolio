/* ===== EDIT CONTENT HERE ===== */
const D="assets/designs/";
const DESIGNS=[
 {t:"Brand Identity Logo",c:"Logo",img:[D+"logo.jpg"],tags:["Logo","Branding","Illustration"],d:"A personal brand logo built around my name. The flowing pink script puts my identity at the center, the lavender bow adds a feminine touch, and the rounded frame holds everything together. The girl characters and paw prints show my fun, gentle and confident side."},
 {t:"Glenda Narte Logo",c:"Logo",img:[D+"logo-gn.jpg"],tags:["Logo","Monogram","Branding"],d:"A personal logo built around my initials. The bold pink GN monogram with a dark shadow sits on a soft pink circle, the flowing lavender script spells out my name, and a small star divider finishes the look. It feels elegant, feminine and easy to remember."},
 {t:"GN Monogram Merch Mockup",c:"Mockup",img:[D+"mockup.jpg"],tags:["Monogram","Mockup","Branding"],d:"My GN monogram placed on a T-shirt, a tote bag and a mug to see how the brand looks on real products. Soft pink tones keep everything elegant and consistent."},
 {t:"Glenda’s Cafe Brochure",c:"Brochure",img:[D+"brochure-outside.jpg",D+"brochure-inside.jpg"],tags:["Tri-fold","Layout","Print"],d:"A tri-fold brochure for Glenda’s Cafe in warm coffee tones. It has menu highlights, an about section and reasons to visit, decorated with coffee beans and soft stains. Shown here: the outside and the inside."},
 {t:"The Art of Being You Magazine Cover",c:"Magazine",img:[D+"magazine.jpg"],tags:["Magazine","Editorial","Typography"],d:"A Vogue-style December 2026 cover built around the line The Art of Being You. A sage green serif title and soft italic headlines sit over a calm garden photo, so the layout feels natural, quiet and editorial."},
 {t:"School Activities Poster",c:"Poster",img:[D+"poster.jpg"],tags:["Poster","Typography","Illustration"],d:"A poster for school activities with the message Be active, be better, be you. Four icons stand for learn, create, compete and serve, with bold silhouettes and orange splashes."}
];
const CISCO=[["AI Fundamentals with IBM SkillsBuild","29 Dec 2025"],["Computer Hardware Basics","28 Dec 2025"],["Create Digital Content, Communicate and Collaborate Online","31 Dec 2025"],["Creating Compelling Reports","31 Dec 2025"],["Digital Awareness","29 Dec 2025"],["English for IT 1","31 Dec 2025"],["English for IT 2","31 Dec 2025"],["IT Customer Support Basics","29 Dec 2025"],["Operating Systems Basics","28 Dec 2025"],["Operating Systems Support","28 Dec 2025"],["Using Computer and Mobile Devices","31 Dec 2025"]].map(([t,d],i)=>[t,d,"Offered by the DICT-ITU DTC Initiative through the Cisco Networking Academy program.",i,["DICT-ITU DTC","Cisco Networking Academy"]]);
const COURSERA=[["TCP/IP, Routing, and Wireless Networking","26 Dec 2026","An online course authorized by Packt and offered through Coursera.",14,["Coursera","Packt"]],["Advanced Networking Services and Routing","15 Dec 2026","An online course authorized by Packt and offered through Coursera.",15,["Coursera","Packt"]],["Networking Basics and TCP/IP Fundamentals","14 Dec 2026","An online course authorized by Packt and offered through Coursera.",16,["Coursera","Packt"]],["Analysis for Business Systems","28 Sep 2026","An online course authorized by the University of Minnesota and offered through Coursera.",11,["Coursera","University of Minnesota"]],["Foundations of Digital Marketing and E-commerce","28 Sep 2026","An online course authorized by Google and offered through Coursera.",12,["Coursera","Google"]],["Data Warehousing and Integration Part 1","28 Sep 2026","An online course authorized by Northeastern University and offered through Coursera.",13,["Coursera","Northeastern University"]]];
const CERTS=[...COURSERA,...CISCO].map(([t,d,o,i,tags])=>({t,c:"Certificate",sub:"Completed "+d,img:["assets/certs/"+i+".jpg"],tags,d:o,s:d}));
/* ============================== */

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* render */
const cats=["All",...new Set(DESIGNS.map(d=>d.c))];
$("#filters").innerHTML=cats.map((c,i)=>`<button type="button" class="f${i?"":" on"}" data-c="${c}">${c}</button>`).join("");
$("#dgrid").innerHTML=DESIGNS.map((d,i)=>`<button class="glass dz tilt rv" type="button" data-l="d" data-i="${i}" data-c="${d.c}"><img loading="lazy" src="${d.img[0]}" alt="${d.t}"><h3>${d.t}</h3><small>${d.c}</small></button>`).join("");
$("#cnote").textContent=CERTS.length+" certificates from Coursera, the DICT-ITU DTC Initiative and Cisco Networking Academy";
$("#cgrid").innerHTML=CERTS.map((c,i)=>`<button class="glass cert tilt rv" type="button" data-l="c" data-i="${i}" aria-label="Open ${c.t}"><img loading="lazy" src="${c.img[0]}" alt="Certificate: ${c.t}"><h3>${c.t}</h3><small>${c.s}</small></button>`).join("");

/* filter */
$("#filters").addEventListener("click",e=>{const b=e.target.closest(".f");if(!b)return;
 $$("#filters .f").forEach(x=>x.classList.toggle("on",x===b));
 $$(".dz").forEach(x=>x.classList.toggle("hide",b.dataset.c!=="All"&&x.dataset.c!==b.dataset.c))});

/* certificate filter by provider */
$("#cfilters").innerHTML=[["All",""],["Cisco Networking Academy","Cisco Networking Academy"],["Coursera","Coursera"]].map(([n,k],i)=>`<button type="button" class="f${i?"":" on"}" data-k="${k}" aria-pressed="${!i}">${n} (${CERTS.filter(c=>!k||c.tags.includes(k)).length})</button>`).join("");
$("#cfilters").addEventListener("click",e=>{const b=e.target.closest(".f");if(!b)return;
 $$("#cfilters .f").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});
 $$(".cert").forEach(x=>x.hidden=!!b.dataset.k&&!CERTS[x.dataset.i].tags.includes(b.dataset.k))});

/* modal (designs + certificates) */
const md=$("#md");let list=[],cur=0;
function show(i){cur=(i+list.length)%list.length;const it=list[cur];
 $("#mi").innerHTML=it.img.map(s=>`<img src="${s}" alt="${it.t}">`).join("");
 $("#ms").textContent=it.sub||it.c;$("#mh").textContent=it.t;$("#mp").textContent=it.d;
 $("#mg").innerHTML=it.tags.map(t=>`<span>${t}</span>`).join("");md.querySelector(".md").scrollTop=0}
document.addEventListener("click",e=>{const b=e.target.closest("[data-l]");
 if(b){list=b.dataset.l==="d"?DESIGNS:$$(".cert").filter(x=>!x.hidden).map(x=>CERTS[x.dataset.i]);show(b.dataset.l==="d"?+b.dataset.i:list.indexOf(CERTS[b.dataset.i]));md.showModal();return}
 if(e.target===md)md.close()});
$("#x").onclick=()=>md.close();$("#pv").onclick=()=>show(cur-1);$("#nx").onclick=()=>show(cur+1);
addEventListener("keydown",e=>{if(!md.open)return;if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});

/* click effect: ripple + burst */
addEventListener("pointerdown",e=>{if(reduce)return;
 const r=document.createElement("i");r.className="rp";r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";document.body.appendChild(r);setTimeout(()=>r.remove(),900);
 const G=["♥","✦","✿","♡","✧"],C=["var(--rose)","var(--pink)","var(--mocha)","var(--latte)"];
 for(let i=0;i<9;i++){const p=document.createElement("span"),a=Math.PI*2*i/9+Math.random()*.6,d=40+Math.random()*60;
  p.className="pt";p.textContent=G[i%G.length];p.style.cssText=`left:${e.clientX-8}px;top:${e.clientY-8}px;color:${C[i%4]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-20}px;--r:${Math.random()*80-40}deg`;
  document.body.appendChild(p);setTimeout(()=>p.remove(),1000)}});

/* tilt cards */
if(matchMedia("(hover:hover)").matches&&!reduce){
 document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".tilt");if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`});
 document.addEventListener("pointerout",e=>{const c=e.target.closest&&e.target.closest(".tilt");if(c)c.style.transform=""});
 $(".hero").addEventListener("pointermove",e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--gx",e.clientX-r.left+"px");e.currentTarget.style.setProperty("--gy",e.clientY-r.top+"px")});
}

/* scroll: progress bar, parallax blobs, active nav */
const prog=$("#prog"),bl=$$(".blob");
addEventListener("scroll",()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-innerHeight||1);prog.style.transform=`scaleX(${p})`;
 if(!reduce)bl.forEach((b,i)=>b.style.translate=`0 ${-h.scrollTop*(.06+i*.03)}px`)},{passive:true});
const links=$$("nav ul a"),spy=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
links.forEach(a=>{const s=$(a.getAttribute("href"));if(s)spy.observe(s)});

/* reveal + count-up */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.1});
$$(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+"ms";io.observe(el)});
$$("[data-n]").forEach(el=>{const n=+el.dataset.n;if(reduce){el.textContent=n;return}let k=0;const t=setInterval(()=>{k++;el.textContent=k;if(k>=n)clearInterval(t)},1000/n+40)});

/* email composer: opens the visitor's email with Glenda's address, subject and greeting filled in */
const MAIL="glendanarte4@gmail.com",SU="Hello Glenda",BD="Hi Glenda,\n\n",q=encodeURIComponent,em=$("#em");
$("#eml").innerHTML=[["Gmail",`https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${q(SU)}&body=${q(BD)}`],["Outlook",`https://outlook.live.com/mail/0/deeplink/compose?to=${MAIL}&subject=${q(SU)}&body=${q(BD)}`],["Yahoo Mail",`https://compose.mail.yahoo.com/?to=${MAIL}&subject=${q(SU)}&body=${q(BD)}`],["Email app on this device",`mailto:${MAIL}?subject=${q(SU)}&body=${q(BD)}`]].map(([n,u])=>`<a class="eo" href="${u}" target="_blank" rel="noopener noreferrer">${n}<span>Compose</span></a>`).join("");
$("#mail").addEventListener("click",e=>{if(matchMedia("(pointer:coarse)").matches)return;e.preventDefault();em.showModal()});
$("#ex").onclick=()=>em.close();
$("#ec").onclick=async()=>{const b=$("#ec");try{await navigator.clipboard.writeText(MAIL);b.textContent="Copied!"}catch(e){b.textContent=MAIL}setTimeout(()=>b.textContent="Copy address",3000)};
em.addEventListener("click",e=>{if(e.target===em)em.close()});

/* theme switch with circular reveal */
const root=document.documentElement,tb=$("#theme");
const dark=()=>root.dataset.theme==="dark";
root.dataset.theme=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";
const sync=()=>{tb.setAttribute("aria-checked",dark());tb.setAttribute("aria-label",dark()?"Switch to light mode":"Switch to dark mode")};sync();
tb.onclick=()=>{
 const next=dark()?"light":"dark",apply=()=>{root.dataset.theme=next;sync()};
 if(reduce){apply();return}
 const r=tb.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 if(!document.startViewTransition){root.classList.add("swap");apply();setTimeout(()=>root.classList.remove("swap"),800);return}
 const t=document.startViewTransition(apply),rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 t.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:950,easing:"cubic-bezier(.65,0,.25,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{})};
