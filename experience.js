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
    if (motion.matches || !pointer.matches || event.pointerType !== "mouse") return;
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
      document.querySelectorAll(".section-title, .profile-item, .skill-group, .showcase-card:not(.case-study)").forEach((element) => {
        if (!seen.has(element)) observer.observe(element);
      });
    }
    requestScrollUpdate();
  }
  document.addEventListener("portfolio:render", observeContent);
  observeContent();
})();
