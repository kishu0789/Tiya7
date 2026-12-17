/* Tiya Kachhadiya Portfolio — vanilla JS */
/* ------------------------------------------------------------------
   SETUP: paste your Google Apps Script "Web app" URL between the quotes.
   See README.md > "Connect the contact form to Google Sheets".
------------------------------------------------------------------- */
var ENQUIRY_ENDPOINT = '';

(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- page transitions ---------- */
  function ready() { document.body.classList.add('page-ready'); document.body.classList.remove('leaving'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  window.addEventListener('pageshow', function (e) { if (e.persisted) ready(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.target && a.target !== '_self') return;
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (url.origin !== location.origin || url.protocol.indexOf('http') !== 0 && url.protocol !== 'file:') return;
    if (url.pathname === location.pathname && url.search === location.search) return; // same-page / hash
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(function () { location.href = a.href; }, 260);
  });

  /* ---------- mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn'), nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });
  }

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal, .reveal-heading');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else { revealEls.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- 3D tilt on cards (fine pointers only) ---------- */
  if (finePointer && !reduce) {
    document.querySelectorAll('.tilt').forEach(function (el) {
      var raf = null;
      el.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = el.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = 'perspective(900px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 7).toFixed(2) + 'deg) translateZ(0)';
        });
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- parallax ---------- */
  var para = document.querySelectorAll('[data-parallax]');
  if (para.length && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight * 1.5) para.forEach(function (el) { el.style.transform = 'translateY(' + (y * parseFloat(el.dataset.parallax)).toFixed(1) + 'px)'; });
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- gold particles + cursor trail ---------- */
  if (!reduce) {
    var canvas = document.createElement('canvas');
    canvas.id = 'fx'; canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5), W = 0, H = 0, parts = [], trail = [];
    var mouse = { x: -200, y: -200, rx: -200, ry: -200 };
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(finePointer ? 70 : 28, Math.round(W / 22));
      parts = [];
      for (var i = 0; i < n; i++) parts.push(mk(true));
    }
    function mk(any) {
      return { x: Math.random() * W, y: any ? Math.random() * H : H + 10, r: Math.random() * 1.8 + 0.4,
        vy: -(Math.random() * 0.25 + 0.05), vx: (Math.random() - 0.5) * 0.12, ph: Math.random() * 6.28, sp: Math.random() * 0.02 + 0.006 };
    }
    var running = true;
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i]; p.x += p.vx; p.y += p.vy; p.ph += p.sp;
        if (p.y < -10) parts[i] = mk(false);
        var a = 0.25 + 0.4 * Math.abs(Math.sin(p.ph));
        ctx.beginPath(); ctx.fillStyle = 'rgba(236,208,138,' + a.toFixed(2) + ')';
        ctx.shadowColor = 'rgba(201,162,75,.8)'; ctx.shadowBlur = 8;
        ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      ctx.shadowBlur = 0;
      for (var j = trail.length - 1; j >= 0; j--) {
        var t = trail[j]; t.life -= 0.025;
        if (t.life <= 0) { trail.splice(j, 1); continue; }
        t.x += t.vx; t.y += t.vy;
        ctx.beginPath(); ctx.fillStyle = 'rgba(236,208,138,' + (t.life * 0.8).toFixed(2) + ')';
        ctx.arc(t.x, t.y, t.s * t.life, 0, 6.283); ctx.fill();
      }
      if (finePointer) {
        mouse.rx += (mouse.x - mouse.rx) * 0.16; mouse.ry += (mouse.y - mouse.ry) * 0.16;
        ring.style.transform = 'translate(' + mouse.rx.toFixed(1) + 'px,' + mouse.ry.toFixed(1) + 'px)';
        dot.style.transform = 'translate(' + mouse.x + 'px,' + mouse.y + 'px)';
        glow.style.transform = 'translate(' + mouse.rx.toFixed(1) + 'px,' + mouse.ry.toFixed(1) + 'px)';
      }
      requestAnimationFrame(frame);
    }
    var dot, ring, glow;
    if (finePointer) {
      root.classList.add('custom-cursor');
      ['cursor-glow', 'cursor-ring', 'cursor-dot'].forEach(function (c) {
        var d = document.createElement('div'); d.className = c; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d);
      });
      dot = document.querySelector('.cursor-dot'); ring = document.querySelector('.cursor-ring'); glow = document.querySelector('.cursor-glow');
      var last = 0;
      window.addEventListener('pointermove', function (e) {
        mouse.x = e.clientX; mouse.y = e.clientY;
        var now = performance.now();
        if (now - last > 28) {
          last = now;
          trail.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 0.6, vy: Math.random() * 0.5 + 0.1, s: Math.random() * 2.2 + 1.2, life: 1 });
          if (trail.length > 40) trail.shift();
        }
      }, { passive: true });
      document.addEventListener('pointerover', function (e) {
        ring.classList.toggle('is-hover', !!e.target.closest('a, button, .tilt, [data-cursor]'));
      });
    }
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden; if (running) requestAnimationFrame(frame);
    });
    resize(); requestAnimationFrame(frame);
  }

  /* ---------- gallery: filters + lightbox ---------- */
  var gallery = document.querySelector('.gallery');
  if (gallery) {
    var works = Array.prototype.slice.call(gallery.querySelectorAll('.work'));
    var filterBtns = document.querySelectorAll('.filter-btn');
    var status = document.getElementById('filter-status');
    function applyFilter(cat) {
      works.forEach(function (w) { w.hidden = !(cat === 'all' || w.dataset.category === cat); });
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === cat)); });
      var label = 'All categories';
      filterBtns.forEach(function (b) { if (b.dataset.filter === cat) label = b.textContent; });
      if (status) status.textContent = 'Showing: ' + label;
    }
    filterBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        applyFilter(b.dataset.filter);
        history.replaceState(null, '', b.dataset.filter === 'all' ? location.pathname : '#' + b.dataset.filter);
      });
    });
    var hash = location.hash.slice(1);
    if (hash && Array.prototype.some.call(filterBtns, function (b) { return b.dataset.filter === hash; })) applyFilter(hash);

    var lb = document.getElementById('lightbox');
    var lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
    var closeB = lb.querySelector('.lb-close'), prevB = lb.querySelector('.lb-prev'), nextB = lb.querySelector('.lb-next');
    var current = -1, opener = null;
    function visible() { return works.filter(function (w) { return !w.hidden; }); }
    function show(list, i) {
      var w = list[i], img = w.querySelector('img');
      lbImg.src = img.getAttribute('src'); lbImg.alt = img.alt;
      lbCap.textContent = w.dataset.title; current = i;
      var single = list.length < 2; prevB.hidden = nextB.hidden = single;
    }
    function open(w) {
      var list = visible(); opener = w.querySelector('.work-open');
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; show(list, list.indexOf(w)); closeB.focus();
    }
    function close() {
      lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; lbImg.removeAttribute('src');
      if (opener) opener.focus();
    }
    function step(d) { var l = visible(); if (l.length > 1) show(l, (current + d + l.length) % l.length); }
    works.forEach(function (w) { w.querySelector('.work-open').addEventListener('click', function () { open(w); }); });
    closeB.addEventListener('click', close); prevB.addEventListener('click', function () { step(-1); }); nextB.addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'Tab') {
        var f = Array.prototype.filter.call(lb.querySelectorAll('button'), function (b) { return !b.hidden; });
        var first = f[0], lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- enquiry form -> Google Sheet ---------- */
  var form = document.getElementById('enquiry-form');
  if (form) {
    var statusEl = document.getElementById('form-status'), submitBtn = document.getElementById('f-submit');
    function say(msg, cls) { statusEl.textContent = msg; statusEl.className = 'form-status full ' + (cls || ''); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); say('Please fill in all required fields correctly.', 'err'); return; }
      if (form.elements.website.value) { say('Thank you! Your enquiry has been sent.', 'ok'); form.reset(); return; } // spam trap
      if (!ENQUIRY_ENDPOINT) { say('The form is not connected to Google Sheets yet. Add the Web app URL in script.js (see README).', 'err'); return; }
      var data = new URLSearchParams(new FormData(form));
      data.delete('website');
      data.append('page', location.href);
      submitBtn.disabled = true; say('Sending…');
      fetch(ENQUIRY_ENDPOINT, { method: 'POST', mode: 'no-cors', body: data })
        .then(function () { say('Thank you! Your enquiry has been sent. I will contact you soon.', 'ok'); form.reset(); })
        .catch(function () { say('Could not send right now. Please check your internet or email tiyakachhadiya27@gmail.com.', 'err'); })
        .then(function () { submitBtn.disabled = false; });
    });
  }
})();
