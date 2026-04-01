const ASSET_BASE = "https://templates.iqonic.design/streamit-dist/frontend/html/assets/images";

const heroSlides = [
  {
    title: "Arrival",
    background: `${ASSET_BASE}/media/arrival.webp`,
    thumb: `${ASSET_BASE}/media/arrival.webp`,
    rating: "4.0",
    badge: "PG",
    duration: "2hr : 15m",
    year: "May 2025",
    description:
      "Arrival is a science fiction film directed by Denis Villeneuve, following linguist Dr. Louise Banks as she deciphers an alien language while the world edges toward panic.",
    trailer: "https://www.youtube.com/watch?v=spGSAeqxVUc"
  },
  {
    title: "Rabbit",
    background: `${ASSET_BASE}/media/rabbit.webp`,
    thumb: `${ASSET_BASE}/media/rabbit.webp`,
    rating: "8.0",
    badge: "NC-17",
    duration: "2hr : 30m",
    year: "Dec 2018",
    description:
      "A haunted psychological thriller that leans into unsettling Australian landscapes, grief, and buried memory with a polished prestige-horror look.",
    trailer: "https://www.youtube.com/watch?v=spGSAeqxVUc"
  },
  {
    title: "Chosfies",
    background: `${ASSET_BASE}/media/chosfies.webp`,
    thumb: `${ASSET_BASE}/media/chosfies.webp`,
    rating: "3.5",
    badge: "NC-17",
    duration: "2hr : 6m",
    year: "May 2025",
    description:
      "A glossy action-adventure fantasy built around dangerous quests, high-energy spectacle, and an animated world designed for blockbuster scale.",
    trailer: "https://www.youtube.com/watch?v=spGSAeqxVUc"
  },
  {
    title: "Fast & Furious",
    background: `${ASSET_BASE}/media/fast-furious.webp`,
    thumb: `${ASSET_BASE}/media/fast-furious.webp`,
    rating: "5.0",
    badge: "PG",
    duration: "2hr : 45m",
    year: "Oct 2025",
    description:
      "An end-of-the-world action pitch with oversized vehicles, scorched landscapes, and relentless speed-forward momentum from the first frame.",
    trailer: "https://www.youtube.com/watch?v=spGSAeqxVUc"
  }
];

const topTen = [
  { title: "Game of Hero", image: `${ASSET_BASE}/media/gameofhero-portrait.webp` },
  { title: "Rabbit", image: `${ASSET_BASE}/media/rabbit-portrait.webp` },
  { title: "Chosfies", image: `${ASSET_BASE}/media/chosfies-portrait.webp` },
  { title: "Dinoosaur", image: `${ASSET_BASE}/media/dinoosaur-portrait.webp` },
  { title: "Krishna", image: `${ASSET_BASE}/media/krishna-portrait.webp` },
  { title: "Venom", image: `${ASSET_BASE}/media/venom-portrait.webp` },
  { title: "The Hunter", image: `${ASSET_BASE}/media/the-hunter-portrait.webp` },
  { title: "Kali", image: `${ASSET_BASE}/media/kali-portrait.webp` },
  { title: "Jumanji", image: `${ASSET_BASE}/media/jumanji-portrait.webp` },
  { title: "Migration", image: `${ASSET_BASE}/media/migration-portrait.webp` }
];

const rows = {
  popular: [
    movie("Rabbit", "Action", "English", `${ASSET_BASE}/media/rabbit-portrait.webp`),
    movie("Migration", "Action", "English", `${ASSET_BASE}/media/migration-portrait.webp`),
    movie("War for the Planet", "Action", "English", `${ASSET_BASE}/media/war-for-the-planet-portrait.webp`),
    movie("The Hunter", "Action", "English", `${ASSET_BASE}/media/the-hunter-portrait.webp`),
    movie("Chosfies", "Action", "English", `${ASSET_BASE}/media/chosfies-portrait.webp`),
    movie("Venom", "Action", "English", `${ASSET_BASE}/media/venom-portrait.webp`),
    movie("Dinoosaur", "Action", "English", `${ASSET_BASE}/media/dinoosaur-portrait.webp`)
  ],
  upcoming: [
    movie("ariivaal", "Action", "English", `${ASSET_BASE}/media/the-first-of-us-portrait.webp`),
    movie("The Co-noueriing", "Action", "English", `${ASSET_BASE}/media/the-co-noueriing-portrait.webp`),
    movie("Giirek", "Action", "English", `${ASSET_BASE}/media/giirek-portrait.webp`),
    movie("Another Danger", "Action", "English", `${ASSET_BASE}/media/another-danger-portrait.webp`),
    movie("Kung fu Panda", "Action", "English", `${ASSET_BASE}/media/kung-fu-panda-portrait.webp`),
    movie("John Wick", "Action", "English", `${ASSET_BASE}/media/john-wick-portrait.webp`),
    movie("Spiderman", "Action", "English", `${ASSET_BASE}/media/spiderman-portrait.webp`)
  ],
  latest: [
    movie("Deadpool", "Action", "", `${ASSET_BASE}/media/deadpool.webp`, true),
    movie("The Hunter", "Action", "", `${ASSET_BASE}/media/the-hunter.webp`, true),
    movie("Game of Hero", "Action", "", `${ASSET_BASE}/media/gameofhero.webp`, true),
    movie("ariivaal", "Action", "", `${ASSET_BASE}/media/the-first-of-us.webp`, true),
    movie("Rabbit", "Action", "", `${ASSET_BASE}/media/rabbit.webp`, true),
    movie("Migration", "Action", "", `${ASSET_BASE}/media/migration.webp`, true),
    movie("Chosfies", "Action", "", `${ASSET_BASE}/media/chosfies.webp`, true)
  ],
  recommended: [
    movie("Pirates of Dayones", "Action", "English", `${ASSET_BASE}/media/pirates-ofdayones-orignal.webp`),
    movie("The Hunter", "Action", "English", `${ASSET_BASE}/media/the-hunter-portrait.webp`),
    movie("Lost in Space", "Action", "English", `${ASSET_BASE}/media/lost-in-space-portrait.webp`),
    movie("Castle Rock", "Action", "English", `${ASSET_BASE}/media/castle-rock-portrait.webp`),
    movie("Breaking Bad", "Action", "English", `${ASSET_BASE}/media/breaking-bad-portrait.webp`),
    movie("Assassin's Creed", "Action", "English", `${ASSET_BASE}/media/assassins-creed-portrait.webp`),
    movie("Vikings", "Action", "English", `${ASSET_BASE}/media/vikings-portrait.webp`)
  ]
};

const heroSlidesRoot = document.getElementById("hero-slides");
const heroTitle = document.getElementById("hero-title");
const heroMeta = document.getElementById("hero-meta");
const heroDescription = document.getElementById("hero-description");
const heroPlay = document.getElementById("hero-play");
const heroTrailer = document.getElementById("hero-trailer");
const heroThumbs = document.getElementById("hero-thumbs");
const topTenGrid = document.getElementById("top-ten-grid");
const toast = document.getElementById("toast");
const newsletterForm = document.getElementById("newsletter-form");

let activeSlide = 0;
let rotationTimer = null;
let toastTimer = null;

renderHeroSlides();
renderHeroThumbs();
setActiveSlide(0);
renderTopTen();
renderRow("popular-grid", rows.popular);
renderRow("upcoming-grid", rows.upcoming);
renderRow("latest-grid", rows.latest, true);
renderRow("recommended-grid", rows.recommended);

document.getElementById("hero-prev").addEventListener("click", () => stepSlide(-1));
document.getElementById("hero-next").addEventListener("click", () => stepSlide(1));

document.querySelectorAll(".rail-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    const rail = document.getElementById(button.dataset.target);
    const direction = Number(button.dataset.direction);
    rail.scrollBy({ left: rail.clientWidth * 0.8 * direction, behavior: "smooth" });
  });
});

document.addEventListener("click", (event) => {
  const watchlistButton = event.target.closest("[data-watchlist]");
  if (watchlistButton) {
    event.preventDefault();
    showToast(`${watchlistButton.dataset.watchlist} added to watchlist`);
    return;
  }

  const playButton = event.target.closest("[data-hero-target]");
  if (playButton) {
    event.preventDefault();
    const index = Number(playButton.dataset.heroTarget);
    if (!Number.isNaN(index)) {
      setActiveSlide(index);
      document.getElementById("hero").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  newsletterForm.reset();
  showToast("Newsletter subscription request captured");
});

document.getElementById("current-year").textContent = new Date().getFullYear();
startRotation();

function movie(title, genre, language, image, landscape = false) {
  return { title, genre, language, image, landscape };
}

function renderHeroSlides() {
  heroSlidesRoot.innerHTML = heroSlides.map((slide, index) => `
    <div class="hero-slide${index === 0 ? " is-active" : ""}" data-slide-index="${index}">
      <div class="hero-slide-bg" style="background-image: url('${slide.background}')"></div>
    </div>
  `).join("");
}

function renderHeroThumbs() {
  heroThumbs.innerHTML = heroSlides.map((slide, index) => `
    <button type="button" class="hero-thumb${index === 0 ? " is-active" : ""}" data-thumb-index="${index}">
      <div class="grid grid-cols-[88px_minmax(0,1fr)] gap-3">
        <img src="${slide.thumb}" alt="${slide.title}">
        <div class="min-w-0 py-1">
          <p class="truncate text-xs font-semibold uppercase tracking-[0.26em] text-white/45">Feature ${String(index + 1).padStart(2, "0")}</p>
          <h3 class="mt-2 truncate text-lg font-bold text-white">${slide.title}</h3>
          <p class="mt-2 text-sm text-white/55">${slide.year}</p>
        </div>
      </div>
    </button>
  `).join("");

  heroThumbs.querySelectorAll("[data-thumb-index]").forEach((button) => {
    button.addEventListener("click", () => {
      setActiveSlide(Number(button.dataset.thumbIndex));
      startRotation();
    });
  });
}

function setActiveSlide(index) {
  activeSlide = (index + heroSlides.length) % heroSlides.length;

  heroSlidesRoot.querySelectorAll("[data-slide-index]").forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === activeSlide);
  });

  heroThumbs.querySelectorAll("[data-thumb-index]").forEach((thumb, thumbIndex) => {
    thumb.classList.toggle("is-active", thumbIndex === activeSlide);
  });

  const slide = heroSlides[activeSlide];
  heroTitle.textContent = slide.title;
  heroDescription.textContent = slide.description;
  heroPlay.href = "#top-ten";
  heroTrailer.href = slide.trailer;
  heroMeta.innerHTML = `
    <span class="hero-meta-chip">
      <span class="hero-rating-stars">${starIcons()}</span>
      <span>${slide.rating}</span>
      <span class="inline-flex items-center rounded bg-white/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]">IMDb</span>
    </span>
    <span class="hero-meta-chip rounded-full border border-white/10 bg-white/5 px-3 py-1">${slide.badge}</span>
    <span class="hero-meta-chip">${clockIcon()}<span>${slide.duration}</span></span>
    <span class="hero-meta-chip">${calendarIcon()}<span>${slide.year}</span></span>
  `;
}

function stepSlide(direction) {
  setActiveSlide(activeSlide + direction);
  startRotation();
}

function startRotation() {
  window.clearInterval(rotationTimer);
  rotationTimer = window.setInterval(() => setActiveSlide(activeSlide + 1), 7000);
}

function renderTopTen() {
  topTenGrid.innerHTML = topTen.map((item, index) => `
    <article class="rank-card">
      <button type="button" class="rank-card-image-wrap w-full text-left" data-hero-target="${index % heroSlides.length}">
        <img src="${item.image}" alt="${item.title}">
        <span class="rank-number">${index + 1}</span>
        <div class="media-card-overlay">
          <h3 class="text-xl font-bold text-white">${item.title}</h3>
        </div>
      </button>
    </article>
  `).join("");
}

function renderRow(targetId, items, landscape = false) {
  document.getElementById(targetId).innerHTML = items.map((item) => cardTemplate(item, landscape)).join("");
}

function cardTemplate(item, forceLandscape) {
  const landscape = forceLandscape || item.landscape;
  return `
    <article class="media-card${landscape ? " landscape" : ""}">
      <div class="media-card-image-wrap">
        <img src="${item.image}" alt="${item.title}">
        <div class="card-hover-panel">
          <span class="genre-tag">${item.genre}</span>
          <div class="mt-4">
            <h3 class="text-xl font-bold text-white">${item.title}</h3>
            ${item.language ? `<p class="mt-1 text-sm text-white/65">${languageIcon()} <span class="ml-1">${item.language}</span></p>` : ""}
          </div>
          <div class="card-actions">
            <button type="button" class="watchlist-button" data-watchlist="${item.title}" aria-label="Add ${item.title} to watchlist">${plusIcon()}</button>
            <a href="#hero" class="play-now-link">${playIcon()}<span>Play Now</span></a>
          </div>
        </div>
      </div>
    </article>
  `;
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.remove("opacity-0", "translate-y-4");
  toast.classList.add("opacity-100", "translate-y-0");
  toastTimer = window.setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-4");
    toast.classList.remove("opacity-100", "translate-y-0");
  }, 2200);
}

function starIcons() {
  return new Array(5).fill(starIcon()).join("");
}

function starIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.9 5.88 6.48.94-4.69 4.57 1.11 6.46L12 17.3 6.2 20.35l1.11-6.46L2.62 9.32l6.48-.94L12 2.5Z"/></svg>`;
}

function playIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12l10-6-10-6Z"/></svg>`;
}

function plusIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5h2v14h-2zM5 11h14v2H5z"/></svg>`;
}

function clockIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-4 w-4 fill-current"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 11.59 3.3 3.3-1.4 1.41L11 14V7h2Z"/></svg>`;
}

function calendarIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-4 w-4 fill-current"><path d="M7 2h2v2h6V2h2v2h3v18H4V4h3V2Zm11 8H6v10h12V10Z"/></svg>`;
}

function languageIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" class="inline h-4 w-4 fill-current"><path d="M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2Zm6.93 9h-3.05a15.8 15.8 0 0 0-1.24-5.03A8.03 8.03 0 0 1 18.93 11ZM12 4.07c.93 1.34 1.86 3.71 2.17 6.93H9.83C10.14 7.78 11.07 5.41 12 4.07ZM4 13h3.05a15.8 15.8 0 0 0 1.24 5.03A8.03 8.03 0 0 1 4 13Zm3.05-2H4a8.03 8.03 0 0 1 4.29-5.03A15.8 15.8 0 0 0 7.05 11ZM12 19.93c-.93-1.34-1.86-3.71-2.17-6.93h4.34c-.31 3.22-1.24 5.59-2.17 6.93ZM15.95 13h3.05a8.03 8.03 0 0 1-4.29 5.03A15.8 15.8 0 0 0 15.95 13Z"/></svg>`;
}
