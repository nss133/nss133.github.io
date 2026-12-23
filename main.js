const menu=document.querySelector(".menu"), links=document.querySelector(".navlinks");
function toggle(open){links.classList.toggle("open",open);menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"메뉴 닫기":"메뉴 열기")}
menu.onclick=()=>toggle(!links.classList.contains("open"));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&links.classList.contains("open")){toggle(false);menu.focus()}});
document.addEventListener("click",e=>{if(!e.target.closest("nav")) toggle(false)});
const input=document.querySelector("#q");
if(input){
 const rows=[...document.querySelectorAll("[data-category]")],tabs=[...document.querySelectorAll("[data-tab]")],status=document.querySelector(".status");
 const norm=s=>s.normalize("NFC").toLowerCase().replace(/\s+/g,"");
 const titles=rows.map(a=>norm(a.innerText+" "+a.dataset.key));
 const params=new URLSearchParams(location.search);
 let filter=tabs.some(t=>t.dataset.tab===params.get("tag"))?params.get("tag"):"전체";
 input.value=params.get("q")||"";
 function refresh(change){
  tabs.forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.tab===filter)));
  const words=input.value.trim().split(/\s+/).map(norm);let n=0;
  rows.forEach((a,i)=>{a.hidden=!(filter==="전체"||a.dataset.category===filter)||!words.every(w=>titles[i].includes(w));if(!a.hidden)n++});
  status.textContent=n?"글 "+n+"편":"일치하는 글이 없습니다. 다른 단어로 검색하거나 전체 글을 확인해 보세요.";
  if(change&&location.protocol!=="file:"){const url=new URL(location);url.search="";if(input.value)url.searchParams.set("q",input.value);if(filter!=="전체")url.searchParams.set("tag",filter);history.replaceState(null,"",url)}
 }
 tabs.forEach(t=>t.onclick=()=>{filter=t.dataset.tab;refresh(true)});
 input.addEventListener("input",()=>refresh(true));refresh(false);if(location.hash==="#q")input.focus({preventScroll:true});
}
