// Original video-based study lessons, organized by CS0-004 objective.
const visualLessons = [{
  id: "soar",
  title: "SOAR explained: a complete email investigation",
  objective: "1.5",
  domain: "Security Operations",
  duration: "3 min",
  source: "soar-explained.mp4",
  poster: "",
  description: "Follow a SOC analyst and a robot assistant through a suspicious-email investigation: checking evidence, coordinating approved tools, quarantining confirmed threats and reviewing the response.",
  takeaways: ["Orchestration connects tools; automation handles repetitive approved steps.","SIEM correlates alerts and logs; EDR provides endpoint telemetry and approved response actions.","SOAR follows playbooks and escalation rules; an analyst verifies results and approves high-impact actions when required."]
}, {
  id: "brute-force",
  title: "SOC: Brute-Force Investigation",
  objective: "1.2",
  domain: "Security Operations",
  duration: "1 min",
  source: "videos/soc-brute-force-investigation.mp4",
  poster: "videos/brute-force-poster.jpg",
  description: "Explore how a security analyst investigates suspicious authentication activity and distinguishes an alert from a confirmed incident.",
  takeaways: [
    "Repeated failed sign-ins can signal a brute-force attempt, but failures alone do not prove compromise.",
    "Check the account, source address, timestamps, normal activity and any successful sign-ins.",
    "Correlate identity logs and other evidence; escalate and contain confirmed threats according to the incident response playbook."
  ]
}];

const visualSupplemental=[["1.1","Log collection and retention in Sentinel","Microsoft Developer","https://www.youtube.com/watch?v=xu7UIRJ7tBw&t=687s","Start at 11:27 for retention, then 29:11 for data connectors and ingestion. Compare the source, central receiver and archive."],["1.3","Packet analysis: Wireshark 101","SharkFest / Wireshark","https://www.youtube.com/watch?v=rWHWOat5_Xg","Watch a packet capture walkthrough; practice identifying the source, destination and protocol."],["1.4","MITRE ATT&CK framework","MITRE Corporation","https://www.youtube.com/watch?v=Yxv1suJYMI8","Understand the relationship between adversary behavior and detection. Also matches objective 3.1."],["1.6","AI assistance in SOC investigations","Microsoft Learn","https://learn.microsoft.com/en-us/shows/microsoft-sentinel-defender-xdr-virtual-ninja-training/security-copilot-for-soc-analysts-boosting-efficiency-and-expertise-with-security-copilot-in-microsoft-defender-xdr","Watch the vendor demonstration of AI-assisted investigation, then consider why analyst validation matters."],["2.1","Asset inventory and scan context","Tenable Product Education","https://www.youtube.com/watch?v=p8ToC99fZ64","See how a vulnerability-management tool groups hosts, cloud resources and applications."],["2.2","Explore vulnerability findings","Tenable Product Education","https://www.youtube.com/watch?v=YRG9bJdTKYA","Practice reading a finding, affected asset and evidence. Do not confuse one vendor's interface with the exam requirements."],["2.3","Cloud vulnerability prioritization","Microsoft Learn","https://learn.microsoft.com/en-us/shows/mdc-in-the-field/vulnerability-management","Start at 6:53 for the demonstration of findings and attack-path context."],["3.1","Attack framework overview","MITRE Corporation","https://www.youtube.com/watch?v=Yxv1suJYMI8","Map observed activity to a technique; treat attribution as a separate question."],["3.2","Manage incident response","Microsoft Learn","https://learn.microsoft.com/en-us/shows/exam-readiness-zone/preparing-for-sc-200-manage-incident-response/","Vendor-specific incident response demonstration, not CySA+ exam content. Compare detection, analysis, containment and recovery."],["4.2","Sentinel incident investigation and reporting","Microsoft Developer","https://www.youtube.com/watch?v=xu7UIRJ7tBw&t=3784s","Watch from 1:03:04 for incident investigation, then 1:11:41 for incident actions and tasks. Think about what evidence an analyst would document."]];
function visualIsWatched(id) {
  return Array.isArray(state.visualWatched) && state.visualWatched.includes(id);
}

function visualUpdateProgress(id, watched) {
  const current = Array.isArray(state.visualWatched) ? state.visualWatched : [];
  state.visualWatched = watched ? [...new Set([...current, id])] : current.filter(x=>x!==id);
  save();
  const button = main.querySelector('[data-visual-toggle="'+id+'"]');
  if (button) {
    button.textContent = watched ? "✓ Watched — undo" : "Mark as watched";
    button.setAttribute("aria-pressed", String(watched));
  }
  const count = main.querySelector("#visual-count");
  if (count) count.textContent = visualLessons.filter(l=>visualIsWatched(l.id)).length+" / "+visualLessons.length+" watched";
}

function visualConcepts() {
  main.innerHTML = head("VIDEO LIBRARY · CS0-004 V4", "Video Lessons · Visual Concepts", "Watch actual animated investigations with narration first, review key clues, then practice the matching objective.")
  + '<div class="card"><h3>Make your own animated study videos</h3><p>65 detailed production prompts with full topic-specific scenes, dialogue, keywords, practical examples and mini PBQs. Copy each one into your video tool or download all of them.</p><a href="video-prompts.html" style="display:inline-block;padding:10px 14px;border-radius:9px;background:#50d1b8;color:#10252b;font-weight:700;text-decoration:none">Open Video Prompt Library →</a></div>'
  + '<div class="visual-library-head"><span class="eyebrow">DOMAIN 1 · SECURITY OPERATIONS</span><span id="visual-count" role="status" class="pill">'+visualLessons.filter(l=>visualIsWatched(l.id)).length+' / '+visualLessons.length+' watched</span></div>'
  + visualLessons.map(l=>'<article id="search-video-'+esc(l.id)+'" class="card visual-lesson"><div class="visual-video-frame"><video controls playsinline preload="metadata" '+(l.poster?'poster="'+esc(l.poster)+'"':'')+' aria-label="'+esc(l.title)+'" data-visual-video="'+esc(l.id)+'"><source src="'+esc(l.source)+'" type="video/mp4">Your browser does not support video playback. <a href="'+esc(l.source)+'">Open the MP4</a>.</video></div><div class="visual-lesson-info"><span class="eyebrow">OBJECTIVE '+esc(l.objective)+' · '+esc(l.domain.toUpperCase())+'</span><h2>'+esc(l.title)+'</h2><span class="pill">'+esc(l.duration)+' · Animated case study</span><p>'+esc(l.description)+'</p><h3>Key takeaways</h3><ul class="visual-takeaways">'+l.takeaways.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul><div class="actions"><button class="primary" data-start="'+esc(l.objective)+'">Practice objective '+esc(l.objective)+'</button><button data-lesson="'+esc(l.objective)+'">Read lesson</button><button data-visual-toggle="'+esc(l.id)+'" aria-pressed="'+visualIsWatched(l.id)+'">'+(visualIsWatched(l.id)?"✓ Watched — undo":"Mark as watched")+'</button></div><p class="visual-fallback"><a href="'+esc(l.source)+'">Open video separately</a></p></div></article>').join("");
  main.innerHTML += '<section style="margin-top:24px"><h2>More video walkthroughs by exam objective</h2><p>Free linked videos on the original publisher’s site, not copied course material. These are supplementary demonstrations, not a complete exam course. More original videos can be added over time.</p><div class="grid">'+visualSupplemental.map((x,i)=>'<article id="search-video-extra-'+i+'" class="card"><span class="eyebrow">OBJECTIVE '+esc(x[0])+' · '+esc(x[2])+'</span><h3>'+esc(x[1])+'</h3><p>'+esc(x[4])+'</p><div class="actions"><a class="button" target="_blank" rel="noopener noreferrer" href="'+esc(x[3])+'">▶ Watch original video</a><button data-lesson="'+esc(x[0])+'">Study objective</button></div></article>').join("")+'</div></section>';
  main.querySelectorAll("[data-visual-video]").forEach(video=>video.addEventListener("ended",()=>visualUpdateProgress(video.dataset.visualVideo,true)));
}

document.addEventListener("click", e=>{
  const button = e.target.closest("[data-visual-toggle]");
  if (!button) return;
  const id = button.dataset.visualToggle;
  if (visualLessons.some(l=>l.id===id)) visualUpdateProgress(id,!visualIsWatched(id));
});
