
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  // ==========================================
  // VH — CINEMATIC PORTFOLIO
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    /* ======================================
       CINEMATIC INTRO SCREEN
    ====================================== */

    .intro-screen {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      isolation: isolate;
      background:
        radial-gradient(
          circle at center,
          rgba(213,255,63,.12) 0%,
          rgba(213,255,63,.035) 24%,
          transparent 52%
        ),
        #11120f;
      color: #f2f0e9;
      opacity: 1;
      visibility: visible;
      perspective: 1200px;
      transition:
        opacity 1s ease,
        visibility 1s ease,
        transform 1.1s cubic-bezier(.76,0,.24,1);
    }

    .intro-screen.is-finished {
      opacity: 0;
      visibility: hidden;
      transform: scale(1.08);
      pointer-events: none;
    }

    .intro-grid {
      position: absolute;
      inset: 0;
      z-index: -1;
      opacity: .13;
      background-image:
        linear-gradient(rgba(242,240,233,.08) 1px, transparent 1px),
        linear-gradient(90deg, rgba(242,240,233,.08) 1px, transparent 1px);
      background-size: 75px 75px;
      mask-image: radial-gradient(ellipse at center, black, transparent 75%);
    }

    .intro-noise {
      position: absolute;
      inset: 0;
      z-index: -1;
      opacity: .045;
      pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E");
    }

    .intro-flash {
      position: absolute;
      inset: 0;
      z-index: 10;
      pointer-events: none;
      background: #d5ff3f;
      opacity: 0;
      animation: introFlash .65s ease 3.05s forwards;
    }

    @keyframes introFlash {
      0% { opacity: 0; }
      25% { opacity: .18; }
      100% { opacity: 0; }
    }

    /* ======================================
       INTRO COMPOSITION
    ====================================== */

    .intro-composition {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: min(80vw, 620px);
      aspect-ratio: 1;
      perspective: 1200px;
      transform-style: preserve-3d;
      animation: compositionEnter 1.2s ease-out .15s both;
    }

    @keyframes compositionEnter {
      0% {
        opacity: 0;
        transform: scale(.65);
      }

      100% {
        opacity: 1;
        transform: scale(1);
      }
    }

    /* ======================================
       ORBIT ANIMATIONS
    ====================================== */

    .intro-orbit {
      position: absolute;
      border: 1px solid rgba(213,255,63,.18);
      border-radius: 50%;
      pointer-events: none;
      opacity: 0;
    }

    .intro-orbit-one {
      width: 76%;
      height: 76%;
      border-style: dashed;
      animation:
        orbitAppear .8s ease .35s forwards,
        orbitRotate 9s linear infinite;
    }

    .intro-orbit-two {
      width: 100%;
      height: 100%;
      border-color: rgba(242,240,233,.15);
      animation:
        orbitAppear .8s ease .5s forwards,
        orbitRotateReverse 13s linear infinite;
    }

    .intro-orbit-three {
      width: 58%;
      height: 58%;
      border-color: rgba(213,255,63,.22);
      animation:
        orbitAppear .8s ease .65s forwards,
        orbitRotate 6s linear infinite;
    }

    .intro-orbit-one::before,
    .intro-orbit-two::before,
    .intro-orbit-two::after {
      content: "";
      position: absolute;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #d5ff3f;
      box-shadow:
        0 0 12px #d5ff3f,
        0 0 30px rgba(213,255,63,.8);
    }

    .intro-orbit-one::before {
      top: 12%;
      left: 15%;
    }

    .intro-orbit-two::before {
      top: 50%;
      right: -4px;
    }

    .intro-orbit-two::after {
      bottom: 12%;
      left: 18%;
      width: 5px;
      height: 5px;
      background: #f2f0e9;
    }

    @keyframes orbitAppear {
      to { opacity: 1; }
    }

    @keyframes orbitRotate {
      to { transform: rotate(360deg); }
    }

    @keyframes orbitRotateReverse {
      to { transform: rotate(-360deg); }
    }

    /* ======================================
       VH LOGO — 3D ROTATION
    ====================================== */

    .intro-logo {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "Space Grotesk", sans-serif;
      font-size: clamp(110px, 24vw, 260px);
      font-weight: 700;
      line-height: .8;
      letter-spacing: -.105em;
      white-space: nowrap;
      user-select: none;
      transform-style: preserve-3d;
      transform-origin: center;
      will-change: transform, opacity, filter;
      animation: vhCinematic 3.35s cubic-bezier(.16,1,.3,1) forwards;
    }

    .intro-letter {
      display: inline-block;
      opacity: 1;
      transform: none;
      filter: none;
    }

    .intro-dot {
      color: #d5ff3f;
      text-shadow:
        0 0 20px rgba(213,255,63,.7),
        0 0 65px rgba(213,255,63,.5);
    }

    @keyframes vhCinematic {
      0% {
        opacity: 0;
        transform:
          scale(3.5)
          rotateY(-75deg)
          rotateZ(-18deg)
          translateZ(250px);
        filter: blur(22px);
      }

      12% {
        opacity: 1;
        filter: blur(0);
      }

      30% {
        transform:
          scale(2.4)
          rotateY(360deg)
          rotateZ(12deg)
          translateZ(100px);
      }

      52% {
        transform:
          scale(1.65)
          rotateY(720deg)
          rotateZ(-9deg)
          translateZ(50px);
      }

      75% {
        transform:
          scale(1.12)
          rotateY(1000deg)
          rotateZ(5deg)
          translateZ(0);
      }

      100% {
        opacity: 1;
        transform:
          scale(.58)
          rotateY(1080deg)
          rotateZ(0deg)
          translateZ(-100px);
        filter: blur(0);
      }
    }

    /* ======================================
       INTRO CAPTIONS
    ====================================== */

    .intro-caption {
      margin-top: 38px;
      font-family: "DM Mono", monospace;
      font-size: clamp(9px, 1vw, 11px);
      letter-spacing: .38em;
      color: #96988d;
      text-align: center;
      opacity: 0;
      transform: translateY(12px);
      animation: captionReveal .8s ease .85s forwards;
    }

    .intro-index {
      position: absolute;
      bottom: 8%;
      left: 50%;
      transform: translateX(-50%);
      font-family: "DM Mono", monospace;
      font-size: 9px;
      letter-spacing: .2em;
      color: #65685d;
      opacity: 0;
      animation: captionReveal .8s ease 1.1s forwards;
    }

    .intro-corner {
      position: absolute;
      font-family: "DM Mono", monospace;
      font-size: 9px;
      letter-spacing: .15em;
      color: #65685d;
      opacity: 0;
      animation: captionReveal .8s ease 1.2s forwards;
    }

    .intro-corner-left {
      left: 5%;
      top: 7%;
    }

    .intro-corner-right {
      right: 5%;
      bottom: 7%;
      text-align: right;
    }

    @keyframes captionReveal {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* ======================================
       LOADING PROGRESS
    ====================================== */

    .intro-progress {
      position: relative;
      width: 180px;
      height: 2px;
      margin-top: 28px;
      overflow: hidden;
      background: #34362e;
    }

    .intro-progress span {
      display: block;
      width: 0;
      height: 100%;
      background: #d5ff3f;
      box-shadow: 0 0 15px rgba(213,255,63,.9);
      animation: introProgress 3.35s cubic-bezier(.65,0,.35,1) forwards;
    }

    @keyframes introProgress {
      to { width: 100%; }
    }

    /* ======================================
       HERO REVEAL
    ====================================== */

    .hero-heading,
    .hero-side,
    .hero-topline,
    .hero-bottom {
      opacity: 0;
      transform: translateY(35px);
    }

    body.portfolio-ready .hero-heading {
      animation: heroReveal 1.1s cubic-bezier(.16,1,.3,1) .2s forwards;
    }

    body.portfolio-ready .hero-side {
      animation: heroReveal 1.1s cubic-bezier(.16,1,.3,1) .45s forwards;
    }

    body.portfolio-ready .hero-topline {
      animation: heroReveal .9s ease .1s forwards;
    }

    body.portfolio-ready .hero-bottom {
      animation: heroReveal .9s ease .65s forwards;
    }

    @keyframes heroReveal {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* ======================================
       SCROLL REVEAL
    ====================================== */

    .js-reveal {
      opacity: 0;
      transform: translateY(55px);
      transition:
        opacity .9s ease,
        transform .9s cubic-bezier(.16,1,.3,1);
    }

    .js-reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* ======================================
       HEADER
    ====================================== */

    .site-header {
      transition:
        background .35s ease,
        box-shadow .35s ease;
    }

    .site-header.is-scrolled {
      background: rgba(17,18,15,.94);
      box-shadow: 0 8px 30px rgba(0,0,0,.2);
      backdrop-filter: blur(14px);
    }

    .main-nav a.is-active {
      color: #d5ff3f;
    }

    /* ======================================
       CUSTOM CURSOR
    ====================================== */

    body.has-custom-cursor,
    body.has-custom-cursor a,
    body.has-custom-cursor button {
      cursor: none !important;
    }

    .vh-cursor {
      position: fixed;
      top: 0;
      left: 0;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #d5ff3f;
      pointer-events: none;
      z-index: 100001;
      transform: translate(-50%, -50%);
      box-shadow: 0 0 18px rgba(213,255,63,.65);
      transition:
        width .3s ease,
        height .3s ease,
        background .3s ease,
        opacity .3s ease,
        box-shadow .3s ease;
      will-change: transform;
    }

    .vh-cursor-ring {
      position: fixed;
      top: 0;
      left: 0;
      width: 42px;
      height: 42px;
      border: 1px solid rgba(213,255,63,.7);
      border-radius: 50%;
      pointer-events: none;
      z-index: 100000;
      transform: translate(-50%, -50%);
      transition:
        width .35s cubic-bezier(.16,1,.3,1),
        height .35s cubic-bezier(.16,1,.3,1),
        border-color .3s ease,
        background .3s ease,
        box-shadow .3s ease;
      will-change: transform;
    }

    .vh-cursor.is-hovering {
      width: 9px;
      height: 9px;
      background: #ffffff;
      box-shadow:
        0 0 12px #ffffff,
        0 0 25px rgba(213,255,63,.9);
    }

    .vh-cursor-ring.is-hovering {
      width: 76px;
      height: 76px;
      border: 2px solid #d5ff3f;
      background: rgba(213,255,63,.13);
      box-shadow:
        0 0 20px rgba(213,255,63,.35),
        inset 0 0 20px rgba(213,255,63,.08);
    }

    .vh-cursor.is-hidden,
    .vh-cursor-ring.is-hidden {
      opacity: 0;
    }

    /* ======================================
       LINKS — ZOOM ONLY
    ====================================== */

    a {
      display: inline-block;
      position: relative;
      transform-origin: center;
      transition: transform .4s cubic-bezier(.16,1,.3,1);
      will-change: transform;
    }

    a:hover {
      transform: scale(1.2);
      color: inherit !important;
      text-shadow: none !important;
    }

    .main-nav a:hover {
      transform: scale(1.25) translateY(-2px);
    }

    .project a:hover {
      transform: scale(1.18);
    }

    /* ======================================
       3D PROJECT CARDS
    ====================================== */

    .project {
      position: relative;
      transform-style: preserve-3d;
      perspective: 1000px;
      will-change: transform;
      transition:
        transform .35s cubic-bezier(.2,.8,.2,1),
        box-shadow .35s ease;
    }

    .project:hover {
      transform:
        translateY(-8px)
        rotateX(var(--tilt-y, 0deg))
        rotateY(var(--tilt-x, 0deg));
      box-shadow: 0 25px 55px rgba(0,0,0,.25);
    }

    .project::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 5;
      pointer-events: none;
      opacity: 0;
      background: radial-gradient(
        circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
        rgba(213,255,63,.14),
        transparent 48%
      );
      transition: opacity .35s ease;
    }

    .project:hover::after {
      opacity: 1;
    }

    .project img {
      transition: transform .8s cubic-bezier(.2,.8,.2,1);
    }

    .project:hover img {
      transform: scale(1.055);
    }

    /* ======================================
       NEON PARTICLES
    ====================================== */

    .neon-particle {
      position: fixed;
      top: 0;
      left: 0;
      width: var(--size);
      height: var(--size);
      border-radius: 50%;
      background: #d5ff3f;
      box-shadow:
        0 0 6px #d5ff3f,
        0 0 14px #d5ff3f,
        0 0 25px rgba(213,255,63,.7);
      pointer-events: none;
      z-index: 99998;
      opacity: 1;
      transform: translate3d(var(--x), var(--y), 0);
      animation: particleExplosion var(--duration) ease-out forwards;
      will-change: transform, opacity;
    }

    @keyframes particleExplosion {
      0% {
        opacity: 1;
        transform:
          translate3d(var(--x), var(--y), 0)
          scale(1);
      }

      65% {
        opacity: .8;
      }

      100% {
        opacity: 0;
        transform:
          translate3d(
            calc(var(--x) + var(--move-x)),
            calc(var(--y) + var(--move-y)),
            0
          )
          scale(0);
      }
    }

    /* ======================================
       MOBILE
    ====================================== */

    @media (max-width: 600px) {
      .intro-composition {
        width: 88vw;
      }

      .intro-logo {
        font-size: clamp(105px, 29vw, 175px);
      }

      .intro-caption {
        margin-top: 28px;
        letter-spacing: .22em;
      }

      .intro-progress {
        width: 140px;
      }

      .intro-corner {
        font-size: 8px;
      }
    }

    @media (max-width: 700px) {
      .vh-cursor,
      .vh-cursor-ring,
      .neon-particle {
        display: none;
      }

      .project,
      .project:hover {
        transform: none;
        box-shadow: none;
      }

      .project::after {
        display: none;
      }

      a:hover {
        transform: none;
        text-shadow: none;
      }
    }

    /* ======================================
       ACCESSIBILITY
    ====================================== */

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: .01ms !important;
        animation-delay: 0ms !important;
        transition-duration: .01ms !important;
        scroll-behavior: auto !important;
      }

      .intro-screen {
        display: none !important;
      }

      .hero-heading,
      .hero-side,
      .hero-topline,
      .hero-bottom,
      .js-reveal {
        opacity: 1;
        transform: none;
      }

      .neon-particle {
        display: none !important;
      }

      a,
      a:hover {
        transform: none;
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);

  // ==========================================
  // CINEMATIC INTRO
  // ==========================================

  let introTimer = null;

  function finishIntro(intro) {
    if (!intro || intro.classList.contains("is-finished")) return;

    window.clearTimeout(introTimer);

    intro.classList.add("is-finished");
    document.body.classList.add("portfolio-ready");
    document.body.style.overflow = "";

    window.setTimeout(() => {
      intro.remove();
    }, 1200);
  }

  if (!reducedMotion) {
    const intro = document.createElement("div");

    intro.className = "intro-screen";
    intro.setAttribute("role", "status");
    intro.setAttribute("aria-label", "VH Portfolio introduction");

    intro.innerHTML = `
      <div class="intro-grid"></div>
      <div class="intro-noise"></div>

      <div class="intro-corner intro-corner-left">
        VH / 001
      </div>

      <div class="intro-composition">
        <div class="intro-orbit intro-orbit-one"></div>
        <div class="intro-orbit intro-orbit-two"></div>
        <div class="intro-orbit intro-orbit-three"></div>

        <div class="intro-logo" aria-hidden="true">
          <span class="intro-letter">V</span><span class="intro-letter">H</span><span class="intro-letter intro-dot">.</span>
        </div>
      </div>

      <div class="intro-caption">
        CREATIVE DEVELOPER PORTFOLIO / 2026
      </div>

      <div class="intro-progress">
        <span></span>
      </div>

      <div class="intro-index">
        DESIGN · CODE · CREATE
      </div>

      <div class="intro-corner intro-corner-right">
        PERSONAL PORTFOLIO<br>
        ARMENIA
      </div>

      <div class="intro-flash"></div>
    `;

    document.body.appendChild(intro);
    document.body.style.overflow = "hidden";

    introTimer = window.setTimeout(() => {
      finishIntro(intro);
    }, 3500);

    // Allow keyboard users to skip the intro.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && intro.isConnected) {
        finishIntro(intro);
      }
    }, { once: false });

  } else {
    document.body.classList.add("portfolio-ready");
  }

  // ==========================================
  // SCROLL REVEAL
  // ==========================================

  const revealElements = document.querySelectorAll(`
    .section-label,
    .about-content,
    .work-heading,
    .project,
    .skills-intro,
    .skill-group,
    .journey-column,
    .language-list,
    .contact > *
  `);

  if (!reducedMotion && "IntersectionObserver" in window) {
    revealElements.forEach((element) => {
      element.classList.add("js-reveal");
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  }

  // ==========================================
  // CUSTOM CURSOR
  // ==========================================

  if (!reducedMotion && finePointer) {
    const cursor = document.createElement("div");
    cursor.className = "vh-cursor";
    cursor.setAttribute("aria-hidden", "true");

    const cursorRing = document.createElement("div");
    cursorRing.className = "vh-cursor-ring";
    cursorRing.setAttribute("aria-hidden", "true");

    document.body.appendChild(cursorRing);
    document.body.appendChild(cursor);

    document.body.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;

    let cursorAnimationId = null;

    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;

      cursor.classList.remove("is-hidden");
      cursorRing.classList.remove("is-hidden");
    });

    function animateCursor() {
      if (document.hidden) {
        cursorAnimationId = null;
        return;
      }

      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      cursorAnimationId = requestAnimationFrame(animateCursor);
    }

    function startCursorAnimation() {
      if (cursorAnimationId === null) {
        cursorAnimationId = requestAnimationFrame(animateCursor);
      }
    }

    function stopCursorAnimation() {
      if (cursorAnimationId !== null) {
        cancelAnimationFrame(cursorAnimationId);
        cursorAnimationId = null;
      }
    }

    startCursorAnimation();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopCursorAnimation();
      } else {
        startCursorAnimation();
      }
    });

    document.addEventListener("pointerleave", () => {
      cursor.classList.add("is-hidden");
      cursorRing.classList.add("is-hidden");
    });

    document.addEventListener("pointerenter", () => {
      cursor.classList.remove("is-hidden");
      cursorRing.classList.remove("is-hidden");
    });

    const interactiveElements = document.querySelectorAll(
      "a, button, .project, input, textarea"
    );

    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", () => {
        cursor.classList.add("is-hovering");
        cursorRing.classList.add("is-hovering");
      });

      element.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-hovering");
        cursorRing.classList.remove("is-hovering");
      });
    });

    // ======================================
    // 3D PROJECT CARD TILT
    // ======================================

    const projects = document.querySelectorAll(".project");

    projects.forEach((project) => {
      project.addEventListener("mousemove", (event) => {
        const rect = project.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 7;
        const rotateX = ((centerY - y) / centerY) * 7;

        project.style.setProperty("--tilt-x", `${rotateY}deg`);
        project.style.setProperty("--tilt-y", `${rotateX}deg`);

        project.style.setProperty(
          "--mouse-x",
          `${(x / rect.width) * 100}%`
        );

        project.style.setProperty(
          "--mouse-y",
          `${(y / rect.height) * 100}%`
        );
      });

      project.addEventListener("mouseleave", () => {
        project.style.setProperty("--tilt-x", "0deg");
        project.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  // ==========================================
  // NEON PARTICLE EXPLOSION
  // ==========================================

  if (!reducedMotion && finePointer) {
    let lastParticleTime = 0;
    let activeParticles = 0;

    const maxParticles = 100;
    const particleInterval = 22;

    document.addEventListener("mousemove", (event) => {
      if (document.hidden) return;

      const now = performance.now();

      if (now - lastParticleTime < particleInterval) return;
      if (activeParticles >= maxParticles) return;

      lastParticleTime = now;

      const particleCount = 2;

      for (let i = 0; i < particleCount; i++) {
        if (activeParticles >= maxParticles) break;

        const particle = document.createElement("span");

        particle.className = "neon-particle";

        const size = Math.random() * 4 + 2;
        const moveX = (Math.random() - 0.5) * 90;
        const moveY = (Math.random() - 0.5) * 90;
        const duration = Math.random() * 450 + 450;

        particle.style.setProperty("--size", `${size}px`);
        particle.style.setProperty("--x", `${event.clientX}px`);
        particle.style.setProperty("--y", `${event.clientY}px`);
        particle.style.setProperty("--move-x", `${moveX}px`);
        particle.style.setProperty("--move-y", `${moveY}px`);
        particle.style.setProperty("--duration", `${duration}ms`);

        document.body.appendChild(particle);
        activeParticles++;

        particle.addEventListener("animationend", () => {
          particle.remove();
          activeParticles = Math.max(0, activeParticles - 1);
        }, { once: true });
      }
    });
  }

  // ==========================================
  // HEADER EFFECT
  // ==========================================

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "is-scrolled",
      window.scrollY > 40
    );
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  // ==========================================
  // SMOOTH SCROLL
  // ==========================================

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      // Preserve browser behavior for modified clicks.
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const id = link.getAttribute("href");

      if (!id || id === "#") return;

      const target = document.querySelector(id);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    });
  });

  // ==========================================
  // ACTIVE NAVIGATION
  // ==========================================

  const navLinks = document.querySelectorAll(
    '.main-nav a[href^="#"]'
  );

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            const active =
              link.getAttribute("href") === `#${entry.target.id}`;

            link.classList.toggle("is-active", active);

            if (active) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach((section) => {
      navObserver.observe(section);
    });
  }

  // ==========================================
  // INITIALIZATION
  // ==========================================

  console.log(
    "VH Portfolio — cinematic experience initialized."
  );
});
