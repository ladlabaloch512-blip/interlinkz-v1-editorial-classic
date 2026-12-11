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

// Stacked-sections scroll effect (homepage, desktop and tablet only).
// Each major section pins while the next slides up over it; the covered
// section scales down slightly and dims. Phone widths keep normal flow.
// Without GSAP or JS the page is a normal, fully visible page.
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var mm = gsap.matchMedia();
  mm.add("(min-width: 761px)", function () {
    var panels = gsap.utils.toArray(".stack-panel");
    if (panels.length < 2) return;
    document.documentElement.classList.add("stack-on");
    panels.forEach(function (panel, i) {
      panel.style.zIndex = i + 1;
      var dim = document.createElement("div");
      dim.className = "stack-dim";
      panel.appendChild(dim);
      var next = panels[i + 1] || document.querySelector(".site-footer");
      if (!next) return;
      ScrollTrigger.create({
        trigger: panel,
        start: function () { return panel.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"; },
        endTrigger: next,
        end: "top top",
        pin: true,
        pinSpacing: false,
        anticipatePin: 1
      });
      gsap.fromTo(panel, { scale: 1, borderRadius: "0px" }, {
        scale: 0.94, borderRadius: "18px", ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true }
      });
      gsap.to(dim, {
        opacity: 0.38, ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true }
      });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    return function () { document.documentElement.classList.remove("stack-on"); };
  });
})();
