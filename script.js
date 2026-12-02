const highlights = [
  "Author of Desanthiram (2023) and Co-author of Raavanan Kootam (2026).",
  "B.Sc Honours Degree in Mathematics (First Class) from Loyola College, India.",
  "Managed a $3M annual budget and payroll for a 200+ person organization with zero compliance gaps.",
  "Languages: English (C1), Danish (intermediate), Tamil (native), Sinhala (C1).",
  "Volunteered with a team of 3,000+ volunteers at Tønder Festival (August 2026).",
];

const surpriseBtn = document.getElementById("surpriseBtn");
const highlightBanner = document.getElementById("highlightBanner");
let lastIndex = -1;

surpriseBtn.addEventListener("click", () => {
  let index;
  do {
    index = Math.floor(Math.random() * highlights.length);
  } while (index === lastIndex);

  lastIndex = index;
  highlightBanner.textContent = highlights[index];
  highlightBanner.hidden = false;
});
