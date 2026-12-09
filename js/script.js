const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Project gallery: filtering, slide controls, dots and image lightbox.
const track = document.querySelector(".project-track");
const allSlides = [...document.querySelectorAll(".project-slide")];
const dotsWrap = document.querySelector(".gallery-dots");
const currentLabel = document.querySelector(".current-slide");
const prev = document.querySelector(".gallery-prev");
const next = document.querySelector(".gallery-next");
const filterButtons = [...document.querySelectorAll(".filter-btn")];
let visibleSlides = [...allSlides];
let activeIndex = 0;
let autoTimer;

function renderGallery() {
  allSlides.forEach(slide => slide.hidden = !visibleSlides.includes(slide));
  const slideWidth = visibleSlides[0]?.getBoundingClientRect().width || 0;
  const gap = parseFloat(getComputedStyle(track).gap) || 0;
  track.style.transform = `translateX(-${activeIndex * (slideWidth + gap)}px)`;
  dotsWrap.innerHTML = "";
  visibleSlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show project ${index + 1}`);
    dot.classList.toggle("active", index === activeIndex);
    dot.addEventListener("click", () => { activeIndex = index; renderGallery(); restartAuto(); });
    dotsWrap.append(dot);
  });
  currentLabel.textContent = String(activeIndex + 1).padStart(2, "0");
  document.querySelector(".gallery-count").lastChild.textContent = ` / ${String(visibleSlides.length).padStart(2,"0")}`;
}
function move(delta) {
  if (!visibleSlides.length) return;
  activeIndex = (activeIndex + delta + visibleSlides.length) % visibleSlides.length;
  renderGallery();
}
prev?.addEventListener("click", () => { move(-1); restartAuto(); });
next?.addEventListener("click", () => { move(1); restartAuto(); });
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(b => b.classList.toggle("active", b === button));
  const filter = button.dataset.filter;
  visibleSlides = allSlides.filter(slide => filter === "all" || slide.dataset.category === filter);
  activeIndex = 0;
  renderGallery();
  restartAuto();
}));
function restartAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => move(1), 1500);
}
window.addEventListener("resize", renderGallery);
renderGallery();
restartAuto();

// Lightbox preview for the currently visible project images.
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("p");
function openLightbox(index) {
  activeIndex = index;
  const slide = visibleSlides[activeIndex];
  if (!slide) return;
  lightboxImage.src = slide.querySelector("img").src;
  lightboxImage.alt = slide.querySelector("img").alt;
  lightboxCaption.textContent = slide.dataset.title + " — sample image";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}
allSlides.forEach(slide => slide.addEventListener("click", () => {
  const index = visibleSlides.indexOf(slide);
  if (index >= 0) openLightbox(index);
}));
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => openLightbox((activeIndex - 1 + visibleSlides.length) % visibleSlides.length));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => openLightbox((activeIndex + 1) % visibleSlides.length));
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") lightbox.querySelector(".lightbox-prev").click();
  if (e.key === "ArrowRight") lightbox.querySelector(".lightbox-next").click();
});

// Static enquiry form: opens WhatsApp with a pre-filled message; no server submission.
document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const fields = [
    "Hello Uphumane Constructions, I would like to request a quote.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Email: ${data.get("email") || "Not provided"}`,
    `Service: ${data.get("service")}`,
    `Project location: ${data.get("location") || "Not provided"}`,
    `Project details: ${data.get("message") || "Not provided"}`
  ];
  window.open(`https://wa.me/27783261260?text=${encodeURIComponent(fields.join("\n"))}`, "_blank", "noopener");
});
