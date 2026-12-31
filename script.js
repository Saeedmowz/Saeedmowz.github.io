// ---------- Network background (subtle node graph) ----------
(function initNetworkBg() {
  const canvas = document.getElementById("network-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.closest(".hero");
  let nodes = [];
  let width, height;

  function resize() {
    width = canvas.width = hero.offsetWidth;
    height = canvas.height = hero.offsetHeight;
    const count = Math.max(40, Math.floor((width * height) / 26000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    nodes.forEach((n) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    });

    const linkDist = 150;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < linkDist) {
          ctx.strokeStyle = `rgba(139, 143, 152, ${0.22 * (1 - dist / linkDist)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }
    nodes.forEach((n) => {
      ctx.fillStyle = "rgba(178, 182, 190, 0.55)";
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.3, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(step);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(step);
})();

// ---------- Lightbox ----------
const LIGHTBOX_DATA = {
  blackveil: [
    { src: "assets/blackveil/dashboard.jpg", caption: "BlackVeil — incident workbench (synthetic demo)" },
    { src: "assets/blackveil/investigations.png", caption: "BlackVeil — investigations (synthetic demo)" },
  ],
  argus: [
    { src: "assets/argus/dashboard-demo-alerts.png", caption: "Argus — live dashboard (demo mode)" },
    { src: "assets/argus/cli-demo-mode.png", caption: "Argus — launching demo mode" },
    { src: "assets/argus/cli-live-mode.png", caption: "Argus — launching live capture mode" },
    { src: "assets/argus/pytest-results.png", caption: "Argus — 17 passing tests" },
  ],
  sentinel: [
    { src: "assets/sentinel/headers-grader.png", caption: "Sentinel — HTTP header analysis on github.com" },
    { src: "assets/sentinel/password-auditor.png", caption: "Sentinel — password strength & breach audit" },
    { src: "assets/sentinel/hash-gen.png", caption: "Sentinel — file hash generation" },
  ],
};

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
let currentGroup = null;
let currentIndex = 0;

function openLightbox(group, index) {
  currentGroup = group;
  currentIndex = index;
  renderLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function renderLightbox() {
  const item = LIGHTBOX_DATA[currentGroup][currentIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  const multiple = LIGHTBOX_DATA[currentGroup].length > 1;
  document.getElementById("lightbox-prev").hidden = !multiple;
  document.getElementById("lightbox-next").hidden = !multiple;
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
}

function stepLightbox(delta) {
  const items = LIGHTBOX_DATA[currentGroup];
  currentIndex = (currentIndex + delta + items.length) % items.length;
  renderLightbox();
}

document.querySelectorAll("[data-lightbox]").forEach((el) => {
  el.addEventListener("click", () => {
    openLightbox(el.dataset.lightbox, parseInt(el.dataset.index, 10));
  });
});

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("is-open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

// ---------- Nav scroll state ----------
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 20);
});

// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
revealEls.forEach((el) => revealObserver.observe(el));

// ---------- Simple / Technical toggle and pipeline (per case study) ----------
document.querySelectorAll(".case-study").forEach((study) => {
  const btns = study.querySelectorAll(".toggle-btn");
  btns.forEach((btn) => btn.addEventListener("click", () => {
    btns.forEach((x) => {
      x.classList.toggle("is-active", x === btn);
      x.setAttribute("aria-selected", String(x === btn));
    });
    study.querySelectorAll("[data-view-panel]").forEach((p) => {
      p.hidden = p.dataset.viewPanel !== btn.dataset.view;
    });
  }));
  const steps = study.querySelectorAll(".pipeline-step");
  steps.forEach((step) => step.addEventListener("click", () => {
    const open = step.classList.contains("is-open");
    steps.forEach((x) => x.classList.remove("is-open"));
    if (!open) step.classList.add("is-open");
  }));
});

// ---------- Hero terminal typing effect ----------
const LINES = [
  { prompt: "saeed@security", cmd: "python -m blackveil.server", out: "Listening on http://127.0.0.1:8080" },
  { prompt: "saeed@security", cmd: "python -m argus.cli dashboard", out: "Argus dashboard running on :5000" },
  { prompt: "saeed@security", cmd: "pytest tests/ -v", out: "17 passed in 0.06s" },
  { prompt: "saeed@security", cmd: "sentinel headers github.com", out: "Score: 90/100  Grade: A" },
];

const terminalBody = document.getElementById("terminal-body");
let lineIndex = 0;

function typeLine(line, callback) {
  const row = document.createElement("div");
  const promptSpan = document.createElement("span");
  promptSpan.className = "t-prompt";
  promptSpan.textContent = line.prompt + " % ";
  const cmdSpan = document.createElement("span");
  cmdSpan.className = "t-cmd";
  const cursor = document.createElement("span");
  cursor.className = "terminal-cursor";

  row.appendChild(promptSpan);
  row.appendChild(cmdSpan);
  row.appendChild(cursor);
  terminalBody.appendChild(row);

  let charIndex = 0;
  const typeInterval = setInterval(() => {
    cmdSpan.textContent = line.cmd.slice(0, charIndex);
    charIndex++;
    if (charIndex > line.cmd.length) {
      clearInterval(typeInterval);
      cursor.remove();
      const outRow = document.createElement("div");
      outRow.className = "t-out";
      outRow.textContent = line.out;
      terminalBody.appendChild(outRow);
      const spacer = document.createElement("div");
      spacer.style.height = "8px";
      terminalBody.appendChild(spacer);
      setTimeout(callback, 900);
    }
  }, 28);
}

function runTerminalLoop() {
  typeLine(LINES[lineIndex], () => {
    lineIndex = (lineIndex + 1) % LINES.length;
    if (lineIndex === 0) {
      setTimeout(() => {
        terminalBody.innerHTML = "";
        runTerminalLoop();
      }, 1400);
    } else {
      runTerminalLoop();
    }
  });
}

if (terminalBody) {
  setTimeout(runTerminalLoop, 500);
}
