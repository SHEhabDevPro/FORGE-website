/* ============================================================
   FORGE — Shared site behavior: nav state, toasts, helpers.
============================================================ */

function money(n){ return "$" + Number(n).toLocaleString(undefined,{minimumFractionDigits: Number.isInteger(n)?0:2, maximumFractionDigits:2}); }

function initNav(activePage){
  const links = document.querySelectorAll(".nav-links a[data-page]");
  links.forEach(a => { if(a.dataset.page === activePage) a.classList.add("active"); });

  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("navLinks");
  if(toggle && nav){
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  // Auth-aware nav slot
  const slot = document.getElementById("navAuthSlot");
  if(slot){
    const u = currentUser();
    if(u){
      slot.innerHTML = `
        <a href="account.html" class="btn btn-ghost btn-sm">${u.name.split(" ")[0]}</a>
        <button id="logoutBtn" class="btn btn-primary btn-sm">Log Out</button>
      `;
      document.getElementById("logoutBtn").addEventListener("click", logout);
    } else {
      slot.innerHTML = `
        <a href="login.html" class="btn btn-ghost btn-sm">Log In</a>
        <a href="signup.html" class="btn btn-primary btn-sm">Sign Up</a>
      `;
    }
  }
}

function showToast(msg){
  let t = document.getElementById("forgeToast");
  if(!t){
    t = document.createElement("div");
    t.id = "forgeToast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

function openModal(id){ document.getElementById(id).classList.add("open"); }
function closeModal(id){ document.getElementById(id).classList.remove("open"); }

function qs(name){ return new URLSearchParams(window.location.search).get(name); }

/* Reveal-on-scroll for cards/sections */
function initReveal(){
  const els = document.querySelectorAll(".reveal");
  if(!("IntersectionObserver" in window) || els.length === 0) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.style.opacity = 1; e.target.style.transform = "translateY(0)"; io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity .6s ease, transform .6s ease";
    io.observe(el);
  });
}

/* ============================================================
   Scroll progress bar — thin ember line tracking read position
============================================================ */
function initScrollProgress(){
  const bar = document.createElement("div");
  bar.id = "scrollProgress";
  Object.assign(bar.style, {
    position:"fixed", top:"0", left:"0", height:"3px", width:"0%",
    background:"linear-gradient(90deg,#B8391F,#FF4B2B,#FFB800)",
    zIndex:"999", transition:"width .08s linear"
  });
  document.body.appendChild(bar);
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = pct + "%";
  }, { passive:true });
}

/* ============================================================
   Custom cursor — small dot + trailing ring, desktop only
============================================================ */
function initCustomCursor(){
  if(window.matchMedia("(pointer: coarse)").matches) return; // skip on touch
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot"; ring.className = "cursor-ring";
  document.body.appendChild(dot); document.body.appendChild(ring);
  let mx=0,my=0, rx=0, ry=0;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px)`;
  });
  function loop(){
    rx += (mx-rx)*0.15; ry += (my-ry)*0.15;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  }
  loop();
  document.querySelectorAll('a, button, .filter-btn, input, select').forEach(el => {
    el.addEventListener("mouseenter", () => ring.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("cursor-hover"));
  });
}

/* ============================================================
   Animated counters — count up when stat block enters view
============================================================ */
function initCounters(){
  const stats = document.querySelectorAll("[data-count]");
  if(!stats.length || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const decimals = el.dataset.count.includes(".") ? 1 : 0;
      const dur = 1400;
      const start = performance.now();
      function tick(now){
        const p = Math.min((now-start)/dur, 1);
        const eased = 1 - Math.pow(1-p, 3);
        el.textContent = (target*eased).toFixed(decimals) + suffix;
        if(p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold:0.4 });
  stats.forEach(s => io.observe(s));
}

/* ============================================================
   Tilt effect on plate cards — subtle 3D response to mouse
============================================================ */
function initTilt(){
  const cards = document.querySelectorAll(".plate-card, .article-card, .nutri-full");
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${px*6}deg) rotateX(${-py*6}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

/* ============================================================
   Particle canvas — ambient ember sparks behind hero content
============================================================ */
function initParticles(canvasId){
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const ctx = canvas.getContext("2d");
  let w,h,particles;
  function resize(){
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  function makeParticles(){
    const count = Math.floor((w*h) / 26000);
    particles = Array.from({length:count}, () => ({
      x: Math.random()*w, y: Math.random()*h,
      r: Math.random()*1.8+0.4,
      vy: -(Math.random()*0.4+0.15),
      vx: (Math.random()-0.5)*0.2,
      a: Math.random()*0.5+0.2
    }));
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if(p.y < -10){ p.y = h+10; p.x = Math.random()*w; }
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,${100+Math.random()*80|0},${40},${p.a})`;
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  resize(); makeParticles(); draw();
  window.addEventListener("resize", () => { resize(); makeParticles(); });
}

document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initScrollProgress();
  initCustomCursor();
  initCounters();
  initTilt();
});
