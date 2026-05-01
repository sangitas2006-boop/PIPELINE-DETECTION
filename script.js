(function () {

const canvas = document.getElementById("canvas");
if (!canvas) return;
const context = canvas.getContext("2d");
context.imageSmoothingEnabled = false;

const frameCount = 242;
const currentFrame = (index) =>
    `frames/ezgif-frame-${String(index).padStart(3, "0")}.jpg`;

const images = [];

// ==========================
// CACHED LAYOUT VALUES
// (recalculated only on resize, not every frame)
// ==========================
let cachedW = 0, cachedH = 0;
let drawX = 0, drawY = 0, drawW = 0, drawH = 0;

function updateDrawCache(img) {
    cachedW = window.innerWidth;
    cachedH = window.innerHeight;

    if (!img || !img.naturalWidth) return;

    const scale = Math.max(cachedW / img.naturalWidth, cachedH / img.naturalHeight);
    drawW = img.naturalWidth * scale;
    drawH = img.naturalHeight * scale;
    drawX = (cachedW - drawW) / 2;
    drawY = (cachedH - drawH) / 2;
}

// ==========================
// RESIZE (debounced)
// ==========================
let resizeTimer = null;

function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;

    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width  = w + "px";
    canvas.style.height = h + "px";
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const currentImg = images[currentFrameIndex];
    if (currentImg?.complete && currentImg.naturalWidth) {
        updateDrawCache(currentImg);
        drawImage(currentImg);
    }
}

function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeCanvas, 100);
}

window.addEventListener("load", resizeCanvas);
window.addEventListener("resize", onResize);

// ==========================
// PRELOAD — track loaded count
// ==========================
let loadedCount = 0;

for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.onload = () => { loadedCount++; };
    img.src = currentFrame(i);
    images.push(img);
}

// ==========================
// DRAW (uses cached values — no layout reads)
// ==========================
function drawImage(img) {
    if (!drawW || !drawH) return;
    context.clearRect(0, 0, cachedW, cachedH);
    context.drawImage(img, drawX, drawY, drawW, drawH);
}

// Initial frame
images[0].onload = () => {
    updateDrawCache(images[0]);
    drawImage(images[0]);
};

// ==========================
// ANIMATION
// ==========================
let currentFrameIndex = 0;
let isForward = true;
let animTimer = null;

const FPS = 30;
const FRAME_MS = 1000 / FPS;

function animateStep() {
    if (isForward) {
        currentFrameIndex++;
        if (currentFrameIndex >= frameCount - 1) {
            currentFrameIndex = frameCount - 1;
            isForward = false;
        }
    } else {
        currentFrameIndex--;
        if (currentFrameIndex <= 0) {
            currentFrameIndex = 0;
            isForward = true;
        }
    }

    const img = images[currentFrameIndex];
    if (img?.complete && img.naturalWidth) {
        drawImage(img);
    }

    animTimer = setTimeout(animateStep, FRAME_MS);
}

function startPingPong() {
    if (animTimer) return;
    animateStep();
}

window.addEventListener("load", () => {
    setTimeout(startPingPong, 2000);
});

})();
