// Interlinkz Variant 1 animation layer (approved plan, Design 01).
// Desktop only. Content is fully visible without this file; animation adds motion only.
// ScrollTrigger from tweens set immediateRender: false, so nothing is
// pre-hidden: elements sit fully visible until their animation moment.
(function () {
  if (!window.gsap) return;
  if (!window.matchMedia("(min-width: 1021px)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  // D1 frame sequence: the giant ghost Z in the hero assembles piece by piece.
  var pieces = document.querySelectorAll(".seq-z .zp");
  if (pieces.length === 3) {
    var tl = gsap.timeline({ delay: 0.15 });
    tl.from(pieces[0], { y: -46, opacity: 0, duration: 0.55, ease: "power2.out" })
      .from(pieces[1], { x: 52, opacity: 0, duration: 0.55, ease: "power2.out" }, "-=0.2")
      .from(pieces[2], { y: 46, opacity: 0, duration: 0.55, ease: "power2.out" }, "-=0.2");
  }
  // D1: the process line draws itself segment by segment as the row
  // scrolls into view, then the nodes run their light sequence.
  var chain = document.querySelector(".linkchain");
  var lines = document.querySelectorAll(".linkchain .lc-line");
  if (chain && lines.length) {
    gsap.from(lines, { scaleX: 0, transformOrigin: "left center", duration: 0.5, stagger: 0.18, ease: "power2.out", immediateRender: false,
      scrollTrigger: { trigger: chain, start: "top 85%", once: true } });
  }
  // D1: the home services arrive in a short stagger.
  var svc = document.querySelectorAll(".home-services .ed-col");
  if (svc.length) {
    gsap.from(svc, { y: 26, opacity: 0, duration: 0.5, stagger: 0.12, ease: "power2.out", immediateRender: false,
      scrollTrigger: { trigger: ".home-services", start: "top 85%", once: true } });
  }
  // The process nodes light in sequence as the row scrolls into view.
  var nodes = document.querySelectorAll(".linkchain .lc-node");
  if (nodes.length) {
    gsap.timeline({ scrollTrigger: { trigger: ".linkchain", start: "top 85%" }, repeat: -1, repeatDelay: 1.6 })
      .to(nodes, { backgroundColor: "#ffffff", duration: 0.3, stagger: 0.45 })
      .to(nodes, { backgroundColor: "#FFCC01", duration: 0.3, stagger: 0.2 }, "+=0.9");
  }
})();

// Reviews slider (homepage). Track is scrollable without JS; buttons and
// dots are added only when this runs.
(function () {
  var track = document.querySelector(".rev-track");
  if (!track) return;
  var sec = track.closest(".reviews-sec");
  if (sec) sec.classList.add("js-rev");
  var cards = track.querySelectorAll(".rev-card");
  var dotsBox = document.querySelector(".rev-dots");
  var dots = [];
  function step() {
    if (!cards.length) return track.clientWidth;
    var gap = parseFloat(getComputedStyle(track).gap) || 22;
    return cards[0].offsetWidth + gap;
  }
  function syncDots() {
    var i = Math.round(track.scrollLeft / step());
    dots.forEach(function (d, j) { d.classList.toggle("on", j === i); });
  }
  if (dotsBox) {
    cards.forEach(function (_, i) {
      var d = document.createElement("button");
      d.type = "button"; d.className = "rev-dot";
      d.setAttribute("aria-label", "Go to review " + (i + 1));
      d.addEventListener("click", function () { track.scrollTo({ left: i * step(), behavior: "smooth" }); });
      dotsBox.appendChild(d); dots.push(d);
    });
    track.addEventListener("scroll", function () { requestAnimationFrame(syncDots); }, { passive: true });
    syncDots();
  }
  var prev = document.querySelector(".rev-prev"), next = document.querySelector(".rev-next");
  if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
  if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
})();


// Homepage animation layer (2026-12-12): reveal staggers, count-up numbers,
// parallax accents. Transform and opacity only; every tween uses
// immediateRender: false, so content sits fully visible until its moment
// and stays visible with JavaScript off or the CDN blocked.
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (!document.querySelector(".home-panel")) return;
  gsap.registerPlugin(ScrollTrigger);
  var wide = window.matchMedia("(min-width: 761px)").matches;
  var rise = wide ? 30 : 18;

  // Section headings and kickers
  gsap.utils.toArray(".home-panel .sec-head, .home-panel .sec-head-c, .home-panel .kick-c, .home-panel .consult-in").forEach(function (el) {
    gsap.from(el, { y: rise, opacity: 0, duration: 0.7, ease: "power3.out", immediateRender: false,
      scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });

  // Card and tile groups stagger in
  var groups = ".demo-grid, .mini-grid, .post-grid, .ind-grid, .order-steps, .promise-list, .ed-cols, .svc4, .why10, .principles, .tools-row, .num-grid";
  gsap.utils.toArray(groups).forEach(function (grid) {
    if (!grid.children.length) return;
    gsap.from(grid.children, { y: rise, opacity: 0, duration: 0.65, stagger: 0.09, ease: "power3.out", immediateRender: false,
      scrollTrigger: { trigger: grid, start: "top 86%", once: true } });
  });

  // Reviews cards arrive with a stagger when the panel enters
  var revTrack = document.querySelector(".rev-track");
  if (revTrack) {
    gsap.from(revTrack.children, { y: rise, opacity: 0, duration: 0.65, stagger: 0.1, ease: "power3.out", immediateRender: false,
      scrollTrigger: { trigger: revTrack, start: "top 88%", once: true } });
  }

  // Honest numbers count up once
  gsap.utils.toArray(".num-val[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var obj = { v: 0 };
    gsap.to(obj, { v: target, duration: 1.4, ease: "power2.out", immediateRender: false,
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: function () { el.textContent = Math.round(obj.v) + suffix; },
      onComplete: function () { el.textContent = target + suffix; } });
  });

  // Subtle parallax accents, desktop and tablet only
  if (wide) {
    var wm = document.querySelector(".home-hero .watermark");
    if (wm) gsap.to(wm, { yPercent: 14, ease: "none",
      scrollTrigger: { trigger: ".sp-hero", start: "top top", end: "bottom top", scrub: true } });
    var zband = document.querySelector(".zband10");
    if (zband) gsap.fromTo(zband, { x: 0 }, { x: -60, ease: "none",
      scrollTrigger: { trigger: ".sp-hero", start: "top top", end: "bottom top", scrub: true } });
  }

  // FAQ height changes: refresh trigger positions after the accordion settles
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () { setTimeout(function () { ScrollTrigger.refresh(); }, 380); });
  });
})();

// Smooth scrolling (Lenis), desktop and tablet only. Phones keep native
// touch scrolling. The chat panel keeps its own scroll.
(function () {
  if (!document.querySelector(".home-panel")) return;
  if (!window.Lenis) return;
  var lenis = null, rafId = null;
  function start() {
    if (lenis) return;
    lenis = new window.Lenis({
      duration: 1.15,
      smoothWheel: true,
      prevent: function (node) { return !!(node.closest && node.closest("#ilz-panel")); }
    });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      var loop = function (time) { lenis.raf(time); rafId = requestAnimationFrame(loop); };
      rafId = requestAnimationFrame(loop);
    }
    window.__ilzLenis = lenis;
  }
  function stop() {
    if (!lenis) return;
    lenis.destroy(); lenis = null; window.__ilzLenis = null;
    if (rafId) cancelAnimationFrame(rafId);
  }
  var mq = window.matchMedia("(min-width: 761px)");
  if (mq.matches) start();
  if (mq.addEventListener) mq.addEventListener("change", function (e) { e.matches ? start() : stop(); });
  // Smooth in-page anchor jumps
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !lenis) return;
    var id = a.getAttribute("href");
    if (id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      lenis.scrollTo(id, { offset: -10 });
    }
  });
})();
