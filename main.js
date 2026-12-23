const input=document.querySelector("#q");
if(input){
 const rows=[...document.querySelectorAll("[data-category]")],tabs=[...document.querySelectorAll("[data-tab]")],status=document.querySelector(".status");
 const topics=[...document.querySelectorAll("[data-topic]")];
 const norm=s=>s.normalize("NFC").toLowerCase().replace(/\s+/g,"");
 const titles=rows.map(a=>norm(a.innerText+" "+a.dataset.key));
 const params=new URLSearchParams(location.search);
 let filter=tabs.some(t=>t.dataset.tab===params.get("tag"))?params.get("tag"):"전체";
 input.value=params.get("q")||"";
 function refresh(change){
  tabs.forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.tab===filter)));
  const words=input.value.trim().split(/\s+/).map(norm);let n=0;
  rows.forEach((a,i)=>{a.hidden=!(filter==="전체"||a.dataset.category===filter)||!words.every(w=>titles[i].includes(w));if(!a.hidden)n++});
  topics.forEach(p=>p.hidden=filter!=="전체"&&p.dataset.topic!==filter);
  const reading=document.querySelector(".read-in");
  if(reading)reading.hidden=Boolean(input.value.trim());
  const special=document.querySelector(".legal-feature");
  if(special)special.hidden=Boolean(input.value.trim())||!["전체","고지의무 연재"].includes(filter);
  const empty=topics.length&&!input.value.trim()?(filter==="전체"?"아직 공개한 일기가 없습니다.":filter+"에 아직 공개한 글이 없습니다."):"일치하는 글이 없습니다. 다른 단어로 검색하거나 전체 글을 확인해 보세요.";
  status.textContent=n?"글 "+n+"편":empty;
  if(change&&location.protocol!=="file:"){const url=new URL(location);url.search="";if(input.value)url.searchParams.set("q",input.value);if(filter!=="전체")url.searchParams.set("tag",filter);history.replaceState(null,"",url)}
 }
 tabs.forEach(t=>t.onclick=()=>{filter=t.dataset.tab;refresh(true)});
 input.addEventListener("input",()=>refresh(true));refresh(false);if(location.hash==="#q")input.focus({preventScroll:true});
}
