/* ============================================================
   Exp 3 — Specialty Shots · STATIC SHOT
   Each card links to one YouTube clip and opens it on YouTube
   (new tab) when clicked. Edit the YT_ID* constants below.
   Caption types:
     - normal : model + (with/without camera movement term "term" in prompt)
     - preset : model + (preset: <preset> )       ← e.g. Higgsfield
   Flags:
     - without: true  → caption reads "without" (red) instead of "with"
     - fail: true     → red FAIL marker after the caption
   ============================================================ */

const YT_ID1 = "LMSqtS6aXc0";   // CSV noStatic
const YT_ID2 = "PwjL-y6co3Q";  // 
const YT_ID3 = "4R8jiVrfzb0";   // Higgsfield DoP
const YT_ID4 = "9Nbuo3-3lI0";   // Kling2.6
const YT_ID5 = "uMeHFqoQKDI";   // Veo 3.1
const YT_ID6 = "mwsLq4wIghA";   // Seedance 1.5
const YT_ID7 = "6bZpZAg_XJU";   // Minimax Hailuo 2.3

const videos = [
  { title: "CSV HandheldWord",  model: "Cinematic Studio Video_V1.5",  term: "handheld", with: true, id: YT_ID1 },
  { title: "CSV HandheldModel",  model: "Cinematic Studio Video_V1.5",  preset: "handheld Model",  id: YT_ID2 },
  { title: "Higgsfield DoP HandheldModelOnly",  model: "Higgsfield DoP_",   preset: "handheld Model", id: YT_ID3 },
  { title: "Kling2 6 HandheldWord", model: "Kling2.6_General Model", term: "handheld",      id: YT_ID4 },

  { title: "Veo 3 1 handheld",  model: "Veo 3.1 _General Model",   term: "handheld",fail: true,   id: YT_ID5 },
  { title: "Seedance1 5 handheld",   model: "Seedance 1.5 _General Model",  term: "handheld", id: YT_ID6 },
  { title: "Minimax Hailuo2 3 handheld", model: "Minimax Hailuo 2.3 _General Model", term: "handheld",  id: YT_ID7 },
];

const grid = document.getElementById("grid");

videos.forEach((v) => {
  const card = document.createElement("article");
  card.className = "vcard";

  const watchUrl = `https://www.youtube.com/watch?v=${v.id}`;
  const thumbUrl = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
  const failMark = v.fail ? ` <span class="failmark">FAIL</span>` : ``;

  // build the caption: preset style vs camera-movement-term style
  let caption;
  if (v.preset) {
    caption = `${v.model} (preset: ${v.preset} )${failMark}`;
  } else {
    const word = v.without ? "without" : "with";
    caption =
      `${v.model}(<span class="redhint">${word}</span> camera movement term ` +
      `"<span class="term">${v.term}</span>" in prompt )${failMark}`;
  }

  card.innerHTML = `
    <a class="vthumb" href="${watchUrl}" target="_blank" rel="noopener"
       style="background-image:url('${thumbUrl}');background-size:cover;background-position:center;"
       aria-label="Open on YouTube: ${v.title}">
      <div class="vbar">
        <span class="vavatar">k</span>
        <span class="vtitle">${v.title}</span>
      </div>
      <span class="vchannel">kayAI</span>
      <span class="vplay" aria-hidden="true"></span>
    </a>
    <p class="vcap">${caption}</p>
  `;

  grid.appendChild(card);
});