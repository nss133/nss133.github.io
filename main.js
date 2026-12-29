const input=document.querySelector("#q");
if(input){
 const rows=[...document.querySelectorAll(".rows .row")],tabs=[...document.querySelectorAll("[data-tab]")],status=document.querySelector(".status");
 const sets=document.querySelector("#sets"),feature=document.querySelector(".legal-feature");
 const norm=s=>s.normalize("NFC").toLowerCase().replace(/\s+/g,"");
 const titles=rows.map(a=>norm([a.textContent,a.dataset.category,a.dataset.key,a.dataset.topics,a.dataset.search].join(" ")));
 const params=new URLSearchParams(location.search),tag=params.get("tag");
 let filter=tabs.some(t=>t.dataset.tab===tag)||rows.some(r=>r.dataset.category===tag)?tag:"전체";
 input.value=params.get("q")||"";
 function refresh(change){
  tabs.forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.tab===filter)));
  const q=input.value.trim(),words=q.split(/\s+/).map(norm);
  const grouped=sets&&filter==="연재"&&!q;
  if(sets)sets.hidden=!grouped;
  if(feature)feature.hidden=Boolean(q)||filter!=="전체";
  let n=0;
  rows.forEach((a,i)=>{
    const matches=filter==="전체"||a.dataset.category===filter||a.dataset.topics.split("|").includes(filter);
    const skip=grouped||(!q&&((sets&&a.getAttribute("href")==="about.html")||(feature&&filter==="전체"&&a.dataset.category==="고지의무 연재")));
    a.hidden=skip||!matches||!words.every(w=>titles[i].includes(w));
    if(!a.hidden)n++;
  });
  status.textContent=grouped?"연재 2개":feature&&!q&&filter==="전체"?"개별 글 "+n+"편":n?"글 "+n+"편":"일치하는 글이 없습니다. 다른 단어로 검색하거나 전체 글을 확인해 보세요.";
  if(change&&location.protocol!=="file:"){const url=new URL(location);url.search="";if(input.value)url.searchParams.set("q",input.value);if(filter!=="전체")url.searchParams.set("tag",filter);history.replaceState(null,"",url)}
 }
 tabs.forEach(t=>t.onclick=()=>{filter=t.dataset.tab;refresh(true)});
 input.addEventListener("input",()=>refresh(true));refresh(false);if(location.hash==="#q")input.focus({preventScroll:true});
}
