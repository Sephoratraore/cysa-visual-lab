/* Whole-site search. Indexes published study material only, never private notes or quiz answers. */
(()=>{
"use strict";
const field=document.getElementById("site-search-input"),panel=document.getElementById("site-search-results"),list=document.getElementById("site-search-list"),count=document.getElementById("site-search-count"),filter=document.getElementById("site-search-filter"),clear=document.getElementById("site-search-clear"),more=document.getElementById("site-search-more"),root=document.getElementById("site-search");
if(!field||!panel||!list||!count||!filter||!clear||!more||!root)return;
const norm=s=>String(s||"").toLowerCase().normalize("NFKD").replace(/[’']/g,"").replace(/[^a-z0-9.]+/g," ").replace(/\s+/g," ").trim();
const clean=s=>String(s||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
const index=[];
const add=(type,title,description,keywords,destination,rank=0)=>{index.push({type,title,description:clean(description),keywords:norm(keywords),destination,rank,titleNorm:norm(title),body:norm(description),combined:norm([type,title,description,keywords].join(" "))});};
[
["home","Dashboard","Your learning progress and exam roadmap","home progress"],
["study","Study coach","Seven-step method for each exam objective","retest study plan study checklist 10 questions"],
["topics","Topic-by-topic library","Individual explanations, analyst checks and quizzes for all exam objectives","every small bullet point individual topics subtopics detailed"],
["learn","Visual lessons","Full CS0-004 objective curriculum","learn exam lessons objectives"],
["visual","Video lessons","Animated investigations and original study video links","animation videos visual concepts"],
["mini","Beginner lessons","Plain-language visual mini-lessons and practical guides","beginner how to basics"],
["coverage","Exam checklist","All listed exam objective topic groups","scope coverage official objectives"],
["mastery","Concept mastery","Study concepts, contrast questions, PBQs and teach-back","understand concept weak topics"],
["lab","SOC simulation","Practice analyst decisions on fictional tickets","case hands on lab ticket investigation"],
["quiz","Practice quiz","Original multiple-choice questions and topic practice","question test exam MCQ practice"],
["pbq","PBQ practice","Interactive performance-based questions","pbqs performance based question"],
["review","Review mistakes","Mistake journal and guessed answers","incorrect wrong answers review retest"],
["resources","Resource library","Study resources and candidate experiences","sybex dion videos tryhackme study materials"],
["examref","Acronyms and lab equipment","Official objective reference terminology","abbreviations tools equipment vocabulary"]
].forEach(([id,title,desc,keys])=>add("Page",title,desc,keys,{kind:"page",id},5));
for(const l of lessons){
 const terms=(examCoverage[l.id]||[]).map(x=>x[1]).join(" ");
 const concepts=l.concepts.map(c=>c.join(" ")).join(" ");
 add("Lesson",l.id+" · "+l.title,l.hook,terms+" "+concepts+" "+domain(l).name,{kind:"lesson",id:l.id},7);
 add("Quiz",l.id+" · "+l.title+" practice",l.qs.length+" original questions for this objective. Start a practice set.",terms+" "+domain(l).name+" questions quiz",{kind:"quiz",id:l.id},1);
 for(const [i,g] of (examCoverage[l.id]||[]).entries())add("Checklist",g[0],g[1],l.id+" "+l.title+" "+g[2]+" "+g[3],{kind:"topic",id:l.id,i},4);
}
for(const t of individualTopics)add("Topic",t.title,"Objective "+t.obj+" · "+t.group+" · "+t.meaning,t.scenario+" "+t.action+" "+t.obj,{kind:"individual",id:t.id},13);
for(const t of mTopics)add("Concept",t.title,"Objective "+t.obj+" · "+clean(t.why),t.obj+" "+t.keywords+" "+t.action,{kind:"concept",id:t.id},12);
for(const m of starterLessons){const guide=practicalGuides[m.id];const words=[m.objective,m.title,m.analogy,JSON.stringify(m.flow),guide?JSON.stringify(guide.steps):""].join(" ");add("Lesson",m.title,"Beginner · Objective "+m.objective+" · "+m.analogy,words,{kind:"mini",id:m.id},8)}
for(const c of PBQ.catalog())add("PBQ",c.title,c.id+" · "+c.objective,c.description+" performance based question",{kind:"pbq",id:c.id},6);
for(const l of labs)add("Lab",l.title,l.id+" · "+l.desc,l.obj+" "+l.rows.flat().join(" "),{kind:"lab",id:l.id},6);
for(const v of visualLessons)add("Video",v.title,v.duration+" · "+v.description,v.objective+" "+v.takeaways.join(" "),{kind:"video",id:v.id},7);
for(const [i,v] of visualSupplemental.entries())add("Video",v[1],"Objective "+v[0]+" · "+v[2]+" · linked walkthrough",v[4],{kind:"video-extra",i},2);
for(const [i,r] of resources.entries())add("Resource",r.title,r.desc,r.tag+" "+r.source,{kind:"resource",i},6);
for(const [i,r] of reports.entries())add("Resource",r.title,r.text,"candidate pass report strategy",{kind:"report",i},2);
for(const t of (window.CYSA_DICTIONARY?.catalog()||[]))add("Dictionary",t.title,t.description,t.category+" "+t.example,{kind:"dictionary",term:t.title},15);
for(const t of acronymLessons)add("Acronym",t.id+" · "+t.full,t.meaning,t.id+" "+t.full+" "+t.compare+" "+t.scenario,{kind:"acronym",term:t.id},50);
add("Quiz","Log analysis · 10-question drill","Read fictional Windows, SIEM and identity logs. Review logging concepts, time synchronization and evidence.", "log retention ingestion audit 4625 4624 4740 NTP clock configuration integrity event viewer collector",{kind:"quiz",id:"focus-logs"},10);
add("Quiz","Vulnerability scan reports · 10-question drill","Read scan results, prioritize risks and verify remediation.","cvss epss scan report credentialed patch false positive vulnerability priority",{kind:"quiz",id:"focus-vuln"},10);
add("Quiz","Mixed practice · 10 questions","Sample a set of original questions across the curriculum.","practice questions multiple choice test",{kind:"quiz",id:"mix"},6);
add("Video","Video prompt library","65 copy-ready animated cybersecurity lesson prompts.","prompt animation video scripts",{kind:"url",url:"video-prompts.html"},7);
let visible=[],max=12;
function search(q,type=""){const query=norm(q),words=query.split(" ").filter(Boolean);if(!words.length)return [];
return index.filter(x=>(!type||x.type===type)&&words.every(w=>x.combined.includes(w))).map(x=>{const exact=x.titleNorm===query,phrase=x.titleNorm.includes(query),prefix=x.titleNorm.startsWith(query),hits=words.filter(w=>x.titleNorm.includes(w)).length,allTitle=hits===words.length;const termHead=(x.type==='Dictionary'||x.type==='Acronym')&&norm(x.title.split(' (')[0].split(' · ')[0])===query;const score=(exact?1000:0)+(termHead?(x.type==='Acronym'?1800:500):0)+(prefix?180:0)+(phrase?100:0)+(allTitle?85:0)+hits*18+(x.keywords.includes(query)?20:0)+(x.body.includes(query)?10:0)+x.rank;return {x,score}}).sort((a,b)=>b.score-a.score||a.x.title.localeCompare(b.x.title)).map(x=>x.x);}
function close({reset=false}={}){panel.hidden=true;field.setAttribute("aria-expanded","false");if(reset){field.value="";filter.value="";clear.hidden=true;list.replaceChildren();visible=[];max=12;}}
function render(){const q=field.value.trim();clear.hidden=!q;if(!q){close();return;}const matches=search(q,filter.value);visible=matches.slice(0,max);panel.hidden=false;field.setAttribute("aria-expanded","true");count.textContent=matches.length?matches.length+" match"+(matches.length===1?"":"es"):"No matches";list.replaceChildren();if(!matches.length){const empty=document.createElement("p");empty.className="site-search-empty";empty.textContent="Try a shorter word, acronym or objective number. Example: SOAR, retention, 1.1, CVSS.";list.append(empty);}
for(const [i,r] of visible.entries()){const b=document.createElement("button");b.type="button";b.className="site-search-result";b.dataset.siteResult=String(i);const badge=document.createElement("small");badge.className="site-search-kind";badge.textContent=r.type;const title=document.createElement("strong");title.textContent=r.title;const desc=document.createElement("span");desc.textContent=r.description.length>190?r.description.slice(0,187)+"…":r.description;b.append(badge,title,desc);list.append(b);}more.hidden=matches.length<=max;}
function jump(id){const target=document.getElementById(id);if(target){if(target.tagName==="DETAILS")target.open=true;target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:"start",behavior:"auto"});}else main.focus({preventScroll:true});}
function openResult(r){if(!r)return;const d=r.destination;close({reset:true});switch(d.kind){
case "page":setpage(d.id);break;
case "individual":topicOpen(d.id);break;
case "concept":mSelected=d.id;setpage("masterydetail");break;
case "lesson":selected=d.id;setpage("lesson");break;
case "mini":miniSelected=d.id;setpage("minidetail");break;
case "topic":coverageSelected=d.id;setpage("coverdetail");jump("search-topic-"+d.id+"-"+d.i);return;
case "quiz":startQuiz(d.id);break;
case "pbq":setpage("pbq");PBQ.open(d.id,main);break;
case "lab":{const i=labs.findIndex(x=>x.id===d.id);if(i>=0){activeLab=i;labStep=0;labAnswers={};setpage("lab");}break;}
case "video":setpage("visual");jump("search-video-"+d.id);return;
case "video-extra":setpage("visual");jump("search-video-extra-"+d.i);return;
case "resource":setpage("resources");jump("search-resource-"+d.i);return;
case "report":setpage("resources");jump("search-report-"+d.i);return;
case "dictionary":window.CYSA_DICTIONARY.openTerm(d.term);return;
case "acronym":setpage("examref");{const input=document.getElementById("exam-acronym-search");if(input){input.value=d.term;renderExamAcronyms(d.term);const detail=document.getElementById("acronym-"+acronymSlug(d.term));if(detail){detail.open=true;detail.scrollIntoView({block:"start",behavior:"auto"});}else input.focus();}}return;
case "url":window.location.href=d.url;return;
}main.focus({preventScroll:true});}
field.addEventListener("input",()=>{max=12;render();});field.addEventListener("focus",()=>{if(field.value.trim())render();});filter.addEventListener("change",()=>{max=12;render();});clear.addEventListener("click",()=>{close({reset:true});field.focus();});more.addEventListener("click",()=>{max+=12;render();});
list.addEventListener("click",e=>{const b=e.target.closest("[data-site-result]");if(b)openResult(visible[Number(b.dataset.siteResult)]);});
field.addEventListener("keydown",e=>{if(e.key==="Escape"){close();return;}if(e.key==="Enter"){e.preventDefault();if(!panel.hidden&&visible.length)openResult(visible[0]);else render();}if(e.key==="ArrowDown"&&!panel.hidden){e.preventDefault();list.querySelector("button")?.focus();}});
list.addEventListener("keydown",e=>{const b=e.target.closest("[data-site-result]");if(e.key==="Escape"){close();field.focus();return;}if(!b)return;const n=Number(b.dataset.siteResult);if(e.key==="ArrowDown"){e.preventDefault();list.querySelector('[data-site-result="'+Math.min(n+1,visible.length-1)+'"]')?.focus();}if(e.key==="ArrowUp"){e.preventDefault();if(n===0)field.focus();else list.querySelector('[data-site-result="'+(n-1)+'"]')?.focus();}});
document.addEventListener("click",e=>{if(!root.contains(e.target))close();});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){close();field.focus();}});
})();