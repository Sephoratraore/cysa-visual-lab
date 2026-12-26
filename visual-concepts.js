// Original video-based study lessons, organized by CS0-004 objective.
const visualLessons = [{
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
  main.innerHTML = head("VIDEO LIBRARY · CS0-004 V4", "Visual Concepts", "Watch animated SOC investigations, review the key clues, then practice the matching objective.")
  + '<div class="visual-library-head"><span class="eyebrow">DOMAIN 1 · SECURITY OPERATIONS</span><span id="visual-count" role="status" class="pill">'+visualLessons.filter(l=>visualIsWatched(l.id)).length+' / '+visualLessons.length+' watched</span></div>'
  + visualLessons.map(l=>'<article class="card visual-lesson"><div class="visual-video-frame"><video controls playsinline preload="metadata" poster="'+esc(l.poster)+'" aria-label="'+esc(l.title)+'" data-visual-video="'+esc(l.id)+'"><source src="'+esc(l.source)+'" type="video/mp4">Your browser does not support video playback. <a href="'+esc(l.source)+'">Open the MP4</a>.</video></div><div class="visual-lesson-info"><span class="eyebrow">OBJECTIVE '+esc(l.objective)+' · '+esc(l.domain.toUpperCase())+'</span><h2>'+esc(l.title)+'</h2><span class="pill">'+esc(l.duration)+' · Animated case study</span><p>'+esc(l.description)+'</p><h3>Key takeaways</h3><ul class="visual-takeaways">'+l.takeaways.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul><div class="actions"><button class="primary" data-start="'+esc(l.objective)+'">Practice objective '+esc(l.objective)+'</button><button data-lesson="'+esc(l.objective)+'">Read lesson</button><button data-visual-toggle="'+esc(l.id)+'" aria-pressed="'+visualIsWatched(l.id)+'">'+(visualIsWatched(l.id)?"✓ Watched — undo":"Mark as watched")+'</button></div><p class="visual-fallback"><a href="'+esc(l.source)+'">Open video separately</a></p></div></article>').join("");
  main.querySelectorAll("[data-visual-video]").forEach(video=>video.addEventListener("ended",()=>visualUpdateProgress(video.dataset.visualVideo,true)));
}

document.addEventListener("click", e=>{
  const button = e.target.closest("[data-visual-toggle]");
  if (!button) return;
  const id = button.dataset.visualToggle;
  if (visualLessons.some(l=>l.id===id)) visualUpdateProgress(id,!visualIsWatched(id));
});
