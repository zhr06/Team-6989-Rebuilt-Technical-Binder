import "./viewer.js";
import "./annotation.js";

const viewer = document.getElementById("viewer");
if (!viewer) throw new Error("No #viewer element found");

// ── Scroll hints ────────────────────────────────────────────
const scrollPane = document.querySelector(".scroll-pane");
const main = document.querySelector(".notebook-main");
const snapTargets = [
  ...document.querySelectorAll(".notebook-title-page, .notebook-toc, .notebook-section"),
];

const prevBtn = document.createElement("button");
prevBtn.className = "scroll-hint scroll-hint--prev";
prevBtn.setAttribute("aria-label", "Previous section");

const nextBtn = document.createElement("button");
nextBtn.className = "scroll-hint scroll-hint--next";
nextBtn.setAttribute("aria-label", "Next section");

main.appendChild(prevBtn);
main.appendChild(nextBtn);

function currentIndex() {
  const mid = scrollPane.scrollTop + scrollPane.clientHeight / 2;
  let best = 0;
  let bestDist = Infinity;
  snapTargets.forEach((el, i) => {
    const dist = Math.abs(el.offsetTop + el.offsetHeight / 2 - mid);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  return best;
}

function scrollToIndex(i) {
  const el = snapTargets[i];
  if (!el) return;
  scrollPane.scrollTo({ top: el.offsetTop, behavior: "smooth" });
}

function updateHints() {
  const i = currentIndex();
  const atEnd = i === snapTargets.length - 1;
  prevBtn.hidden = i === 0;
  // On the last page the "next" chevron turns into a "back to top" button so
  // there is always a way out (on phones the "previous" chevron is hidden).
  nextBtn.classList.toggle("scroll-hint--top", atEnd);
  nextBtn.setAttribute("aria-label", atEnd ? "Back to top" : "Next section");
  nextBtn.title = atEnd ? "Back to top" : "";
  prevBtn.onclick = () => scrollToIndex(i - 1);
  nextBtn.onclick = () => scrollToIndex(atEnd ? 0 : i + 1);
}

scrollPane.addEventListener("scroll", updateHints, { passive: true });
updateHints();
