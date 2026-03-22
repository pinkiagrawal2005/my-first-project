// ── 1. LOCOMOTIVE SCROLL ─────────────────────────────────────────────────────
window.addEventListener("load", function () {
  const scroll = new LocomotiveScroll();
  firstPageAnim();
  circleChaptaKaro();
});


// ── 2. HERO TEXT REVEAL ───────────────────────────────────────────────────────
function firstPageAnim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: -30,
    opacity: 0,
    duration: 1.5,
    ease: "expo.inOut"
  })
  .to(".boundingelem", {
    y: 0,
    ease: "expo.inOut",
    duration: 2.0,
    stagger: 0.2
  })
  .from("#herofooter", {
    y: 30,
    opacity: 0,
    duration: 1.5,
    ease: "expo.inOut"
  }, "-=1");
}


// ── 3. CURSOR SQUISH FOLLOWER ─────────────────────────────────────────────────
function circleChaptaKaro() {
  var xscale = 1;
  var yscale = 1;
  var xprev = 0;
  var yprev = 0;
  var timeout;

  window.addEventListener("mousemove", function (e) {
    clearTimeout(timeout);

    xscale = gsap.utils.clamp(0.8, 1.2, e.clientX - xprev);
    yscale = gsap.utils.clamp(0.8, 1.2, e.clientY - yprev);
    xprev = e.clientX;
    yprev = e.clientY;

    document.querySelector("#minicircle").style.transform =
      `translate(${e.clientX}px, ${e.clientY}px) scale(${xscale}, ${yscale})`;

    timeout = setTimeout(function () {
      document.querySelector("#minicircle").style.transform =
        `translate(${e.clientX}px, ${e.clientY}px) scale(1,1)`;
    }, 100);
  });
}


// ── 4. PROJECT HOVER — ONLY ONE IMAGE VISIBLE AT A TIME ──────────────────────
// Collect ALL images once
var allImgs = document.querySelectorAll(".elem img");

// Helper — instantly hides ALL images, killing any running animations
function hideAllImages() {
  allImgs.forEach(function (img) {
    gsap.killTweensOf(img);   // stop any in-progress fade
    gsap.set(img, { opacity: 0 }); // snap to hidden immediately — no delay
  });
}

document.querySelectorAll(".elem").forEach(function (elem) {
  var img = elem.querySelector("img");
  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mouseenter", function () {
    hideAllImages();          // kill & hide every other image first
    gsap.to(img, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.out"
    });
  });

  elem.addEventListener("mousemove", function (e) {
    var rect = elem.getBoundingClientRect();
    var relY = e.clientY - rect.top;

    diffrot = e.clientX - rotate;
    rotate = e.clientX;

    gsap.to(img, {
      left: e.clientX - rect.left,
      top: relY,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.8),
      duration: 0.5,
      ease: "power2.out"
    });
  });

  elem.addEventListener("mouseleave", function () {
    gsap.killTweensOf(img);   // stop any in-progress animation on this image
    gsap.to(img, {
      opacity: 0,
      duration: 0.2,          // fast fade out
      ease: "power2.in"
    });
  });
});