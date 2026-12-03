const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }, { passive: true });
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Buka menu" : "Tutup menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka menu");
      navigation.classList.remove("is-open");
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const landingHero = document.querySelector(".landing-hero");

if (landingHero && !reduceMotion) {
  let parallaxPending = false;

  const updateHeroParallax = () => {
    if (parallaxPending) return;
    parallaxPending = true;

    window.requestAnimationFrame(() => {
      const heroTop = landingHero.getBoundingClientRect().top + window.scrollY;
      const scrollWithinHero = Math.max(0, Math.min(
        window.scrollY - heroTop,
        landingHero.offsetHeight
      ));

      landingHero.style.setProperty("--hero-background-offset", `${scrollWithinHero * 0.12}px`);
      landingHero.style.setProperty("--hero-content-offset", `${scrollWithinHero * -0.06}px`);
      parallaxPending = false;
    });
  };

  window.addEventListener("scroll", updateHeroParallax, { passive: true });
  updateHeroParallax();
}

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const slides = document.querySelectorAll(".hero-slide");
const previewCard = document.querySelector(".hero-preview-card");
const previewImg = document.querySelector(".preview-thumb img");
const previewBadge = document.querySelector(".preview-badge");
const previewCount = document.querySelector(".preview-count");
const previewBars = document.querySelectorAll(".preview-bar");
const heroCaption = document.querySelector(".hero-caption");

const slideData = [
  {
    thumb: "images/hero-bullying-2.svg",
    badge: "02 · Solidaritas",
    caption: "Mengenal bullying adalah langkah pertama melindungi sesama — ruang aman dimulai dari empati kita hari ini."
  },
  {
    thumb: "images/hero-bullying-3.svg",
    badge: "03 · Ruang Aman",
    caption: "Jangan diam saat melihat teman terluka. Satu suara dan kehadiranmu bisa mengubah situasi."
  },
  {
    thumb: "images/hero-bullying-1.svg",
    badge: "01 · Kepedulian",
    caption: "Setiap orang berhak belajar dan tumbuh tanpa rasa takut. Mari bangun lingkungan yang saling menjaga."
  }
];

let activeSlide = 0;
let slideTimer = null;

function setHeroSlide(index) {
  if (!slides.length) return;
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeSlide));
  previewBars.forEach((bar, i) => bar.classList.toggle("is-active", i === activeSlide));
  if (previewCount) previewCount.textContent = `0${activeSlide + 1}/0${slides.length}`;
  if (previewImg && slideData[activeSlide]) previewImg.src = slideData[activeSlide].thumb;
  if (previewBadge && slideData[activeSlide]) previewBadge.textContent = slideData[activeSlide].badge;
  if (heroCaption && slideData[activeSlide]) heroCaption.textContent = slideData[activeSlide].caption;
}

if (slides.length && previewCard) {
  previewCard.addEventListener("click", () => {
    setHeroSlide(activeSlide + 1);
    if (slideTimer) clearInterval(slideTimer);
    if (!reduceMotion) slideTimer = setInterval(() => setHeroSlide(activeSlide + 1), 6000);
  });
  if (!reduceMotion) slideTimer = setInterval(() => setHeroSlide(activeSlide + 1), 6000);
}

