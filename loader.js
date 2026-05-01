/* =========================================================
   PIPELINE-PROJECT — BIRD LOADER
   Drop this file next to index.html and add:
   <script src="loader.js"></script>  as the FIRST script in <body>
   Also add  <link rel="stylesheet" href="loader.css">  in <head>
========================================================= */
(function () {

  /* 1 ── Inject the overlay HTML ─────────────────────────── */
  const overlay = document.createElement('div');
  overlay.id = 'hs-loader';
  overlay.innerHTML = `
    <div id="hs-loader-inner">
      <div id="hs-logo-wrap">

        <svg id="hs-bird" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"
             width="180" height="180" style="display:block;overflow:visible;">

          <style>
            .bs { fill:none; stroke:#fff; stroke-linecap:round; stroke-linejoin:round; }

            #b-body {
              stroke-width:3.5;
              stroke-dasharray:620; stroke-dashoffset:620;
              animation: bs-draw 2s ease 0.2s forwards;
            }
            #b-beak {
              stroke-width:3;
              stroke-dasharray:90; stroke-dashoffset:90;
              animation: bs-draw 0.5s ease 1.9s forwards;
            }
            #b-eye {
              stroke-width:3;
              stroke-dasharray:155; stroke-dashoffset:155;
              animation: bs-draw 0.7s ease 1.1s forwards;
            }
            #b-iris-l {
              stroke-width:2.5;
              stroke-dasharray:65; stroke-dashoffset:65;
              animation: bs-draw 0.4s ease 2.0s forwards;
            }
            #b-iris-r {
              stroke-width:2.5;
              stroke-dasharray:65; stroke-dashoffset:65;
              animation: bs-draw 0.4s ease 2.15s forwards;
            }
            #b-dot {
              opacity:0;
              transform-origin:72px 125px;
              animation: bs-pop 0.25s ease 2.35s forwards;
            }
            #b-hey {
              opacity:0;
              animation: bs-fade 0.4s ease 2.5s forwards;
            }

            @keyframes bs-draw { to { stroke-dashoffset:0; } }
            @keyframes bs-pop  {
              from { opacity:0; transform:scale(0); }
              to   { opacity:1; transform:scale(1); }
            }
            @keyframes bs-fade { to { opacity:1; } }
          </style>

          <text id="b-hey" x="90" y="45"
                font-family="Georgia,serif" font-size="14"
                fill="white" font-style="italic">HEY</text>

          <!-- body -->
          <path id="b-body" class="bs"
            d="M155,115
               C155,148 130,168 100,168
               C70,168 45,148 45,115
               C45,82 70,62 100,62
               C130,62 155,82 155,115Z"/>

          <!-- beak -->
          <path id="b-beak" class="bs" d="M150,108 L172,116 L150,124"/>

          <!-- eye ring -->
          <circle id="b-eye" class="bs" cx="95" cy="110" r="24"/>

          <!-- iris curves -->
          <path id="b-iris-l" class="bs" d="M92,94 C84,100 84,120 92,126"/>
          <path id="b-iris-r" class="bs" d="M92,94 C104,100 104,120 92,126"/>

          <!-- small cheek dot -->
          <circle id="b-dot" cx="72" cy="125" r="3" fill="white"/>

        </svg>

      </div>

      <div id="hs-tagline">
        <span id="hs-tag-text"></span><span id="hs-cursor">_</span>
      </div>
      <div id="hs-progress-wrap">
        <div id="hs-progress-bar"></div>
      </div>
    </div>
  `;
  document.body.insertBefore(overlay, document.body.firstChild);

  /* 2 ── Lock scroll while loader is visible ──────────────── */
  document.documentElement.style.overflow = 'hidden';

  /* 3 ── Typewriter for tagline ───────────────────────────── */
  const tagText = 'PIPELINE INTELLIGENCE.';
  const tagEl   = document.getElementById('hs-tag-text');
  let charIndex  = 0;

  function typeNext() {
    if (charIndex < tagText.length) {
      tagEl.textContent += tagText[charIndex++];
      setTimeout(typeNext, 55);
    }
  }
  setTimeout(typeNext, 700);

  /* 4 ── Progress bar ─────────────────────────────────────── */
  const bar = document.getElementById('hs-progress-bar');
  let pct   = 0;

  const tick = setInterval(() => {
    pct = Math.min(pct + (Math.random() * 3.5 + 0.5), 100);
    bar.style.width = pct + '%';
    if (pct >= 100) {
      clearInterval(tick);
      startExit();
    }
  }, 30);

  /* 5 ── Exit: fly to navbar logo ─────────────────────────── */
  function startExit() {
  const inner = document.getElementById('hs-loader-inner');

  // Fade out inner content
  inner.style.transition = 'opacity 0.6s ease';
  inner.style.opacity = '0';

  // Optional: fade tagline + progress faster
  ['hs-tagline','hs-progress-wrap'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.style.transition = 'opacity 0.3s ease';
      el.style.opacity = '0';
    }
  });

  // Fade out whole overlay
  setTimeout(() => {
    overlay.style.transition = 'opacity 0.6s ease';
    overlay.style.opacity = '0';

    setTimeout(() => {
      overlay.remove();
      document.documentElement.style.overflow = '';
    }, 600);
  }, 200);
}
})(); 