// Mateus Leguir — portfolio
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ano no rodapé
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Header com fundo depois de rolar
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Link ativo no menu conforme a seção visível
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));

    // Revelar elementos ao rolar
    const revealEls = document.querySelectorAll(".section-head, .film, .skill-card, .xsheet-row, .contact > *");
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      reveal.observe(el);
    });
  }

  if (reduceMotion) return;

  // "Line boil": troca a semente do ruído a ~8 fps (animação "on twos/threes")
  const noise = document.getElementById("boil-noise");
  let seed = 1;
  setInterval(() => {
    seed = (seed % 3) + 1;
    noise.setAttribute("seed", seed);
  }, 125);

  // Playhead da timeline rodando a 24 fps
  const playhead = document.querySelector(".playhead");
  const counter = document.getElementById("frame-counter");
  const bar = document.querySelector(".timeline-bar");
  const FPS = 24, TOTAL = 144; // 6 segundos de "cena"
  const start = performance.now();
  const tick = (now) => {
    const frame = Math.floor(((now - start) / 1000) * FPS) % TOTAL;
    const x = (frame / (TOTAL - 1)) * (bar.clientWidth - 2);
    playhead.style.transform = `translateX(${x}px)`;
    counter.textContent = String(frame + 1).padStart(3, "0");
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
