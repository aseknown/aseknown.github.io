// Optional, lightweight presentation enhancements. Navigation and content
// remain native HTML, with no scroll interception or persistent render loop.
(() => {
  const architecture = document.querySelector(".architecture");
  const stage = architecture.querySelector(".architecture-stage");
  const description = document.getElementById("layerDescription");
  const controls = [...architecture.querySelectorAll(".layer-controls button")];
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  function selectLayer(layer) {
    architecture.dataset.layer = layer;
    controls.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.layer === layer));
    });
    const key = `${layer}Description`;
    document.getElementById("layerCounter").textContent = `FIG. 0${controls.findIndex(button => button.dataset.layer === layer) + 1} / 03`;
    description.dataset.i18n = `interface.${key}`;
    description.textContent = content[language].interface[key];
  }
  controls.forEach((button) => button.addEventListener("click", () => selectLayer(button.dataset.layer)));

  function resetTilt() {
    stage.style.removeProperty("--tilt-x");
    stage.style.removeProperty("--tilt-y");
  }
  stage.addEventListener("pointermove", (event) => {
    if (stage.classList.contains("is-rendered") || motion.matches || !pointer.matches || event.pointerType !== "mouse") return;
    const bounds = stage.getBoundingClientRect();
    stage.style.setProperty("--tilt-x", `${((event.clientY - bounds.top) / bounds.height - .5) * -9}deg`);
    stage.style.setProperty("--tilt-y", `${((event.clientX - bounds.left) / bounds.width - .5) * 12}deg`);
  }, { passive: true });
  stage.addEventListener("pointerleave", resetTilt);
  motion.addEventListener("change", resetTilt);
  pointer.addEventListener("change", resetTilt);

  const links = [...document.querySelectorAll(".main-nav a")];
  const sections = links.map((link) => document.querySelector(link.hash));
  const progress = document.querySelector(".reading-progress");
  const timeline = document.getElementById("experienceList");
  const gallery = document.getElementById("freelanceProjects");
  const previous = document.getElementById("galleryPrev");
  const next = document.getElementById("galleryNext");
  const count = document.getElementById("galleryCount");
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  let galleryFrame = 0;
  function updateGallery() {
    galleryFrame = 0;
    const cards = [...gallery.querySelectorAll(".showcase-card")];
    const bounds = gallery.getBoundingClientRect();
    const rtl = getComputedStyle(gallery).direction === "rtl";
    const visible = cards.flatMap((card, index) => {
      const r = card.getBoundingClientRect();
      const intersection = Math.max(0, Math.min(r.right, bounds.right) - Math.max(r.left, bounds.left));
      return intersection >= Math.min(r.width, bounds.width) * .5 ? [index] : [];
    });
    const overflow = gallery.scrollWidth - gallery.clientWidth > 4;
    const first = cards[0]?.getBoundingClientRect();
    const last = cards.at(-1)?.getBoundingClientRect();
    previous.disabled = !overflow || !first || (rtl ? first.right <= bounds.right + 3 : first.left >= bounds.left - 3);
    next.disabled = !overflow || !last || (rtl ? last.left >= bounds.left - 3 : last.right <= bounds.right + 3);
    const format = index => String(index + 1).padStart(2, "0");
    const range = visible.length > 1 ? `${format(visible[0])}–${format(visible.at(-1))}` : visible.length ? format(visible[0]) : "—";
    const label = `${range} / ${String(cards.length).padStart(2, "0")}`;
    if (count.textContent !== label) count.textContent = label;
  }
  function requestGalleryUpdate() {
    if (!galleryFrame) galleryFrame = requestAnimationFrame(updateGallery);
  }
  function advanceGallery(direction) {
    const card = gallery.querySelector(".showcase-card");
    if (!card) return;
    const style = getComputedStyle(gallery);
    const sign = style.direction === "rtl" ? -1 : 1;
    const gap = parseFloat(style.columnGap) || 0;
    gallery.scrollBy({ left: sign * direction * (card.offsetWidth + gap), behavior: motion.matches ? "instant" : "smooth" });
  }
  previous.addEventListener("click", () => advanceGallery(-1));
  next.addEventListener("click", () => advanceGallery(1));
  gallery.addEventListener("scroll", requestGalleryUpdate, { passive: true });
  window.addEventListener("resize", requestGalleryUpdate, { passive: true });
  gallery.parentElement.classList.add("gallery-enhanced");
  let frame = 0;
  function updateScroll() {
    frame = 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty("--progress", String(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0));
    const marker = Math.max(window.innerHeight * .3, 100);
    let current = -1;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= marker) current = index;
    });
    if (maxScroll > 0 && window.scrollY >= maxScroll - 2) current = links.length - 1;
    links.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (!motion.matches) {
      const bounds = timeline.getBoundingClientRect();
      timeline.style.setProperty("--timeline-progress", String(clamp((marker - bounds.top) / Math.max(1, bounds.height), 0, 1)));
      const feature = document.querySelector(".case-study-stage");
      if (feature) {
        const r = feature.getBoundingClientRect();
        feature.style.setProperty("--stage-progress", String(clamp((window.innerHeight - r.top) / (window.innerHeight + r.height), 0, 1)));
      }
    }
  }
  function requestScrollUpdate() {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  }
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  window.addEventListener("pageshow", requestScrollUpdate);

  // Elements are never hidden while awaiting an observer, so a failed script,
  // deep link, or keyboard jump cannot leave content invisible.
  const seen = new WeakSet();
  const observer = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      seen.add(entry.target);
      if (!motion.matches) entry.target.classList.add("reveal-in");
    });
  }, { threshold: .13 });
  function observeContent() {
    if (observer) {
      observer.disconnect();
      document.querySelectorAll(".section-title, .profile-item, .skill-group, .showcase-card:not(.case-study), .case-study-intro, .decision-list li, .experience-body").forEach((element) => {
        if (!seen.has(element)) observer.observe(element);
      });
    }
    gallery.scrollTo({ left: 0, behavior: "instant" });
    requestGalleryUpdate();
    requestScrollUpdate();
  }
  document.addEventListener("portfolio:render", observeContent);
  observeContent();
})();
