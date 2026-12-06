/* =========================================================
   શ્રી બાવીસ ગામ કડવા પાટીદાર સમાજ — Interactions & Motion
   ========================================================= */
(() => {
  "use strict";
  const D = window.SAMAJ;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";
  const guDigits = (v) => String(v).replace(/\d/g, (d) => "૦૧૨૩૪૫૬૭૮૯"[d]);
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Preloader ---------- */
  document.body.classList.add("loading");
  const finishLoad = () => {
    const pre = $("#preloader");
    if (pre.classList.contains("done")) return;
    pre.classList.add("done");
    document.body.classList.remove("loading");
    $(".hero").classList.add("go");
  };
  window.addEventListener("load", () => setTimeout(finishLoad, reduced ? 0 : 900));
  setTimeout(finishLoad, 3500); // safety

  /* ---------- Links from data ---------- */
  const linkMap = { ...D.social, playStore: D.app.playStore, appStore: D.app.appStore, sankulVideo: D.sankulVideo, villagesVideo: D.villagesVideo, mapLink: D.contact.mapLink };
  $$("[data-link]").forEach((a) => {
    const url = linkMap[a.dataset.link];
    if (url) a.href = url;
  });

  /* ---------- Nav, progress, to-top ---------- */
  const nav = $("#nav");
  const progress = $("#scrollProgress");
  const toTop = $("#toTop");
  const heroBg = $("#heroBg");
  const sankulImg = $("#sankulImg");
  const sankul = $("#sankul");
  const timeline = $("#timeline");
  const tlFill = $("#timelineFill");

  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 40);
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    toTop.classList.toggle("show", y > innerHeight * 0.8);

    if (!reduced) {
      if (y < innerHeight * 1.2) heroBg.style.translate = `0 ${y * 0.35}px`;
      const sr = sankul.getBoundingClientRect();
      if (sr.bottom > 0 && sr.top < innerHeight) {
        const p = (sr.top + sr.height / 2 - innerHeight / 2) / innerHeight;
        sankulImg.style.translate = `0 ${p * -80}px`;
      }
    }
    const tr = timeline.getBoundingClientRect();
    const tp = Math.min(1, Math.max(0, (innerHeight * 0.65 - tr.top) / tr.height));
    tlFill.style.transform = `scaleY(${tp})`;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  // mobile menu
  const toggle = $("#navToggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }));

  // active section
  const navLinks = $$("#navLinks a");
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      let id = e.target.id;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => secObs.observe(s));

  /* ---------- Mandala ---------- */
  const buildMandala = (svg, petals, r1, r2, rings) => {
    for (let i = 0; i < petals; i++) {
      const a = (360 / petals) * i;
      const g = el("g", { transform: `rotate(${a})` }, svg);
      el("path", { d: `M0 ${-r1} C ${r2 * 0.18} ${-(r1 + r2) / 2} ${r2 * 0.12} ${-r2 + 8} 0 ${-r2} C ${-r2 * 0.12} ${-r2 + 8} ${-r2 * 0.18} ${-(r1 + r2) / 2} 0 ${-r1}Z` }, g);
      el("circle", { cx: 0, cy: -r2 - 8, r: 2.2, class: "dot" }, g);
    }
    rings.forEach((r) => el("circle", { cx: 0, cy: 0, r }, svg));
  };
  buildMandala($("#mandalaOuter"), 32, 150, 192, [148, 196]);
  buildMandala($("#mandalaInner"), 20, 118, 146, [116]);

  /* ---------- Particles (gold dust) ---------- */
  (() => {
    const c = $("#particles");
    if (!c || reduced) return;
    const ctx = c.getContext("2d");
    let w, h, dpr, parts = [], running = true;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(80, (w * h) / 16000));
      parts = Array.from({ length: n }, () => spawn(true));
    };
    const spawn = (init) => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 10,
      r: Math.random() * 2.2 + 0.6,
      vy: Math.random() * 0.45 + 0.15,
      sway: Math.random() * 1.5 + 0.5,
      ph: Math.random() * Math.PI * 2,
      a: Math.random() * 0.6 + 0.25,
    });
    let t = 0;
    const tick = () => {
      if (!running) return;
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.vy;
        const x = p.x + Math.sin(t * p.sway + p.ph) * 14;
        if (p.y < -10) Object.assign(p, spawn(false));
        const tw = p.a * (0.6 + 0.4 * Math.sin(t * 3 + p.ph));
        const g = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(255,230,160,${tw})`);
        g.addColorStop(1, "rgba(212,165,74,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    resize();
    addEventListener("resize", resize);
    new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting && !document.hidden;
      if (running && !was) tick();
    }).observe(c);
    document.addEventListener("visibilitychange", () => {
      const was = running;
      running = !document.hidden;
      if (running && !was) tick();
    });
    tick();
  })();

  /* ---------- Marquee ---------- */
  const mq = $("#marquee");
  const names = D.villages.map((v) => `<span>${esc(v.gu)}</span>`).join("");
  mq.innerHTML = names + names;

  /* ---------- Reveal on scroll ---------- */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revObs.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  const observeReveal = (root = document) => {
    $$(".reveal", root).forEach((n) => {
      const sibs = [...n.parentElement.children].filter((c) => c.classList.contains("reveal"));
      const i = sibs.indexOf(n);
      if (sibs.length > 2 && !n.style.getPropertyValue("--d")) n.style.setProperty("--d", `${(i % 4) * 0.1}s`);
      revObs.observe(n);
    });
  };

  /* ---------- Counters ---------- */
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countObs.unobserve(e.target);
      const to = +e.target.dataset.to;
      const dur = reduced ? 1 : 1800;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const v = Math.round(to * (1 - Math.pow(1 - p, 4)));
        e.target.textContent = guDigits(v);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$(".count").forEach((c) => countObs.observe(c));

  /* ---------- Tilt ---------- */
  if (!reduced && matchMedia("(hover: hover)").matches) {
    $$(".tilt").forEach((t) => {
      t.addEventListener("mousemove", (e) => {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      t.addEventListener("mouseleave", () => (t.style.transform = ""));
    });
  }

  /* ---------- Sankul donors ---------- */
  if (D.donors && $("#donorMain")) {
    const donorCard = (d, cls = "") => `
      <article class="donor ${cls} reveal">
        <span class="donor__for">${esc(d.for)}</span>
        ${d.groups
          ? `<div class="donor__groups">${d.groups.map((g) => `<div class="donor__group"><div class="donor__names"><p>${esc(g.name)}</p></div>${g.hasta ? `<p class="donor__hasta">${esc(g.hasta)}</p>` : ""}</div>`).join("")}</div>`
          : `<div class="donor__names">${d.names.map((n) => `<p>${esc(n)}</p>`).join("")}</div>
        ${d.hasta ? `<p class="donor__hasta">${esc(d.hasta)}</p>` : ""}`}
        <p class="donor__amt"><span>રૂ.</span> ${esc(d.amount)}/-</p>
      </article>`;
    $("#donorMain").innerHTML = donorCard(D.donors.main, "donor--main");
    $("#donorTop").innerHTML = D.donors.top.map((d) => donorCard(d, "donor--top")).join("");
    $("#donorList").innerHTML = D.donors.list.map((d) => donorCard(d)).join("");
    if (D.donors.extra) {
      $("#donorExtra").innerHTML = `<div class="donor-extra reveal"><span class="donor__for">${esc(D.donors.extra.for)}</span><p>${esc(D.donors.extra.text)}</p></div>`;
    }
  }

  /* ---------- 22 Villages: map + list ---------- */
  const band = (km) => (km === 0 ? 0 : km <= 10 ? 1 : km <= 20 ? 2 : km <= 30 ? 3 : 4);
  const bandColor = ["var(--maroon)", "var(--b1)", "var(--b2)", "var(--b3)", "var(--b4)"];
  const bandHex = ["#6d1024", "#2f8f5b", "#2f6fb5", "#e08a2e", "#b0263f"];
  const mapsUrl = (v) => v.center ? D.contact.mapLink : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.en.replace(/[()]/g, "") + ", Gujarat")}`;

  const svg = $("#vmap");
  const nodes = [], rays = [];
  (() => {
    // decorative roads
    el("path", { class: "road", d: "M-120 -140 C -60 -80 -20 -30 0 0 S 40 200 20 510" }, svg);
    el("path", { class: "road", d: "M-400 60 C -200 20 -80 10 0 0 S 250 -60 400 -110" }, svg);
    el("path", { class: "road", d: "M0 0 C 120 120 260 260 400 330" }, svg);
    // district labels
    [["મહેસાણા જિલ્લો", -380, -112], ["ગાંધીનગર જિલ્લો", 230, 495], ["અમદાવાદ જિલ્લો", -380, 495]].forEach(([t, x, y]) => {
      el("text", { x, y, class: "district" }, svg).textContent = t;
    });
    // distance rings
    [[150, "10 KM"], [300, "20 KM"], [450, "30 KM"]].forEach(([r, t]) => {
      el("circle", { cx: 0, cy: 0, r, class: "ring" }, svg);
      const a = (72 * Math.PI) / 180;
      el("text", { x: Math.cos(a) * r - 18, y: Math.sin(a) * r + 4, class: "ring-label" }, svg).textContent = t;
    });

    const rayG = el("g", {}, svg);
    const dotG = el("g", {}, svg);
    const nodeG = el("g", {}, svg);

    const others = D.villages.filter((v) => !v.center).sort((a, b) => a.km - b.km);
    others.forEach((v, i) => {
      const b = band(v.km);
      const d = `M0 0 L${v.x} ${v.y}`;
      const ray = el("path", { d, class: "ray", pathLength: 1, stroke: bandHex[b] }, rayG);
      ray.style.setProperty("--d", `${0.3 + i * 0.06}s`);
      ray.dataset.name = v.en;
      rays.push(ray);

      if (!reduced) {
        const dot = el("circle", { r: 2.6, class: "pulse-dot" }, dotG);
        const dur = 2.4 + v.km / 12;
        el("animateMotion", { dur: `${dur}s`, begin: `${(i * 0.37) % 3}s`, repeatCount: "indefinite", path: d, keyPoints: "0;1", keyTimes: "0;1", calcMode: "linear" }, dot);
        el("animate", { attributeName: "opacity", values: "0;1;1;0", keyTimes: "0;0.1;0.85;1", dur: `${dur}s`, begin: `${(i * 0.37) % 3}s`, repeatCount: "indefinite" }, dot);
      }

      const g = el("g", { class: "vnode", tabindex: 0, role: "button", "aria-label": `${v.gu} — ${v.km} KM` }, nodeG);
      g.style.setProperty("--d", `${0.9 + i * 0.06}s`);
      g.dataset.name = v.en;
      g.dataset.band = b;
      el("circle", { cx: v.x, cy: v.y, r: 8, class: "halo", stroke: bandHex[b] }, g);
      el("circle", { cx: v.x, cy: v.y, r: 7, class: "pt", fill: bandHex[b] }, g);
      const off = { t: [0, -15, "middle"], b: [0, 26, "middle"], l: [-14, 5, "end"], r: [14, 5, "start"] }[v.label || "r"];
      const tx = el("text", { x: v.x + off[0], y: v.y + off[1], "text-anchor": off[2] }, g);
      tx.textContent = v.gu + " ";
      const km = el("tspan", { class: "km" }, tx);
      km.textContent = `${v.km} KM`;
      nodes.push(g);
    });

    // center pin
    const c = el("g", { class: "center-pin" }, nodeG);
    el("circle", { cx: 0, cy: 0, r: 12, class: "wave" }, c);
    el("circle", { cx: 0, cy: 0, r: 12, class: "wave" }, c);
    el("circle", { cx: 0, cy: 0, r: 11, class: "core" }, c);
    const lab = el("g", { class: "center-label", transform: "translate(0 22)" }, nodeG);
    el("rect", { x: -62, y: 0, width: 124, height: 46, rx: 12 }, lab);
    el("path", { d: "M-7 0 L0 -7 L7 0Z", fill: "#6d1024" }, lab);
    el("text", { x: 0, y: 21, "text-anchor": "middle" }, lab).textContent = "લાંઘણજ";
    el("text", { x: 0, y: 37, "text-anchor": "middle", class: "sub" }, lab).textContent = "સમાજ સંકુલ • 0 KM";

    const wrap = $("#vmapWrap");
    const centerMap = () => { wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) * 0.55; };
    centerMap();
    addEventListener("resize", centerMap);
    addEventListener("load", centerMap);
    new IntersectionObserver(([e], o) => {
      if (e.isIntersecting) { svg.classList.add("drawn"); o.disconnect(); }
    }, { threshold: 0.25 }).observe(svg);
  })();

  // list
  const vlist = $("#vlist");
  const sorted = [...D.villages].sort((a, b) => a.km - b.km);
  vlist.innerHTML = sorted.map((v, i) => {
    const b = band(v.km);
    return `<li class="vitem${v.center ? " vitem--center" : ""}" data-name="${esc(v.en)}" data-band="${b}" style="--c:${bandColor[b]}" tabindex="0">
      <span class="vitem__num">${guDigits(i + 1)}</span>
      <span class="vitem__body"><b>${esc(v.gu)}${v.center ? " — સમાજ સંકુલ" : ""}</b><small>${esc(v.en)}</small></span>
      <span class="vitem__km">${v.km} KM</span>
      <a class="vitem__go" href="${mapsUrl(v)}" target="_blank" rel="noopener" aria-label="${esc(v.gu)} Google Maps માં" onclick="event.stopPropagation()">
        <svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>
      </a>
    </li>`;
  }).join("");
  const items = $$(".vitem", vlist);

  let pinned = null;
  let activeBand = "all";
  const highlight = (name) => {
    const target = name || pinned;
    nodes.forEach((n) => {
      const inBand = activeBand === "all" || n.dataset.band === activeBand;
      n.classList.toggle("hl", n.dataset.name === target);
      n.classList.toggle("dim", (target && n.dataset.name !== target) || (!target && !inBand));
    });
    rays.forEach((r, i) => {
      const n = nodes[i];
      const inBand = activeBand === "all" || n.dataset.band === activeBand;
      r.classList.toggle("hl", r.dataset.name === target);
      r.classList.toggle("dim", (target && r.dataset.name !== target) || (!target && !inBand));
    });
    items.forEach((it) => it.classList.toggle("hl", it.dataset.name === target));
  };
  const bindHover = (elx) => {
    elx.addEventListener("mouseenter", () => highlight(elx.dataset.name));
    elx.addEventListener("mouseleave", () => highlight(null));
    elx.addEventListener("focus", () => highlight(elx.dataset.name));
    elx.addEventListener("blur", () => highlight(null));
    elx.addEventListener("click", () => {
      pinned = pinned === elx.dataset.name ? null : elx.dataset.name;
      highlight(null);
    });
  };
  items.forEach(bindHover);
  nodes.forEach(bindHover);


  /* ---------- Committee ---------- */
  const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("gu", { granularity: "grapheme" }) : null;
  const firstGrapheme = (s) => (seg ? seg.segment(s)[Symbol.iterator]().next().value.segment : s.slice(0, 2));
  const cgrid = $("#cgrid");
  const phoneSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>';
  const pinSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
  const cardObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); cardObs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  const card = (m, i, lead) => `
      <article class="ccard${lead ? " ccard--lead" : ""}" style="--d:${(i % 4) * 0.08}s">
        <div class="cphoto"><div class="cphoto__in">
          ${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" />` : `<span class="initial">${esc(firstGrapheme(m.name))}</span>`}
        </div></div>
        <span class="crole">${esc(m.role)}</span>
        <h3 class="cname">${esc(m.name)}</h3>
        <span class="cvillage">${pinSvg}${esc(m.village)}</span>
        ${m.phone ? `<a class="cphone" href="tel:+91${esc(m.phone.replace(/\D/g, "").slice(-10))}">${phoneSvg}${esc(m.phone)}</a>` : ""}
      </article>`;
  const group = (list, lead) => `<div class="cgrid${lead ? "" : " few"}">${list.map((m, i) => card(m, i, lead && i < 3)).join("")}</div>`;
  const renderCommittee = (key) => {
    const CM = D.committee;
    cgrid.innerHTML = key === "education"
      ? group(CM.education) + `<h3 class="cgroup-title"><span>સલાહકાર સભ્યો</span></h3>` + group(CM.advisors)
      : group(CM.office, true);
    $$(".ccard", cgrid).forEach((c) => cardObs.observe(c));
  };
  const tabs = $("#ctabs");
  const pill = document.createElement("span");
  pill.className = "tabs__pill";
  tabs.prepend(pill);
  const movePill = () => {
    const a = $(".tab.active", tabs);
    pill.style.left = a.offsetLeft + "px";
    pill.style.width = a.offsetWidth + "px";
  };
  $$(".tab", tabs).forEach((t) => t.addEventListener("click", () => {
    $$(".tab", tabs).forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
    t.classList.add("active");
    t.setAttribute("aria-selected", "true");
    movePill();
    renderCommittee(t.dataset.tab);
  }));
  renderCommittee("office");
  addEventListener("resize", movePill);
  document.fonts && document.fonts.ready.then(movePill);
  movePill();

  /* ---------- Gallery (albums) ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const photosOf = (g) => g.album
    ? Array.from({ length: g.count }, (_, k) => ({ src: `${g.album}/${pad(k + 1)}.webp`, thumb: `${g.album}/thumbs/${pad(k + 1)}.webp` }))
    : g.src ? [{ src: g.src, thumb: g.src }] : [];
  const gf = $("#gfilters");
  const gg = $("#ggrid");
  gf.innerHTML = D.galleryCats.map((c, i) => `<button class="chip${i === 0 ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  const camSvg = '<svg viewBox="0 0 24 24"><path d="M9 3 7.2 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9Zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>';
  const stackSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 12H8V6h12v10ZM4 8H2v12a2 2 0 0 0 2 2h12v-2H4V8Zm7 5 2 2.5 3-3.5 3 4h-9l1-3Z"/></svg>';
  gg.innerHTML = D.gallery.map((g, i) => {
    const photos = photosOf(g);
    const size = g.size ? ` ${g.size}` : "";
    if (!photos.length) {
      return `<figure class="gitem gitem--ph${size}" data-cat="${esc(g.cat)}" data-i="${i}">
        <span class="ph-ico">${camSvg}</span>
        <figcaption class="gitem__cap"><b>${esc(g.title)}</b><small>ફોટો ટૂંક સમયમાં</small></figcaption>
      </figure>`;
    }
    const big = ["wide", "wide-row", "full"].includes(g.size);
    const start = Math.max(0, (g.cover || 1) - 1);
    // cover first, then a few more photos spread through the album for the crossfade
    const picks = [start];
    if (photos.length > 1) {
      const step = Math.max(1, Math.floor(photos.length / 4));
      for (let k = 1; picks.length < Math.min(4, photos.length); k++) {
        const idx = (start + k * step) % photos.length;
        if (!picks.includes(idx)) picks.push(idx); else if (k > 12) break;
      }
    }
    // each slide drifts towards a slightly different point, so the Ken Burns motion varies
    const origins = ["50% 28%", "30% 36%", "70% 34%", "50% 55%"];
    const slides = picks.map((idx, n) =>
      `<img class="gitem__slide${n === 0 ? " on" : ""}" data-k="${idx}" style="transform-origin:${origins[n % 4]}" ${n === 0 ? "" : "data-"}src="${esc(big ? photos[idx].src : photos[idx].thumb)}" alt="${n === 0 ? esc(g.title) : ""}" loading="lazy" decoding="async" />`).join("");
    const many = photos.length > 1;
    return `<figure class="gitem${many ? " gitem--album" : ""}${size}" data-cat="${esc(g.cat)}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(g.title)}${many ? ` — ${photos.length} ફોટા` : ""}">
      ${slides}
      <span class="gitem__glow" aria-hidden="true"></span>
      ${many ? `<span class="gitem__count">${stackSvg}${guDigits(photos.length)} ફોટા</span>` : ""}
      ${picks.length > 1 && !reduced ? `<span class="gitem__bar" aria-hidden="true"><i></i></span>` : ""}
      <figcaption class="gitem__cap"><b>${esc(g.title)}</b><small>${many ? "આલ્બમ જુઓ →" : esc(g.cat)}</small></figcaption>
    </figure>`;
  }).join("");
  const gitems = $$(".gitem", gg);

  // photos fade in only once they have fully loaded (a soft shimmer shows until then)
  const markLoaded = (im) => { im.classList.add("ld"); const t = im.closest(".gitem"); if (t) t.classList.add("ready"); };
  gg.addEventListener("load", (e) => { if (e.target.classList && e.target.classList.contains("gitem__slide")) markLoaded(e.target); }, true);
  $$(".gitem__slide", gg).forEach((im) => { if (im.complete && im.naturalWidth) markLoaded(im); });

  const gObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      e.target.classList.toggle("visible", e.isIntersecting);
      if (e.isIntersecting) {
        e.target.classList.add("in");
        $$("img[data-src]", e.target).forEach((im) => { im.src = im.dataset.src; im.removeAttribute("data-src"); });
      }
    });
  }, { threshold: 0.1 });
  gitems.forEach((g, i) => { g.style.setProperty("--d", `${(i % 4) * 0.09}s`); gObs.observe(g); });

  // album cards: a thin gold bar fills up, then the next photo crossfades in (pauses on hover / off-screen)
  if (!reduced) {
    $$(".gitem--album", gg).forEach((tile, n) => {
      const bar = $(".gitem__bar i", tile);
      if (!bar) return;
      const slides = $$(".gitem__slide", tile);
      let cur = 0;
      bar.style.animationDelay = `${(n % 4) * 0.9}s`;
      bar.addEventListener("animationend", () => {
        const next = (cur + 1) % slides.length;
        if (slides[next].classList.contains("ld")) {
          slides[cur].classList.remove("on");
          cur = next;
          slides[cur].classList.add("on");
        }
        bar.style.animation = "none";
        void bar.offsetWidth;
        bar.style.animation = "";
      });
    });
  }

  // mouse only: a soft 3D tilt and a light spot that follows the cursor
  if (!reduced && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    gitems.forEach((it) => {
      it.addEventListener("pointermove", (e) => {
        const r = it.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        const k = Math.min(1, 340 / r.width);
        it.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        it.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        it.style.setProperty("--rx", `${((0.5 - y) * 7 * k).toFixed(2)}deg`);
        it.style.setProperty("--ry", `${((x - 0.5) * 9 * k).toFixed(2)}deg`);
      });
      it.addEventListener("pointerleave", () => { it.style.setProperty("--rx", "0deg"); it.style.setProperty("--ry", "0deg"); });
    });
  }

  // category filter: leaving cards shrink away, the rest glide to their new places
  const EASE_OUT = "cubic-bezier(.2,.8,.2,1)";
  let filterTimer = null;
  $$(".chip", gf).forEach((chip) => chip.addEventListener("click", () => {
    if (chip.classList.contains("active")) return;
    $$(".chip", gf).forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const cat = chip.dataset.cat;
    const want = (g) => cat === D.galleryCats[0] || g.dataset.cat === cat;
    const apply = () => gitems.forEach((g) => { g.classList.toggle("hide", !want(g)); if (want(g)) g.classList.add("in"); });
    clearTimeout(filterTimer);
    gitems.forEach((g) => g.getAnimations().forEach((a) => { if (a instanceof CSSTransition || a instanceof CSSAnimation) return; a.cancel(); }));
    if (reduced) return apply();
    const before = new Map(gitems.filter((g) => !g.classList.contains("hide")).map((g) => [g, g.getBoundingClientRect()]));
    const leaving = [...before.keys()].filter((g) => !want(g));
    leaving.forEach((g) => g.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.86)" }], { duration: 260, easing: "ease-in", fill: "forwards" }));
    filterTimer = setTimeout(() => {
      leaving.forEach((g) => g.getAnimations().forEach((a) => { if (!(a instanceof CSSTransition || a instanceof CSSAnimation)) a.cancel(); }));
      apply();
      let n = 0;
      gitems.forEach((g) => {
        if (g.classList.contains("hide")) return;
        const a = before.get(g), b = g.getBoundingClientRect();
        if (a) {
          const dx = a.left - b.left, dy = a.top - b.top;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) g.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 720, easing: EASE_OUT });
        } else {
          g.animate([{ opacity: 0, transform: "translateY(36px) scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 680, delay: 40 + n++ * 70, easing: EASE_OUT, fill: "backwards" });
        }
      });
    }, leaving.length ? 260 : 0);
  }));

  // album lightbox
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbTitle = $("#lbTitle"), lbCount = $("#lbCount"), lbThumbs = $("#lbThumbs");
  const lbStage = $(".lightbox__stage", lb), lbPlay = $("#lbPlay"), lbBar = $("#lbBar");
  const PLAY_MS = 3800;
  let lbPhotos = [], lbIdx = 0, lastFocus = null, lbToken = 0, playTimer = null;
  const stopAnims = (el) => el.getAnimations().forEach((a) => a.cancel());

  const restartPlay = () => {
    clearTimeout(playTimer);
    if (!lb.classList.contains("playing")) return;
    playTimer = setTimeout(() => showLb(lbIdx + 1, 1), PLAY_MS);
    stopAnims(lbBar);
    lbBar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: PLAY_MS, easing: "linear", fill: "forwards" });
  };
  const setPlaying = (on) => {
    lb.classList.toggle("playing", on);
    lbPlay.setAttribute("aria-pressed", String(on));
    lbPlay.setAttribute("aria-label", on ? "સ્લાઈડ શો રોકો" : "સ્લાઈડ શો ચાલુ કરો");
    if (on) restartPlay(); else { clearTimeout(playTimer); stopAnims(lbBar); }
  };
  lbPlay.addEventListener("click", () => setPlaying(!lb.classList.contains("playing")));

  // photo change: the old photo slides out, the new one slides in from the other side once decoded
  const showLb = async (i, dir = 0, fly = null) => {
    if (!lbPhotos.length) return;
    lbIdx = (i + lbPhotos.length) % lbPhotos.length;
    const ph = lbPhotos[lbIdx], token = ++lbToken;
    clearTimeout(playTimer);
    lbCount.textContent = lbPhotos.length > 1 ? `${guDigits(lbIdx + 1)} / ${guDigits(lbPhotos.length)}` : "";
    if (!reduced && lbPhotos.length > 1) lbCount.animate([{ opacity: 0, transform: "translateY(7px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" });
    $$("button", lbThumbs).forEach((b, k) => b.classList.toggle("on", k === lbIdx));
    const on = lbThumbs.children[lbIdx];
    if (on) on.scrollIntoView({ block: "nearest", inline: "center", behavior: reduced ? "auto" : "smooth" });

    let out = null;
    if (!reduced && !fly && lbImg.getAttribute("src")) {
      const from = lbImg.style.transform || "none";
      lbImg.style.transform = "";
      lbImg.style.opacity = "";
      out = lbImg.animate([{ opacity: 1, transform: from }, { opacity: 0, transform: `translateX(${-dir * 80}px) scale(${dir ? 0.97 : 0.94})` }], { duration: 230, easing: "ease-in", fill: "forwards" });
    }
    const pre = new Image();
    pre.src = ph.src;
    const spin = setTimeout(() => { if (token === lbToken) lb.classList.add("loading"); }, 220);
    try { await pre.decode(); } catch (_) { /* show it anyway */ }
    if (out) await out.finished.catch(() => {});
    if (fly) await fly.done;
    clearTimeout(spin);
    if (token !== lbToken) return;
    lb.classList.remove("loading");
    stopAnims(lbImg);
    lbImg.src = ph.src;
    if (fly) fly.handOff();
    else if (!reduced) lbImg.animate([{ opacity: 0, transform: `translateX(${dir * 80}px) scale(${dir ? 0.97 : 0.94})` }, { opacity: 1, transform: "none" }], { duration: 480, easing: EASE_OUT });
    restartPlay();
    [lbIdx + 1, lbIdx - 1].forEach((k) => { const n = lbPhotos[(k + lbPhotos.length) % lbPhotos.length]; if (n) new Image().src = n.src; });
  };

  // opening: the photo on the card grows from the card into its place in the viewer
  const flyFrom = (tile, tr) => {
    const im = $(".gitem__slide.on", tile);
    if (!im || !im.naturalWidth) return null;
    const st = lbStage.getBoundingClientRect(), cs = getComputedStyle(lbStage);
    const pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight);
    const aw = st.width - pl - pr, ah = st.height, ar = im.naturalWidth / im.naturalHeight;
    const w = Math.min(aw, ah * ar), h = w / ar;
    const x = st.left + pl + (aw - w) / 2, y = st.top + (ah - h) / 2;
    const c = document.createElement("img");
    c.className = "lb-fly";
    c.alt = "";
    c.src = im.currentSrc || im.src;
    document.body.appendChild(c);
    const anim = c.animate([
      { left: `${tr.left}px`, top: `${tr.top}px`, width: `${tr.width}px`, height: `${tr.height}px`, borderRadius: "18px" },
      { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`, borderRadius: "10px" },
    ], { duration: 580, easing: EASE_OUT, fill: "forwards" });
    return {
      done: anim.finished.catch(() => {}),
      handOff: () => { c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" }).onfinish = () => c.remove(); },
    };
  };

  const openLb = (g, start = 0, tile = null) => {
    lbPhotos = photosOf(g);
    if (!lbPhotos.length) return;
    lastFocus = document.activeElement;
    const tr = tile && !reduced ? tile.getBoundingClientRect() : null;
    lbTitle.textContent = g.title;
    lbImg.alt = g.title;
    lb.classList.toggle("single", lbPhotos.length < 2);
    lbThumbs.innerHTML = lbPhotos.length > 1
      ? lbPhotos.map((ph, k) => `<button type="button" style="--k:${Math.min(k, 24)}" aria-label="ફોટો ${k + 1}"><img src="${esc(ph.thumb)}" alt="" loading="lazy" /></button>`).join("")
      : "";
    $$("button", lbThumbs).forEach((b, k) => b.addEventListener("click", () => showLb(k, k > lbIdx ? 1 : k < lbIdx ? -1 : 0)));
    stopAnims(lbImg);
    lbImg.removeAttribute("src");
    lbImg.style.transform = "";
    lbImg.style.opacity = "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    showLb(start, 0, tr ? flyFrom(tile, tr) : null);
    $("#lbClose").focus();
  };
  gitems.forEach((it) => {
    if (it.classList.contains("gitem--ph")) return;
    const open = () => {
      const g = D.gallery[+it.dataset.i];
      const cur = $(".gitem__slide.on", it);
      openLb(g, cur ? +cur.dataset.k : 0, it);
    };
    it.addEventListener("click", open);
    it.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
  const closeLb = () => {
    setPlaying(false);
    lbToken++;
    $$(".lb-fly").forEach((c) => c.remove());
    if (!reduced && lbImg.getAttribute("src")) {
      lbImg.animate([{ opacity: 1, transform: lbImg.style.transform || "none" }, { opacity: 0, transform: "scale(.9)" }], { duration: 320, easing: "ease-in", fill: "forwards" });
    }
    lb.classList.remove("open", "loading");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => showLb(lbIdx - 1, -1));
  $("#lbNext").addEventListener("click", () => showLb(lbIdx + 1, 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target === lbStage) closeLb(); });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lbIdx - 1, -1);
    if (e.key === "ArrowRight") showLb(lbIdx + 1, 1);
  });

  // touch: the photo follows the finger, then either moves on or springs back
  let tx = null, ty = null, dragging = false;
  lbStage.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) { tx = null; return; }
    tx = e.touches[0].clientX; ty = e.touches[0].clientY; dragging = false;
  }, { passive: true });
  lbStage.addEventListener("touchmove", (e) => {
    if (tx === null || lbPhotos.length < 2) return;
    const dx = e.touches[0].clientX - tx, dy = e.touches[0].clientY - ty;
    if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) dragging = true;
    if (dragging && !reduced) {
      lbImg.style.transform = `translateX(${dx}px) rotate(${(dx / 60).toFixed(2)}deg)`;
      lbImg.style.opacity = String(1 - Math.min(Math.abs(dx) / 700, 0.35));
    }
  }, { passive: true });
  lbStage.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    tx = null;
    if (dragging && Math.abs(dx) > 50) showLb(lbIdx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    else if (lbImg.style.transform) {
      const from = lbImg.style.transform;
      lbImg.style.transform = "";
      lbImg.style.opacity = "";
      lbImg.animate([{ transform: from }, { transform: "none" }], { duration: 320, easing: EASE_OUT });
    }
    dragging = false;
  });

  /* ---------- Contact ---------- */
  const C = D.contact;
  $("#cAddress").textContent = C.address;
  const ph = $("#cPhone");
  ph.textContent = C.phone;
  ph.href = `tel:+${C.phoneIntl}`;
  if (C.email) {
    $("#cEmailRow").hidden = false;
    const em = $("#cEmail");
    em.textContent = C.email;
    em.href = `mailto:${C.email}`;
  }
  const gmap = $("#gmap");
  const mapObs = new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) {
      gmap.src = `https://maps.google.com/maps?q=${encodeURIComponent(C.mapQuery)}&z=16&hl=gu&output=embed`;
      o.disconnect();
    }
  }, { rootMargin: "300px" });
  mapObs.observe(gmap);


  $("#year").textContent = new Date().getFullYear();

  observeReveal();
})();
