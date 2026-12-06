/* Vivian's town: an isometric line-art map where every building is a place
   from the CV. Original drawing code, no external libraries. */
(function () {
  "use strict";

  const TW = 64; // tile width in px
  const TH = 32; // tile height in px
  const N = 22; // grid size
  const ROADS = [7, 14];

  // ---------- small helpers ----------
  const iso = (x, y, z = 0) => [(x - y) * (TW / 2), (x + y) * (TH / 2) - z];
  const pts = (a) => a.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  const poly = (a, cls) => `<polygon class="${cls}" points="${pts(a)}"/>`;
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const up = (p, h) => [p[0], p[1] - h];

  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // ---------- primitives ----------
  function box(x, y, w, d, h, o = {}) {
    const z = o.z || 0;
    const A = iso(x, y, z), B = iso(x + w, y, z), C = iso(x + w, y + d, z), D = iso(x, y + d, z);
    let s = "";
    s += poly([D, C, up(C, h), up(D, h)], o.left || "fl");
    s += poly([C, B, up(B, h), up(C, h)], o.right || "fr");
    if (o.windows) {
      s += windows(D, C, h, Math.max(1, Math.round(w * o.windows)), o.rows || Math.max(1, Math.floor(h / 14)), o.win);
      s += windows(C, B, h, Math.max(1, Math.round(d * o.windows)), o.rows || Math.max(1, Math.floor(h / 14)), o.win);
    }
    if (!o.noTop) s += poly([up(A, h), up(B, h), up(C, h), up(D, h)], o.top || "ft");
    return s;
  }

  function windows(p0, p1, h, cols, rows, cls) {
    let s = "";
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const u0 = (i + 0.22) / cols, u1 = (i + 0.78) / cols;
        const v0 = ((j + 0.28) / rows) * h, v1 = ((j + 0.72) / rows) * h;
        const a = lerp(p0, p1, u0), b = lerp(p0, p1, u1);
        s += poly([up(a, v0), up(b, v0), up(b, v1), up(a, v1)], cls || "win");
      }
    }
    return s;
  }

  function house(x, y, w, d, h, r) {
    const A = iso(x, y, h), B = iso(x + w, y, h), C = iso(x + w, y + d, h), D = iso(x, y + d, h);
    const R1 = iso(x, y + d / 2, h + r), R2 = iso(x + w, y + d / 2, h + r);
    let s = box(x, y, w, d, h, { noTop: true });
    s += poly([A, B, R2, R1], "roof2");
    s += poly([D, C, R2, R1], "roof");
    s += poly([C, B, R2], "fr");
    // door + window
    const p0 = iso(x, y + d), p1 = iso(x + w, y + d);
    const a = lerp(p0, p1, 0.6), b = lerp(p0, p1, 0.78);
    s += poly([a, b, up(b, h * 0.55), up(a, h * 0.55)], "door");
    return s;
  }

  function pyramid(x, y, w, d, h, z = 0) {
    const B = iso(x + w, y, z), C = iso(x + w, y + d, z), D = iso(x, y + d, z);
    const P = iso(x + w / 2, y + d / 2, z + h);
    return poly([D, C, P], "fl") + poly([C, B, P], "fr");
  }

  function tree(x, y, cone) {
    const g = iso(x, y);
    if (cone) {
      return `<line class="trunk" x1="${g[0]}" y1="${g[1]}" x2="${g[0]}" y2="${g[1] - 8}"/>` +
        poly([[g[0] - 7, g[1] - 6], [g[0] + 7, g[1] - 6], [g[0], g[1] - 30]], "tree");
    }
    return `<line class="trunk" x1="${g[0]}" y1="${g[1]}" x2="${g[0]}" y2="${g[1] - 12}"/>` +
      `<ellipse class="tree" cx="${g[0]}" cy="${g[1] - 20}" rx="8" ry="10"/>`;
  }

  // ---------- feature buildings ----------
  const F = {
    stellantis(x, y) {
      // factory with sawtooth roof and a chimney
      const w = 6, d = 4, h = 34;
      let s = box(x, y, w, d, h, { windows: 1.2, rows: 1, noTop: true });
      for (let k = 0; k < w; k++) {
        const a = iso(x + k, y, h), b = iso(x + k, y + d, h);
        const c = iso(x + k + 1, y + d, h + 14), e = iso(x + k + 1, y, h + 14);
        s += poly([a, b, c, e], "ft");
        s += poly([iso(x + k + 1, y, h), iso(x + k + 1, y + d, h), iso(x + k + 1, y + d, h + 14), iso(x + k + 1, y, h + 14)], "glass");
        s += poly([b, iso(x + k + 1, y + d, h), c], "fl");
      }
      s += box(x + 0.5, y + 0.4, 0.6, 0.6, 96, { left: "fl", right: "fr" });
      s += sign(iso(x + w * 0.5, y + d, 0), 46, "STELLANTIS");
      return s;
    },
    saintgobain(x, y) {
      // glass tower
      let s = box(x, y, 3, 3, 118, { windows: 2, rows: 9, left: "glassl", right: "glassr", win: "mullion" });
      s += box(x + 0.8, y + 0.8, 1.4, 1.4, 14, { z: 118 });
      return s;
    },
    phrozen(x, y) {
      let s = box(x, y, 4, 3, 30, { windows: 1, rows: 1 });
      s += box(x + 0.6, y + 0.6, 1.2, 1.2, 12, { z: 30 });
      s += box(x + 2.4, y + 0.8, 1, 1, 8, { z: 30 });
      s += sign(iso(x + 2, y + 3), 16, "3D LAB");
      return s;
    },
    mines(x, y) {
      // campus hall with columns and a dome
      const w = 4, d = 3, h = 42;
      let s = box(x, y, w, d, h, { windows: 1.5, rows: 2 });
      const c = iso(x + w / 2, y + d / 2, h);
      s += `<ellipse class="ft" cx="${c[0]}" cy="${c[1]}" rx="30" ry="15"/>`;
      s += `<path class="dome" d="M${c[0] - 30},${c[1]} A30,30 0 0 1 ${c[0] + 30},${c[1]} Z"/>`;
      s += `<line class="trunk" x1="${c[0]}" y1="${c[1] - 30}" x2="${c[0]}" y2="${c[1] - 52}"/>`;
      s += poly([[c[0], c[1] - 52], [c[0] + 14, c[1] - 47], [c[0], c[1] - 42]], "flag");
      return s;
    },
    escp(x, y) {
      let s = box(x, y, 4, 3, 54, { windows: 1.5, rows: 3 });
      s += box(x + 1, y + 0.5, 2, 2, 22, { z: 54, windows: 1, rows: 1 });
      return s;
    },
    nthu(x, y) {
      let s = box(x, y, 3, 2, 26, { windows: 1.3, rows: 1 });
      s += pyramid(x, y, 3, 2, 16, 26);
      return s;
    },
    essai(x, y) {
      // library with columns and a tall reading tower
      let s = box(x, y, 3, 3, 30, { noTop: false });
      const p0 = iso(x, y + 3), p1 = iso(x + 3, y + 3);
      for (let i = 1; i < 6; i++) {
        const a = lerp(p0, p1, i / 6);
        s += `<line class="col" x1="${a[0]}" y1="${a[1]}" x2="${a[0]}" y2="${a[1] - 30}"/>`;
      }
      s += box(x + 0.8, y + 0.4, 1.4, 1.4, 70, { z: 30, windows: 1.4, rows: 5 });
      s += pyramid(x + 0.8, y + 0.4, 1.4, 1.4, 22, 100);
      return s;
    },
    supplieriq(x, y) {
      // warehouse with loading bays and crates
      let s = box(x, y, 4, 3, 28, { noTop: true });
      const A = iso(x, y, 28), B = iso(x + 4, y, 28), C = iso(x + 4, y + 3, 28), D = iso(x, y + 3, 28);
      const R1 = iso(x, y + 1.5, 40), R2 = iso(x + 4, y + 1.5, 40);
      s += poly([A, B, R2, R1], "roof2") + poly([D, C, R2, R1], "ft") + poly([C, B, R2], "fr");
      const p0 = iso(x, y + 3), p1 = iso(x + 4, y + 3);
      for (let i = 0; i < 3; i++) {
        const a = lerp(p0, p1, 0.12 + i * 0.3), b = lerp(p0, p1, 0.3 + i * 0.3);
        s += poly([a, b, up(b, 18), up(a, 18)], "door");
      }
      s += box(x + 4.2, y + 2.2, 0.5, 0.5, 8) + box(x + 4.2, y + 1.5, 0.5, 0.5, 8) + box(x + 4.2, y + 1.85, 0.5, 0.5, 8, { z: 8 });
      return s;
    },
    elderly(x, y) {
      let s = house(x, y, 2, 2, 22, 18);
      const c = iso(x + 1, y + 1, 50);
      s += `<path class="heart" d="M${c[0]},${c[1] + 6} l-7,-7 a4,4 0 0 1 7,-5 a4,4 0 0 1 7,5 z"/>`;
      return s;
    },
    stamp(x, y) {
      // fair pavilions with flags
      let s = "";
      for (let i = 0; i < 3; i++) {
        s += box(x + i * 1.4, y, 1.2, 1.2, 12);
        s += pyramid(x + i * 1.4, y, 1.2, 1.2, 18, 12);
        const t = iso(x + i * 1.4 + 0.6, y + 0.6, 30);
        s += `<line class="trunk" x1="${t[0]}" y1="${t[1]}" x2="${t[0]}" y2="${t[1] - 12}"/>`;
        s += poly([[t[0], t[1] - 12], [t[0] + 9, t[1] - 9], [t[0], t[1] - 6]], "flag");
      }
      return s;
    },
    post(x, y) {
      let s = box(x, y, 2, 2, 24, { windows: 1, rows: 1 });
      s += box(x - 0.1, y - 0.1, 2.2, 2.2, 4, { z: 24 });
      return s;
    }
  };

  // Footprints: [x, y, w, d, approx height]
  const LAYOUT = {
    mines: [1, 1, 4, 3, 100],
    nthu: [4, 4.6, 3, 2, 44],
    escp: [9, 1.5, 4, 3, 80],
    phrozen: [16.5, 2, 4, 3, 44],
    essai: [2, 9.5, 3, 3, 126],
    stellantis: [15.5, 9, 6, 4, 100],
    elderly: [3, 17, 2, 2, 60],
    supplieriq: [8.4, 15.6, 4, 3, 44],
    stamp: [9, 19.6, 4, 1.2, 32],
    saintgobain: [16, 15.6, 3, 3, 134],
    post: [19.5, 19.5, 2, 2, 30]
  };

  function sign(p, h, text) {
    return `<text class="sign" x="${p[0]}" y="${p[1] - h * 0.35}" text-anchor="middle">${text}</text>`;
  }

  // ---------- markers ----------
  const ICONS = {
    work: '<rect x="-6" y="-4" width="12" height="9" rx="1.5"/><path d="M-3,-4 v-2 h6 v2" fill="none"/>',
    study: '<path d="M-8,-1 L0,-5 L8,-1 L0,3 Z"/><path d="M-4,1 v3 c2,2 6,2 8,0 v-3" fill="none"/>',
    project: '<path d="M0,-7 L2,-2 L7,-2 L3,1 L4.5,6 L0,3 L-4.5,6 L-3,1 L-7,-2 L-2,-2 Z"/>',
    connect: '<rect x="-7" y="-5" width="14" height="10" rx="1.5"/><path d="M-7,-4 L0,1 L7,-4" fill="none"/>'
  };

  // ---------- build the scene ----------
  function buildScene() {
    const occ = [];
    for (let i = 0; i < N; i++) occ.push(new Array(N).fill(false));
    const isRoad = (i) => ROADS.includes(i);
    const mark = (x, y, w, d) => {
      for (let i = Math.floor(x) - 0; i < Math.ceil(x + w); i++)
        for (let j = Math.floor(y); j < Math.ceil(y + d); j++)
          if (i >= 0 && j >= 0 && i < N && j < N) occ[i][j] = true;
    };

    const items = []; // {depth, svg}
    const ground = [];

    // blocks (sidewalks) between roads
    const spans = [[0, 7], [8, 14], [15, 22]];
    spans.forEach(([x0, x1]) =>
      spans.forEach(([y0, y1]) => {
        ground.push(poly([iso(x0, y0), iso(x1, y0), iso(x1, y1), iso(x0, y1)], "block"));
      })
    );
    // road markings
    ROADS.forEach((r) => {
      for (let t = 0; t < N; t += 1) {
        if (isRoad(t)) continue;
        const a = iso(r + 0.5, t + 0.3), b = iso(r + 0.5, t + 0.7);
        ground.push(`<line class="dash" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
        const c = iso(t + 0.3, r + 0.5), e = iso(t + 0.7, r + 0.5);
        ground.push(`<line class="dash" x1="${c[0]}" y1="${c[1]}" x2="${e[0]}" y2="${e[1]}"/>`);
      }
    });
    // crossings
    ROADS.forEach((rx) =>
      ROADS.forEach((ry) => {
        for (let k = 0; k < 4; k++) {
          const a = iso(rx + 0.15 + k * 0.22, ry - 0.05), b = iso(rx + 0.15 + k * 0.22, ry - 0.35);
          ground.push(`<line class="zebra" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
        }
      })
    );

    // plaza with fountain in the middle block
    const pc = iso(11, 11);
    ground.push(`<ellipse class="plaza" cx="${pc[0]}" cy="${pc[1]}" rx="150" ry="75"/>`);
    ground.push(`<ellipse class="plaza2" cx="${pc[0]}" cy="${pc[1]}" rx="96" ry="48"/>`);
    items.push({
      depth: 22,
      svg:
        `<ellipse class="ft" cx="${pc[0]}" cy="${pc[1]}" rx="34" ry="17"/>` +
        `<ellipse class="water" cx="${pc[0]}" cy="${pc[1] - 4}" rx="26" ry="13"/>` +
        box(10.85, 10.85, 0.3, 0.3, 22) +
        `<ellipse class="ft" cx="${pc[0]}" cy="${pc[1] - 22}" rx="10" ry="5"/>`
    });
    mark(8.5, 8.5, 5, 5);
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2;
      const tx = 11 + Math.cos(ang) * 2.6, ty = 11 + Math.sin(ang) * 2.6;
      const g = iso(tx, ty);
      items.push({ depth: tx + ty, svg: `<line class="lamp" x1="${g[0]}" y1="${g[1]}" x2="${g[0]}" y2="${g[1] - 18}"/><circle class="ft" cx="${g[0]}" cy="${g[1] - 20}" r="2.5"/>` });
    }

    // feature places
    const places = {};
    window.PLACES.forEach((p) => {
      const L = LAYOUT[p.id];
      if (!L) return;
      const [x, y, w, d, hh] = L;
      mark(x - 0.3, y - 0.3, w + 0.6, d + 0.6);
      const pad = 0.35;
      const lot = poly([iso(x - pad, y - pad), iso(x + w + pad, y - pad), iso(x + w + pad, y + d + pad), iso(x - pad, y + d + pad)], "lot");
      const m = iso(x + w / 2, y + d / 2, hh + 34);
      const marker =
        `<g class="marker" transform="translate(${m[0].toFixed(1)},${m[1].toFixed(1)})">` +
        `<line class="pin" x1="0" y1="12" x2="0" y2="26"/>` +
        `<circle r="13" class="mk mk-${p.kind}"/>` +
        `<g class="mki">${ICONS[p.kind]}</g></g>`;
      places[p.id] = { x, y, w, d, hh, m };
      items.push({
        depth: x + w / 2 + y + d / 2,
        svg:
          `<g class="place k-${p.kind}" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.name}: ${p.sub}">` +
          lot + F[p.id](x, y) + marker + "</g>"
      });
    });

    // filler city
    spans.forEach(([x0, x1]) =>
      spans.forEach(([y0, y1]) => {
        for (let tries = 0; tries < 60; tries++) {
          const w = rand() < 0.5 ? 1 : 2, d = rand() < 0.5 ? 1 : 2;
          const x = x0 + Math.floor(rand() * (x1 - x0 - w + 1));
          const y = y0 + Math.floor(rand() * (y1 - y0 - d + 1));
          let free = true;
          for (let i = x; i < x + w; i++) for (let j = y; j < y + d; j++) if (occ[i] && occ[i][j]) free = false;
          if (!free) continue;
          mark(x, y, w, d);
          const r = rand();
          const sx = x + 0.12, sy = y + 0.12, sw = w - 0.24, sd = d - 0.24;
          let svg;
          if (r < 0.28) svg = house(sx, sy, sw, sd, 14 + rand() * 6, 10 + rand() * 6);
          else if (r < 0.55) {
            svg = tree(x + 0.3, y + 0.4, rand() < 0.4) + tree(x + w - 0.3, y + d - 0.3, rand() < 0.4);
          } else {
            const h = 24 + Math.floor(rand() * (w * d > 2 ? 64 : 40));
            svg = box(sx, sy, sw, sd, h, { windows: 1.6, rows: Math.max(1, Math.floor(h / 12)) });
            if (rand() < 0.6) svg += box(sx + sw * 0.25, sy + sd * 0.25, 0.35, 0.35, 6, { z: h });
          }
          items.push({ depth: x + w / 2 + y + d / 2, svg });
        }
      })
    );

    // a few cars
    for (let c = 0; c < 10; c++) {
      const onX = rand() < 0.5, r = ROADS[Math.floor(rand() * 2)], t = 1 + rand() * (N - 2);
      const x = onX ? t : r + (rand() < 0.5 ? 0.15 : 0.55), y = onX ? r + (rand() < 0.5 ? 0.15 : 0.55) : t;
      const w = onX ? 0.55 : 0.3, d = onX ? 0.3 : 0.55;
      items.push({ depth: x + y + 0.4, svg: box(x, y, w, d, 6, { top: "car" }) });
    }

    items.sort((a, b) => a.depth - b.depth);
    return { svg: ground.join("") + items.map((i) => i.svg).join(""), places };
  }

  // ---------- mount ----------
  const svg = document.getElementById("town");
  const scene = buildScene();
  svg.innerHTML = `<g id="world">${scene.svg}</g>`;

  const corners = [iso(0, 0), iso(N, 0), iso(N, N), iso(0, N)];
  const full = {
    x: Math.min(...corners.map((c) => c[0])) - 40,
    y: Math.min(...corners.map((c) => c[1])) - 200,
    w: 0,
    h: 0
  };
  full.w = Math.max(...corners.map((c) => c[0])) + 40 - full.x;
  full.h = Math.max(...corners.map((c) => c[1])) + 40 - full.y;

  let vb = { ...full };
  const apply = () => svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);

  function fit() {
    const r = svg.getBoundingClientRect();
    const aspect = r.width / r.height;
    const narrow = r.width < 760;
    // start zoomed into the town centre, a little closer on phones
    const scale = narrow ? 0.55 : 0.82;
    let w = full.w * scale, h = w / aspect;
    if (h > full.h * scale && !narrow) { h = full.h * scale; w = h * aspect; }
    const cx = full.x + full.w / 2 + (narrow ? 0 : -full.w * 0.06);
    const cy = full.y + full.h / 2 + 40;
    vb = { x: cx - w / 2, y: cy - h / 2, w, h };
    apply();
  }
  fit();
  window.addEventListener("resize", fit);

  function clampVB() {
    const minW = full.w * 0.18, maxW = full.w * 1.4;
    const r = svg.getBoundingClientRect(), aspect = r.width / r.height;
    vb.w = Math.min(maxW, Math.max(minW, vb.w));
    vb.h = vb.w / aspect;
    vb.x = Math.min(full.x + full.w - vb.w * 0.3, Math.max(full.x - vb.w * 0.7, vb.x));
    vb.y = Math.min(full.y + full.h - vb.h * 0.3, Math.max(full.y - vb.h * 0.7, vb.y));
  }

  function zoomAt(factor, cx, cy) {
    const r = svg.getBoundingClientRect();
    const px = vb.x + ((cx - r.left) / r.width) * vb.w;
    const py = vb.y + ((cy - r.top) / r.height) * vb.h;
    const nw = vb.w * factor;
    const nh = vb.h * factor;
    vb.x = px - ((px - vb.x) * nw) / vb.w;
    vb.y = py - ((py - vb.y) * nh) / vb.h;
    vb.w = nw;
    vb.h = nh;
    clampVB();
    apply();
    positionCard();
  }

  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomAt(e.deltaY > 0 ? 1.1 : 0.9, e.clientX, e.clientY);
  }, { passive: false });

  // drag to pan (mouse, pen, touch); pinch to zoom
  const pointers = new Map();
  let drag = null, moved = false, pinch = null;
  svg.addEventListener("pointerdown", (e) => {
    pointers.set(e.pointerId, e);
    svg.setPointerCapture(e.pointerId);
    if (pointers.size === 1) { drag = { x: e.clientX, y: e.clientY, vb: { ...vb } }; moved = false; }
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) };
    }
  });
  svg.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, e);
    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      zoomAt(pinch.d / d, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
      pinch.d = d;
      moved = true;
      return;
    }
    if (!drag) return;
    const r = svg.getBoundingClientRect();
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
    if (!moved) return;
    vb.x = drag.vb.x - (dx / r.width) * vb.w;
    vb.y = drag.vb.y - (dy / r.height) * vb.h;
    clampVB();
    apply();
    svg.classList.add("dragging");
    positionCard();
  });
  const end = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) { drag = null; svg.classList.remove("dragging"); }
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);

  // ---------- cards ----------
  const card = document.getElementById("card");
  const byId = Object.fromEntries(window.PLACES.map((p) => [p.id, p]));
  let active = null, pinned = false;

  function render(p) {
    const k = window.KINDS[p.kind];
    card.innerHTML =
      `<div class="card-kind"><span class="dot" style="background:${k.color}"></span>${k.label} · ${p.date}</div>` +
      `<h2>${p.name}</h2><p class="card-sub">${p.sub}</p><p>${p.text}</p>` +
      (p.links.length
        ? `<div class="card-links">${p.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")}</div>`
        : "") +
      `<button class="card-close" aria-label="Close">×</button>`;
    card.querySelector(".card-close").addEventListener("click", close);
  }

  function positionCard() {
    if (!active) return;
    if (window.innerWidth < 760) { card.style.left = ""; card.style.top = ""; return; }
    const pl = scene.places[active];
    const r = svg.getBoundingClientRect();
    const sx = r.left + ((pl.m[0] - vb.x) / vb.w) * r.width;
    const sy = r.top + ((pl.m[1] - vb.y) / vb.h) * r.height;
    const cw = card.offsetWidth, ch = card.offsetHeight;
    let left = sx - cw / 2, top = sy - ch - 22;
    if (top < 12) top = sy + 30;
    left = Math.max(12, Math.min(window.innerWidth - cw - 12, left));
    card.style.left = left + "px";
    card.style.top = top + "px";
  }

  function open(id, pin) {
    if (active) svg.querySelector(`[data-id="${active}"]`)?.classList.remove("active");
    active = id;
    pinned = !!pin;
    svg.querySelector(`[data-id="${id}"]`)?.classList.add("active");
    render(byId[id]);
    card.hidden = false;
    positionCard();
    document.querySelectorAll(".list-item").forEach((b) => b.classList.toggle("on", b.dataset.id === id));
  }
  function close() {
    if (active) svg.querySelector(`[data-id="${active}"]`)?.classList.remove("active");
    active = null;
    pinned = false;
    card.hidden = true;
    document.querySelectorAll(".list-item").forEach((b) => b.classList.remove("on"));
  }

  function centreOn(id) {
    const pl = scene.places[id];
    const g = iso(pl.x + pl.w / 2, pl.y + pl.d / 2, pl.hh / 2);
    const r = svg.getBoundingClientRect();
    // on wide screens keep the building clear of the side panel
    const panelShift = r.width >= 760 ? ((380 / r.width) * vb.w) / 2 : 0;
    vb.x = g[0] - vb.w / 2 - panelShift;
    vb.y = g[1] - vb.h / 2 + vb.h * 0.08;
    clampVB();
    apply();
  }

  const hoverable = window.matchMedia("(hover: hover)").matches;
  svg.querySelectorAll(".place").forEach((el) => {
    const id = el.dataset.id;
    if (hoverable) {
      el.addEventListener("pointerenter", () => { if (!pinned && !drag) open(id, false); });
      el.addEventListener("pointerleave", () => { if (!pinned) close(); });
    }
    el.addEventListener("click", () => { if (!moved) open(id, true); });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(id, true); }
    });
    el.addEventListener("focus", () => { if (!pinned) open(id, false); });
  });
  svg.addEventListener("click", (e) => { if (!moved && !e.target.closest(".place")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  // ---------- side panel: legend filter + list ----------
  const list = document.getElementById("list");
  Object.entries(window.KINDS).forEach(([kind, k]) => {
    const items = window.PLACES.filter((p) => p.kind === kind);
    const sec = document.createElement("section");
    sec.innerHTML = `<h3><span class="dot" style="background:${k.color}"></span>${k.label}</h3>`;
    items.forEach((p) => {
      const b = document.createElement("button");
      b.className = "list-item";
      b.dataset.id = p.id;
      b.innerHTML = `<span class="li-name">${p.name}</span><span class="li-sub">${p.sub}</span>`;
      b.addEventListener("click", () => { centreOn(p.id); open(p.id, true); if (window.innerWidth < 760) document.body.classList.remove("list-open"); });
      sec.appendChild(b);
    });
    list.appendChild(sec);
  });

  document.getElementById("zin").addEventListener("click", () => { const r = svg.getBoundingClientRect(); zoomAt(0.8, r.left + r.width / 2, r.top + r.height / 2); });
  document.getElementById("zout").addEventListener("click", () => { const r = svg.getBoundingClientRect(); zoomAt(1.25, r.left + r.width / 2, r.top + r.height / 2); });
  document.getElementById("zreset").addEventListener("click", () => { close(); fit(); });
  document.getElementById("toggle-list").addEventListener("click", () => {
    const openNow = document.body.classList.toggle("list-open");
    document.getElementById("toggle-list").setAttribute("aria-expanded", openNow);
  });
})();
