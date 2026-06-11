window.scene = { duration: 8.5, fps: 30, width: 1920, height: 1080 };
window.seekTo = function () {};
window.__LAUNCH_SPEC__ = JSON.parse(atob("eyJ0ZW1wbGF0ZSI6InR3ZWFrc1x1MDAyZHBhbmVsIiwiZHVyYXRpb24iOjguNSwiY29udGVudCI6eyJwaWNrVGhlbWUiOiJNb3NzIiwiZGFya0JlYXQiOnRydWUsImRhcmtMYWJlbCI6IkRhcmsgbW9kZSIsImRpbVdvcmQiOiJEaW1taW5nIiwiX3RoZW1lcyI6W3sibmFtZSI6IlN0b25lIiwic3ciOiIjZTZlMmQ2IiwiYmcxIjoiI2U4ZTRkOCIsImJnMiI6IiNmNGYxZTgiLCJpbmsiOiIjNGE0OTQyIiwiYWNjIjoiI2E4OWM4MiJ9LHsibmFtZSI6Ik1vc3MiLCJzdyI6IiM5YWFiODQiLCJiZzEiOiIjZGVlNWQyIiwiYmcyIjoiI2VmZjJlNiIsImluayI6IiMzYzQxMzYiLCJhY2MiOiIjOGM5YTc4In0seyJuYW1lIjoiTWlzdCIsInN3IjoiI2MzY2NkMSIsImJnMSI6IiNkZGUzZTYiLCJiZzIiOiIjZWVmMWYzIiwiaW5rIjoiIzNlNDY0YiIsImFjYyI6IiM4ZGEzYWQifSx7Im5hbWUiOiJDbGF5Iiwic3ciOiIjZDNiNDkxIiwiYmcxIjoiI2U2ZDNiYSIsImJnMiI6IiNmNGU5ZGEiLCJpbmsiOiIjNTQ0NTJmIiwiYWNjIjoiI2JkOTI2NCJ9LHsibmFtZSI6IkR1c2siLCJzdyI6IiNiM2FlZDAiLCJiZzEiOiIjZDhkNGU4IiwiYmcyIjoiI2VkZWJmNSIsImluayI6IiM0NjQxNWUiLCJhY2MiOiIjOGQ4NWI1In0seyJuYW1lIjoiU2FrdXJhIiwic3ciOiIjZGNiNGFiIiwiYmcxIjoiI2VjZDNjZCIsImJnMiI6IiNmOGVhZTYiLCJpbmsiOiIjNWM0MDM5IiwiYWNjIjoiI2M5OGE3YyJ9LHsibmFtZSI6IkluayIsInN3IjoiIzNmNDA0NiIsImJnMSI6IiMzMzM0M2EiLCJiZzIiOiIjNDY0NzRmIiwiaW5rIjoiI2U4ZThlYyIsImFjYyI6IiM5ZWEyYjUifV19LCJzdHlsZSI6eyJiZyI6IiNmYWY5ZjUiLCJzdXJmYWNlIjoiI2ZmZmZmZiIsInN1cmZhY2UyIjoiI2YxZWZlOSIsInRleHQiOiIjMWYxZTFiIiwibXV0ZWQiOiIjNmU2YTYwIiwiYWNjZW50IjoiI2Q5Nzc1NyIsInN1Y2Nlc3MiOiIjM2Y4ZjZiIiwid2FybmluZyI6IiNmZmNmNWEiLCJib3JkZXIiOiJyZ2JhKDMxLDMwLDI3LDAuMTMpIiwicmFkaXVzQ2FyZCI6MjIsInJhZGl1c0NvbnRyb2wiOjE0LCJmb250VWkiOiJJbnRlciwgJ0hlbHZldGljYSBOZXVlJywgc3lzdGVtXHUwMDJkdWksIHNhbnNcdTAwMmRzZXJpZiJ9LCJ0aXRsZSI6IkxhdW5jaCBVSSBNb3Rpb24iLCJwYWdlIjp7ImJyYW5kIjoiUHJvZHVjdCIsIm5hdiI6WyJPdmVydmlldyIsIkxhdW5jaCIsIlNldHRpbmdzIl0sImhlYWRpbmciOiJQcm9kdWN0IGRhc2hib2FyZCIsImJvZHkiOiJBIGZvY3VzZWQgbGF1bmNoIGFuaW1hdGlvbi4iLCJjb250cm9scyI6W119LCJ0YXJnZXQiOnt9LCJzdGVwcyI6W10sInNjcmVlbnNob3QiOiIiLCJjYWxsb3V0IjoiRm9jdXMgdGhpcyBpbnRlcmFjdGlvbiJ9"));
(() => {
const spec = window.__LAUNCH_SPEC__;
const D = Number(spec.duration || 5.5);
const STAGE = { width: 1920, height: 1080, safeInset: 96, replicaWidth: 1160, replicaTop: 0, topbarHeight: 68, sidebarWidth: 230 };
const SAFE = { width: 1728, height: 888 };
const clamp = (v, min = 0, max = 1) => Math.min(Math.max(v, min), Math.max(min, max));
const mix = (a, b, p) => a + (b - a) * p;
const E = {
  outCubic: (t) => 1 - Math.pow(1 - clamp(t), 3),
  inCubic: (t) => Math.pow(clamp(t), 3),
  inOutCubic: (t) => { const x = clamp(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; },
  outBack: (t) => { const x = clamp(t); const c1 = 1.25, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
};
const seg = (t, a, b) => clamp((t - a) / Math.max(0.0001, b - a));
const bell = (t, c, w) => { const p = clamp(1 - Math.abs(t - c) / w); return p * p * (3 - 2 * p); };
const q = (s) => document.querySelector(s);
const qa = (s) => [...document.querySelectorAll(s)];
function show(el, v) { if (el) el.style.opacity = String(clamp(v)); }
function tr(el, x = 0, y = 0, s = 1) { if (el) el.style.transform = "translate3d(" + x + "px," + y + "px,0) scale(" + s + ")"; }

function target(controlId) {
  const id = controlId || (spec.target && spec.target.id) || (spec.page.controls[0] && spec.page.controls[0].id);
  return spec.page.controls.find((item) => item.id === id) || spec.page.controls[0] || { x: 560, y: 330, width: 220, height: 54 };
}
function stageTarget(controlId) {
  const r = target(controlId);
  if (r.coordinateSpace === "stage") {
    return { x: Number(r.x || 0) - STAGE.safeInset, y: Number(r.y || 0) - STAGE.safeInset, width: Number(r.width || 220), height: Number(r.height || 54) };
  }
  return {
    x: STAGE.width - STAGE.safeInset * 2 - STAGE.replicaWidth + STAGE.sidebarWidth + Number(r.x || 0),
    y: STAGE.replicaTop + STAGE.topbarHeight + Number(r.y || 0),
    width: Number(r.width || 220),
    height: Number(r.height || 54)
  };
}

function updatePreviewScale() {
  const scale = Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height, 1);
  document.documentElement.style.setProperty("--preview-scale", String(Number(scale.toFixed(4))));
}

// ---- camera -------------------------------------------------------------

function pageBounds() {
  const el = q('[data-camera-bounds], [data-role="chatgpt-home"], [data-role="device-frame"], [data-role="title-card"], [data-role="replica-page"]');
  if (el) {
    return { x0: el.offsetLeft, y0: el.offsetTop, x1: el.offsetLeft + el.offsetWidth, y1: el.offsetTop + el.offsetHeight };
  }
  return { x0: SAFE.width - STAGE.replicaWidth, y0: 0, x1: SAFE.width, y1: 790 };
}

// Pushes the camera toward rect (safe-frame coords). Translation is clamped
// so the zoom never reveals more background around the page than the resting
// composition does; pages large enough to cover the frame become full-bleed.
function applyCameraZoom(t, rect, opts) {
  const camera = q(".safe-frame");
  if (!camera) return;
  const o = opts || {};
  const tIn = o.tIn != null ? o.tIn : 1.2;
  const pIn = E.inOutCubic(seg(t, tIn, tIn + (o.inDur || 1.0)));
  const tOut = o.tOut != null ? o.tOut : D - 0.95;
  const pOut = o.noOut ? 0 : E.inOutCubic(seg(t, tOut, tOut + (o.outDur || 0.85)));
  const p = pIn * (1 - pOut);
  if (p <= 0.0001) { tr(camera, 0, 0, 1); return; }
  const s = Number(o.scale || 1.3);
  const cx = rect.x + rect.width / 2;
  const cy = rect.y + rect.height / 2;
  const fx = (o.focusX || 960) - STAGE.safeInset;
  const fy = (o.focusY || 560) - STAGE.safeInset;
  const b = pageBounds();
  const coverX = s * (b.x1 - b.x0) >= STAGE.width - 0.5;
  const coverY = s * (b.y1 - b.y0) >= STAGE.height - 0.5;
  const txMin = coverX ? STAGE.width - STAGE.safeInset - s * b.x1 : b.x1 * (1 - s);
  const txMax = coverX ? -STAGE.safeInset - s * b.x0 : b.x0 * (1 - s);
  const tyMin = coverY ? STAGE.height - STAGE.safeInset - s * b.y1 : b.y1 * (1 - s);
  const tyMax = coverY ? -STAGE.safeInset - s * b.y0 : b.y0 * (1 - s);
  const tx = clamp(fx - s * cx, txMin, txMax);
  const ty = clamp(fy - s * cy, tyMin, tyMax);
  tr(camera, mix(0, tx, p), mix(0, ty, p), mix(1, s, p));
}

// ---- cursor -------------------------------------------------------------

function cursorPos(wps, t) {
  if (t <= wps[0].t) return { x: wps[0].x, y: wps[0].y };
  for (let i = 0; i < wps.length - 1; i++) {
    const a = wps[i], b = wps[i + 1];
    if (t <= b.t) {
      const p = E.inOutCubic(seg(t, a.t, b.t));
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const bulge = Math.min(46, len * 0.13) * Math.sin(Math.PI * p);
      return { x: mix(a.x, b.x, p) - (dy / len) * bulge, y: mix(a.y, b.y, p) + (dx / len) * bulge };
    }
  }
  const last = wps[wps.length - 1];
  return { x: last.x, y: last.y };
}

function cursorRun(t, wps, opts) {
  const cursor = q(".cursor");
  if (!cursor || !wps.length) return;
  const o = opts || {};
  const pos = cursorPos(wps, t);
  let press = 0;
  (o.clicks || []).forEach((c) => { press = Math.max(press, bell(t, c.t, 0.17)); });
  const aIn = E.outCubic(seg(t, wps[0].t - 0.1, wps[0].t + 0.35));
  const aOut = o.hideAt != null ? E.inCubic(seg(t, o.hideAt, o.hideAt + 0.35)) : 0;
  show(cursor, aIn * (1 - aOut));
  tr(cursor, pos.x, pos.y, 1 - 0.1 * press);
  cursor.classList.toggle("flip", pos.x > SAFE.width - 360);
  const label = q(".cursor-label");
  if (label) {
    let lp = 0;
    if (o.labelAt != null) {
      const hideAt = o.labelHideAt != null ? o.labelHideAt : D - 0.6;
      lp = E.outCubic(seg(t, o.labelAt, o.labelAt + 0.4)) * (1 - E.inCubic(seg(t, hideAt, hideAt + 0.3)));
    }
    show(label, lp);
    label.style.transform = "translate3d(0," + mix(8, 0, lp) + "px,0)";
  }
  const ripple = q(".click-ripple");
  if (ripple) {
    let rOp = 0, rSc = 0.45, rx = -200, ry = -200;
    (o.clicks || []).forEach((c) => {
      const rp = seg(t, c.t, c.t + 0.55);
      if (rp > 0 && rp < 1) { rOp = (1 - E.inOutCubic(rp)) * 0.85; rSc = mix(0.45, 1.5, E.outCubic(rp)); rx = c.x; ry = c.y; }
    });
    ripple.style.left = rx + "px";
    ripple.style.top = ry + "px";
    show(ripple, rOp);
    tr(ripple, 0, 0, rSc);
  }
}

// ---- typed inputs -------------------------------------------------------

function setTyped(inputEl, text, p, t, caretOn) {
  if (!inputEl) return;
  const span = inputEl.querySelector(".typed");
  const caret = inputEl.querySelector(".type-caret");
  const full = String(text || "");
  const typed = full.slice(0, Math.floor(full.length * clamp(p)));
  if (span) span.textContent = typed.length ? typed : (inputEl.getAttribute("data-placeholder") || "");
  inputEl.classList.toggle("has-text", typed.length > 0);
  if (caret) show(caret, caretOn ? (Math.sin(t * 9) > -0.35 ? 1 : 0) : 0);
}

// ---- anchored popups ----------------------------------------------------

function place(el, rect, prefer) {
  if (!el) return;
  const w = el.offsetWidth || 300;
  const h = el.offsetHeight || 100;
  const x = clamp(rect.x + rect.width - w, 24, SAFE.width - w - 24);
  let y = prefer === "above" ? rect.y - h - 26 : rect.y + rect.height + 26;
  if (y + h > SAFE.height - 12) y = rect.y - h - 26;
  if (y < 4) y = rect.y + rect.height + 26;
  el.style.left = Math.round(x) + "px";
  el.style.top = Math.round(y) + "px";
  el.style.right = "auto";
  el.style.bottom = "auto";
}

function popIn(el, t, t0, rect, prefer) {
  if (!el) return;
  place(el, rect, prefer);
  const p = E.outCubic(seg(t, t0, t0 + 0.55));
  show(el, p);
  tr(el, 0, mix(26, 0, p), mix(0.96, 1, E.outBack(seg(t, t0, t0 + 0.6))));
}

// ---- entrance choreography ----------------------------------------------

function applyEntrance(t) {
  const title = q(".shot-title");
  if (title) { const p = E.outCubic(seg(t, 0.05, 0.7)); show(title, p); tr(title, 0, mix(30, 0, p)); }
  const caption = q(".shot-caption");
  if (caption) { const p = E.outCubic(seg(t, 0.22, 0.85)); show(caption, p); tr(caption, 0, mix(22, 0, p)); }
  const home = q('[data-role="chatgpt-home"]');
  if (home) {
    const p = E.outCubic(seg(t, 0.05, 0.85));
    show(home, p); tr(home, 0, mix(22, 0, p), mix(0.99, 1, p));
    const side = q(".chatgpt-sidebar");
    if (side) { const ps = E.outCubic(seg(t, 0.3, 0.95)); show(side, ps); tr(side, mix(-44, 0, ps), 0); }
    const head = q('[data-role="chat-heading"]');
    if (head) { const ph = E.outCubic(seg(t, 0.35, 1.0)); show(head, ph); tr(head, 0, mix(20, 0, ph)); }
    const comp = q('[data-role="chat-composer"]');
    if (comp) { const pc = E.outCubic(seg(t, 0.45, 1.1)); show(comp, pc); tr(comp, 0, mix(32, 0, pc)); }
    return;
  }
  const frame = q('[data-role="device-frame"]');
  if (frame) {
    const p = E.outCubic(seg(t, 0.1, 1.0));
    show(frame, p); tr(frame, 0, mix(76, 0, p), mix(0.984, 1, p));
    return;
  }
  const win = q('[data-role="replica-page"]');
  if (win) { const p = E.outCubic(seg(t, 0.1, 0.95)); show(win, p); tr(win, 0, mix(70, 0, p), mix(0.985, 1, p)); }
  qa('[data-role="replica-page"] .nav-item').forEach((el, i) => {
    const p = E.outCubic(seg(t, 0.4 + i * 0.07, 0.95 + i * 0.07)); show(el, p); tr(el, mix(-18, 0, p), 0);
  });
  const heading = q('[data-role="replica-heading"]');
  if (heading) { const p = E.outCubic(seg(t, 0.35, 0.95)); show(heading, p); tr(heading, 0, mix(18, 0, p)); }
  const body = q('[data-role="replica-body"]');
  if (body) { const p = E.outCubic(seg(t, 0.45, 1.05)); show(body, p); tr(body, 0, mix(16, 0, p)); }
  qa('[data-role="replica-page"] .ghost-card').forEach((el, i) => {
    const p = E.outCubic(seg(t, 0.55 + i * 0.09, 1.15 + i * 0.09)); show(el, p); tr(el, 0, mix(24, 0, p));
  });
  qa('[data-role="replica-page"] .replica-control').forEach((el, i) => {
    const p = E.outCubic(seg(t, 0.6 + i * 0.08, 1.15 + i * 0.08)); show(el, p); tr(el, 0, mix(18, 0, p));
  });
  qa('[data-role="replica-page"] .replica-table > div').forEach((el, i) => {
    const p = E.outCubic(seg(t, 0.7 + i * 0.08, 1.2 + i * 0.08)); show(el, p); tr(el, 0, mix(14, 0, p));
  });
}

// ---- reset ---------------------------------------------------------------

function reset() {
  tr(q(".safe-frame"), 0, 0, 1);
  qa(".cursor,.cursor-label,.click-ripple,.focus-box,.dim-layer,.suggestion-pop,.success-toast,.morph-badge,.metric-pop,.cta-success,.tour-callout").forEach((el) => show(el, 0));
  const next = q('[data-role="next-page"]');
  if (next) { show(next, 0); tr(next, SAFE.width, 0, 1); }
  qa("[data-input-value]").forEach((el) => {
    const span = el.querySelector(".typed");
    if (span) span.textContent = el.getAttribute("data-placeholder") || "";
    el.classList.remove("has-text");
    const caret = el.querySelector(".type-caret");
    if (caret) show(caret, 0);
  });
  const knob = q(".toggle-shell b");
  if (knob) tr(knob, 0, 0, 1);
  const act = q(".toggle-shell u");
  if (act) show(act, 0);
  const bar = q(".metric-pop i");
  if (bar) bar.style.transform = "scaleX(0)";
}

// ---- templates -----------------------------------------------------------

function setFocusBox(r, pad, visible, scale) {
  const fb = q(".focus-box");
  if (!fb) return;
  fb.style.left = (r.x - pad) + "px";
  fb.style.top = (r.y - pad) + "px";
  fb.style.width = (r.width + pad * 2) + "px";
  fb.style.height = (r.height + pad * 2) + "px";
  show(fb, visible);
  tr(fb, 0, 0, scale == null ? 1 : scale);
}

function seekAutoType(t) {
  const r = stageTarget();
  const input = q(".replica-control.input [data-input-value]") || q("[data-input-value]");
  const clickT = 1.7;
  const typeEnd = D - 1.55;
  const px = r.x + 26, py = r.y + r.height * 0.62;
  cursorRun(t, [
    { t: 0.95, x: px + 230, y: py + 200 },
    { t: clickT - 0.05, x: px, y: py }
  ], { clicks: [{ t: clickT, x: px, y: py }], hideAt: typeEnd + 0.4 });
  const focusP = E.outCubic(seg(t, clickT, clickT + 0.4)) * (1 - E.inCubic(seg(t, D - 0.8, D - 0.4)));
  setFocusBox(r, 14, focusP * 0.9, mix(1.04, 1, E.outCubic(seg(t, clickT, clickT + 0.4))));
  setTyped(input, spec.content.typedText || "Create launch assets", seg(t, clickT + 0.25, typeEnd), t, t > clickT && t < typeEnd + 0.25);
  popIn(q(".suggestion-pop"), t, typeEnd + 0.25, r, "below");
  applyCameraZoom(t, r, { scale: 1.5, tIn: clickT - 0.25, inDur: 1.0, tOut: D - 0.95, outDur: 0.85 });
}

function seekForm(t) {
  const controls = spec.page.controls || [];
  const inputs = controls.filter((c) => (c.kind || "") === "input");
  const button = controls.find((c) => (c.kind || "button") === "button" && (!spec.target.id || c.id === spec.target.id)) || controls.find((c) => (c.kind || "button") === "button");
  const fields = spec.content.fields || [];
  const rects = inputs.map((c) => stageTarget(c.id));
  const lastRect = rects[rects.length - 1];
  const br = button ? stageTarget(button.id) : (lastRect ? { x: lastRect.x, y: lastRect.y + lastRect.height + 24, width: 200, height: 52 } : stageTarget());
  const submitArrive = D - 1.5;
  const per = rects.length ? (submitArrive - 1.45 - 0.55) / rects.length : 1;
  const wps = [];
  const clicks = [];
  const typing = [];
  const start = rects[0] || br;
  wps.push({ t: 1.0, x: start.x + 250, y: start.y + 230 });
  let prev = null;
  rects.forEach((r, i) => {
    const arrive = 1.45 + i * per;
    const px = r.x + 24, py = r.y + r.height * 0.62;
    if (prev) wps.push({ t: arrive - 0.45, x: prev.x, y: prev.y });
    wps.push({ t: arrive, x: px, y: py });
    clicks.push({ t: arrive + 0.06, x: px, y: py });
    typing.push({ start: arrive + 0.25, end: arrive + Math.max(0.55, per * 0.7) });
    prev = { x: px, y: py };
  });
  if (prev) wps.push({ t: submitArrive - 0.5, x: prev.x, y: prev.y });
  const bx = br.x + br.width * 0.5, by = br.y + br.height * 0.6;
  wps.push({ t: submitArrive, x: bx, y: by });
  clicks.push({ t: submitArrive + 0.1, x: bx, y: by });
  cursorRun(t, wps, { clicks, hideAt: D - 0.55 });
  qa(".replica-control.input [data-input-value]").forEach((el, i) => {
    const w = typing[i];
    if (!w) return;
    setTyped(el, (fields[i] && fields[i].value) || "Launch plan", seg(t, w.start, w.end), t, t > w.start - 0.15 && t < w.end + 0.15);
  });
  if (button) {
    const btnEl = q('[data-control-id="' + button.id + '"]');
    if (btnEl) tr(btnEl, 0, 0, 1 - 0.05 * bell(t, submitArrive + 0.1, 0.18));
  }
  popIn(q(".success-toast"), t, submitArrive + 0.4, br, "below");
  const zoomRect = rects[0] ? { x: rects[0].x, y: rects[0].y, width: br.x + br.width - rects[0].x, height: br.y + br.height - rects[0].y } : br;
  applyCameraZoom(t, zoomRect, { scale: 1.14, tIn: 1.2, inDur: 1.1, tOut: D - 0.9, outDur: 0.8 });
}

function seekFocus(t) {
  const r = stageTarget();
  const cx = r.x + r.width * 0.55, cy = r.y + r.height * 0.6;
  cursorRun(t, [
    { t: 0.95, x: cx + 240, y: cy + 230 },
    { t: 1.6, x: cx, y: cy }
  ], { clicks: [{ t: 1.72, x: cx, y: cy }], labelAt: 2.05, labelHideAt: D - 0.75, hideAt: D - 0.5 });
  const inP = E.outCubic(seg(t, 1.55, 2.05));
  const outP = E.inCubic(seg(t, D - 0.85, D - 0.45));
  show(q(".dim-layer"), inP * 0.55 * (1 - outP));
  setFocusBox(r, 18, inP * (1 - outP), mix(1.06, 1, inP));
  applyCameraZoom(t, r, { scale: 1.7, tIn: 1.75, inDur: 1.15, tOut: D - 1.0, outDur: 0.9 });
}

function seekMorph(t) {
  const r = stageTarget();
  const cx = r.x + r.width - 44, cy = r.y + r.height * 0.5;
  const clickT = 1.75;
  cursorRun(t, [
    { t: 0.95, x: cx + 220, y: cy + 210 },
    { t: 1.65, x: cx, y: cy }
  ], { clicks: [{ t: clickT, x: cx, y: cy }], hideAt: D - 0.6 });
  const mp = E.outBack(seg(t, clickT + 0.05, clickT + 0.6));
  const knob = q(".toggle-shell b");
  if (knob) tr(knob, mix(0, 24, mp), 0, 1);
  const act = q(".toggle-shell u");
  if (act) show(act, seg(t, clickT, clickT + 0.5));
  const ctrl = q('[data-control-id="' + target().id + '"]');
  if (ctrl) tr(ctrl, 0, 0, 1 + 0.025 * bell(t, clickT + 0.3, 0.45));
  popIn(q(".morph-badge"), t, clickT + 0.75, r, "below");
  applyCameraZoom(t, r, { scale: 1.5, tIn: 1.3, inDur: 0.95, tOut: D - 0.9, outDur: 0.8 });
}

function seekTransition(t) {
  const r = stageTarget();
  const cx = r.x + r.width * 0.5, cy = r.y + r.height * 0.55;
  const clickT = 1.6;
  cursorRun(t, [
    { t: 0.9, x: cx + 230, y: cy + 210 },
    { t: 1.5, x: cx, y: cy }
  ], { clicks: [{ t: clickT, x: cx, y: cy }], hideAt: clickT + 0.7 });
  const win = q('[data-role="replica-page"]');
  const exitP = E.inOutCubic(seg(t, clickT + 0.25, clickT + 1.15));
  if (win && exitP > 0) {
    tr(win, mix(0, -300, exitP), 0, mix(1, 0.955, exitP));
    show(win, 1 - E.inCubic(seg(t, clickT + 0.55, clickT + 1.25)));
  }
  const next = q('[data-role="next-page"]');
  const inP = E.outCubic(seg(t, clickT + 0.5, clickT + 1.5));
  if (next) {
    show(next, E.outCubic(seg(t, clickT + 0.5, clickT + 0.85)));
    tr(next, mix(SAFE.width * 0.72, 0, inP), 0, mix(0.98, 1, inP));
  }
  qa('[data-role="next-page"] .nav-item').forEach((el, i) => {
    const p = E.outCubic(seg(t, clickT + 1.0 + i * 0.07, clickT + 1.5 + i * 0.07)); show(el, p); tr(el, mix(-16, 0, p), 0);
  });
  qa('[data-role="next-page"] .replica-table > div').forEach((el, i) => {
    const p = E.outCubic(seg(t, clickT + 1.2 + i * 0.09, clickT + 1.75 + i * 0.09)); show(el, p); tr(el, 0, mix(16, 0, p));
  });
  applyCameraZoom(t, { x: SAFE.width - 760, y: 300, width: 400, height: 200 }, { scale: 1.05, tIn: 0.4, inDur: 2.4, tOut: D - 1.0, outDur: 0.9 });
}

function seekData(t) {
  const r = stageTarget();
  const cx = r.x + r.width * 0.5, cy = r.y + r.height * 0.55;
  const clickT = 1.6;
  cursorRun(t, [
    { t: 0.95, x: cx + 230, y: cy + 210 },
    { t: 1.5, x: cx, y: cy }
  ], { clicks: [{ t: clickT, x: cx, y: cy }], hideAt: D - 0.6 });
  const btn = q('[data-control-id="' + target().id + '"]');
  if (btn) tr(btn, 0, 0, 1 - 0.05 * bell(t, clickT, 0.16));
  const popT = clickT + 0.4;
  popIn(q(".metric-pop"), t, popT, r, "above");
  const barP = clamp(seg(t, popT + 0.3, popT + 1.5));
  const bar = q(".metric-pop i");
  if (bar) bar.style.transform = "scaleX(" + barP + ")";
  const strong = q(".metric-pop strong");
  if (strong) {
    const raw = String(spec.content.metric == null ? "" : spec.content.metric);
    const num = Number(raw.replace(/[,+]/g, ""));
    if (Number.isFinite(num) && raw !== "") {
      const value = Math.round(mix(0, num, E.outCubic(seg(t, popT + 0.15, popT + 1.4))));
      const grouped = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      strong.textContent = grouped + (raw.includes("+") ? "+" : "");
    }
  }
  applyCameraZoom(t, { x: r.x - 60, y: r.y, width: r.width + 120, height: r.height + 220 }, { scale: 1.45, tIn: clickT - 0.3, inDur: 0.95, tOut: D - 0.9, outDur: 0.8 });
}

function seekCta(t) {
  const r = stageTarget();
  const cx = r.x + r.width * 0.5, cy = r.y + r.height * 0.55;
  const clickT = 1.85;
  cursorRun(t, [
    { t: 1.0, x: cx + 240, y: cy + 220 },
    { t: 1.75, x: cx, y: cy }
  ], { clicks: [{ t: clickT, x: cx, y: cy }], hideAt: D - 0.55 });
  const btn = q('[data-control-id="' + target().id + '"]');
  if (btn) tr(btn, 0, 0, 1 - 0.06 * bell(t, clickT, 0.18) + 0.03 * bell(t, clickT + 0.35, 0.3));
  popIn(q(".cta-success"), t, clickT + 0.45, r, "below");
  applyCameraZoom(t, r, { scale: 1.45, tIn: 1.35, inDur: 0.9, tOut: D - 0.85, outDur: 0.75 });
}

function seekTitleCard(t) {
  const lkA = q('[data-role="lk-a"]');
  if (lkA) {
    const lkB = q('[data-role="lk-b"]');
    const swapT = lkB ? Math.max(1.6, D * 0.52) : D + 10;
    const aIn = E.outCubic(seg(t, 0.15, 0.75));
    show(lkA, aIn * (1 - E.inCubic(seg(t, swapT, swapT + 0.4))));
    lkA.style.transform = "translate3d(0," + mix(26, 0, aIn) + "px,0) scale(" + mix(0.97, 1, aIn) + ")";
    if (lkB) {
      const bIn = E.outCubic(seg(t, swapT + 0.22, swapT + 0.82));
      show(lkB, bIn);
      lkB.style.transform = "translate3d(0," + mix(24, 0, bIn) + "px,0) scale(" + mix(0.985, 1, bIn) + ")";
      // brand name types on letter by letter under the settling mark
      const nameEl = lkB.querySelector("b");
      if (nameEl) {
        if (!nameEl.getAttribute("data-full")) nameEl.setAttribute("data-full", nameEl.textContent);
        const full = nameEl.getAttribute("data-full") || "";
        const n = Math.max(1, Math.floor(full.length * seg(t, swapT + 0.35, swapT + 1.15)));
        nameEl.textContent = full.slice(0, n);
      }
    }
    qa(".lk-mark").forEach(function (m) { m.style.transform = "rotate(" + (t * 16).toFixed(1) + "deg)"; });
    applyCameraZoom(t, { x: SAFE.width / 2 - 220, y: SAFE.height / 2 - 180, width: 440, height: 360 }, { scale: 1.035, tIn: 0.2, inDur: Math.max(1.5, D - 1.0), noOut: true });
    return;
  }
  const kicker = q(".tc-kicker");
  if (kicker) { const p = E.outCubic(seg(t, 0.15, 0.65)); show(kicker, p); tr(kicker, 0, mix(20, 0, p)); }
  qa(".tc-line h2").forEach((el, i) => {
    const p = E.outCubic(seg(t, 0.32 + i * 0.13, 1.0 + i * 0.13));
    show(el, p > 0 ? 1 : 0);
    tr(el, 0, mix(116, 0, p));
  });
  const sub = q(".tc-sub");
  if (sub) { const p = E.outCubic(seg(t, 0.8, 1.35)); show(sub, p); tr(sub, 0, mix(18, 0, p)); }
  const brand = q(".tc-brand");
  if (brand) { const p = E.outCubic(seg(t, 1.0, 1.55)); show(brand, p); tr(brand, 0, mix(14, 0, p)); }
  applyCameraZoom(t, { x: SAFE.width / 2 - 200, y: SAFE.height / 2 - 240, width: 400, height: 300 }, { scale: 1.045, tIn: 0.2, inDur: Math.max(1.5, D - 1.2), noOut: true });
}

function tourGeometry() {
  const frame = q('[data-role="device-frame"]');
  if (!frame) return null;
  const iw = Number(spec.page.imageWidth || 0) || frame.offsetWidth;
  const k = frame.offsetWidth / iw;
  const fx = frame.offsetLeft, fy = frame.offsetTop + STAGE.topbarHeight;
  const mapRect = (s) => ({ x: fx + s.x * k, y: fy + s.y * k, width: s.width * k, height: s.height * k });
  const frameRect = { x: frame.offsetLeft, y: frame.offsetTop, width: frame.offsetWidth, height: frame.offsetHeight };
  return { mapRect, frameRect };
}

function seekTour(t) {
  const geo = tourGeometry();
  if (!geo) return;
  const fallback = [{ x: 0, y: 0, width: geo.frameRect.width, height: geo.frameRect.height * 0.6, callout: spec.callout }];
  const rawSteps = (spec.steps && spec.steps.length ? spec.steps : fallback);
  const steps = rawSteps.map((s) => ({ rect: geo.mapRect(s), callout: s.callout }));
  const T0 = 1.15;
  const outroStart = D - 0.95;
  const per = Math.max(0.9, (outroStart - T0) / steps.length);
  const center = { s: 1, cx: geo.frameRect.x + geo.frameRect.width / 2, cy: geo.frameRect.y + geo.frameRect.height / 2 };
  const kfs = [{ t: 0, ...center }, { t: T0, ...center }];
  const wps = [];
  const clicks = [];
  steps.forEach((step, i) => {
    const stepStart = T0 + i * per;
    const arrive = stepStart + Math.min(0.8, per * 0.5);
    const r = step.rect;
    const scale = clamp(560 / Math.max(120, r.height), 1.25, 1.85);
    const prev = kfs[kfs.length - 1];
    kfs.push({ t: stepStart, s: prev.s, cx: prev.cx, cy: prev.cy });
    kfs.push({ t: arrive, s: scale, cx: r.x + r.width / 2, cy: r.y + r.height / 2 });
    const px = r.x + r.width * 0.62, py = r.y + r.height * 0.66;
    if (i === 0) wps.push({ t: T0 - 0.1, x: px + 200, y: py + 180 });
    else wps.push({ t: stepStart, x: wps[wps.length - 1].x, y: wps[wps.length - 1].y });
    wps.push({ t: arrive, x: px, y: py });
    clicks.push({ t: arrive + 0.08, x: px, y: py });
    step.window = { start: stepStart, arrive, end: T0 + (i + 1) * per };
  });
  const last = kfs[kfs.length - 1];
  kfs.push({ t: outroStart, s: last.s, cx: last.cx, cy: last.cy });
  kfs.push({ t: D - 0.18, ...center });
  // interpolate camera keyframes
  let cam = kfs[kfs.length - 1];
  for (let i = 0; i < kfs.length - 1; i++) {
    if (t <= kfs[i + 1].t) {
      const p = E.inOutCubic(seg(t, kfs[i].t, kfs[i + 1].t));
      cam = { s: mix(kfs[i].s, kfs[i + 1].s, p), cx: mix(kfs[i].cx, kfs[i + 1].cx, p), cy: mix(kfs[i].cy, kfs[i + 1].cy, p) };
      break;
    }
  }
  const camera = q(".safe-frame");
  if (camera) {
    const b = pageBounds();
    const coverX = cam.s * (b.x1 - b.x0) >= STAGE.width - 0.5;
    const coverY = cam.s * (b.y1 - b.y0) >= STAGE.height - 0.5;
    const txMin = coverX ? STAGE.width - STAGE.safeInset - cam.s * b.x1 : b.x1 * (1 - cam.s);
    const txMax = coverX ? -STAGE.safeInset - cam.s * b.x0 : b.x0 * (1 - cam.s);
    const tyMin = coverY ? STAGE.height - STAGE.safeInset - cam.s * b.y1 : b.y1 * (1 - cam.s);
    const tyMax = coverY ? -STAGE.safeInset - cam.s * b.y0 : b.y0 * (1 - cam.s);
    const fx = 960 - STAGE.safeInset, fy = 560 - STAGE.safeInset;
    tr(camera, clamp(fx - cam.s * cam.cx, txMin, txMax), clamp(fy - cam.s * cam.cy, tyMin, tyMax), cam.s);
  }
  cursorRun(t, wps, { clicks, hideAt: outroStart + 0.1 });
  // focus ring + callout for the active step
  const active = steps.find((s) => t >= s.window.start && t < s.window.end + 0.0001) || null;
  const fb = q(".focus-box");
  const callout = q(".tour-callout");
  if (active) {
    const w = active.window;
    const inP = E.outCubic(seg(t, w.arrive - 0.1, w.arrive + 0.35));
    const outP = E.inCubic(seg(t, w.end - 0.3, w.end - 0.05));
    const vis = inP * (1 - (t > outroStart - 0.4 ? E.inCubic(seg(t, outroStart - 0.4, outroStart)) : outP));
    if (fb) {
      fb.style.left = (active.rect.x - 14) + "px";
      fb.style.top = (active.rect.y - 14) + "px";
      fb.style.width = (active.rect.width + 28) + "px";
      fb.style.height = (active.rect.height + 28) + "px";
      show(fb, vis); tr(fb, 0, 0, mix(1.04, 1, inP));
    }
    if (callout && active.callout) {
      callout.textContent = active.callout;
      place(callout, active.rect, active.rect.y > SAFE.height * 0.45 ? "above" : "below");
      show(callout, vis); tr(callout, 0, mix(14, 0, inP));
    } else if (callout) {
      show(callout, 0);
    }
  } else {
    if (fb) show(fb, 0);
    if (callout) show(callout, 0);
  }
}

function seekTaskChecklist(t) {
  const card = q('[data-role="task-card"]');
  if (card) {
    const p = E.outCubic(seg(t, 0.1, 0.85));
    card.style.opacity = String(clamp(p));
    card.style.transform = "translate3d(0," + (-50) + "%,0) translate3d(0," + mix(56, 0, p) + "px,0) scale(" + mix(0.975, 1, p) + ")";
  }
  const rows = qa(".task-row");
  const per = Math.max(0.55, (D - 2.1) / Math.max(1, rows.length));
  rows.forEach((row, i) => {
    const rowIn = E.outCubic(seg(t, 0.5 + i * 0.09, 1.0 + i * 0.09));
    show(row, rowIn);
    tr(row, mix(14, 0, rowIn), 0);
    const tickAt = 1.3 + i * per;
    const circle = row.querySelector(".tick circle");
    const path = row.querySelector(".tick path");
    const tickP = E.outCubic(seg(t, tickAt, tickAt + 0.4));
    if (path) path.style.strokeDashoffset = String(mix(24, 0, tickP));
    if (circle) circle.style.fillOpacity = String(mix(0.3, 1, tickP));
    const pop = 1 + 0.12 * bell(t, tickAt + 0.18, 0.22);
    const tick = row.querySelector(".tick");
    if (tick) tick.style.transform = "scale(" + pop + ")";
  });
  const label = q('[data-role="task-label"]');
  if (label) {
    const allDone = 1.3 + rows.length * per - per + 0.5;
    label.textContent = t > allDone ? (spec.content.doneLabel || "Done") : (spec.content.taskLabel || "Working on it");
  }
  applyCameraZoom(t, { x: SAFE.width / 2 - 200, y: SAFE.height / 2 - 150, width: 400, height: 300 }, { scale: 1.05, tIn: 0.3, inDur: Math.max(1.5, D - 1.4), noOut: true });
}

function seekPromptReveal(t) {
  const composer = q('[data-role="floating-composer"]');
  const send = q(".fc-send");
  const product = q('[data-role="reveal-product"]');
  const input = q(".fc-input");
  const cx = SAFE.width / 2, cy = SAFE.height / 2;
  const clickT = 1.45;
  const typeStart = 1.65;
  const typeEnd = D - 3.0;
  const sendArrive = D - 2.75;
  const clickSendT = D - 2.6;
  const revealStart = D - 2.25;
  // composer enter, then hand off to the reveal
  const enterP = E.outCubic(seg(t, 0.15, 0.85));
  const exitP = E.inOutCubic(seg(t, revealStart - 0.1, revealStart + 0.55));
  if (composer) {
    show(composer, enterP * (1 - E.inCubic(seg(t, revealStart, revealStart + 0.45))));
    tr(composer, 0, mix(46, 0, enterP) - 34 * exitP, mix(0.98, 1, enterP) * mix(1, 0.965, exitP));
  }
  const inputPoint = { x: cx - 380, y: cy - 38 };
  const sendPoint = { x: cx + 352, y: cy + 42 };
  cursorRun(t, [
    { t: 0.9, x: inputPoint.x + 260, y: inputPoint.y + 230 },
    { t: clickT - 0.08, x: inputPoint.x, y: inputPoint.y },
    { t: sendArrive - 0.55, x: inputPoint.x, y: inputPoint.y },
    { t: sendArrive, x: sendPoint.x, y: sendPoint.y }
  ], { clicks: [{ t: clickT, x: inputPoint.x, y: inputPoint.y }, { t: clickSendT, x: sendPoint.x, y: sendPoint.y }], hideAt: revealStart });
  setTyped(input, spec.content.typedText || "Design an interactive launch page", seg(t, typeStart, typeEnd), t, t > clickT && t < typeEnd + 0.2);
  if (send) tr(send, 0, 0, 1 - 0.07 * bell(t, clickSendT, 0.16));
  if (product) {
    const p = E.outCubic(seg(t, revealStart, revealStart + 1.15));
    show(product, p);
    tr(product, 0, mix(90, 0, p), mix(0.97, 1, p));
  }
}

function seekScreenWall(t) {
  const cells = qa(".wall-cell");
  cells.forEach(function (cell, i) {
    const order = Number(cell.getAttribute("data-wall-order") || 0);
    const at = 0.1 + order * 0.14;
    const p = E.outCubic(seg(t, at, at + 0.7));
    const pop = E.outBack(seg(t, at, at + 0.75));
    show(cell, p);
    cell.style.transform = "translate3d(0," + mix(46, 0, p) + "px,0) scale(" + mix(0.93, 1, pop) + ")";
  });
  artBuild(t, 0.5, 0.08, 0.5);
  // pull back from a tight start across the wall; slight lateral drift
  const camera = q(".safe-frame");
  if (camera) {
    const pull = E.inOutCubic(seg(t, 0.35, Math.max(1.8, D - 0.55)));
    const s = mix(1.16, 0.86, pull);
    const cxp = SAFE.width / 2 + mix(-130, 0, pull);
    const cyp = SAFE.height / 2 + mix(-90, 0, pull);
    const b = pageBounds();
    const txMin = STAGE.width - STAGE.safeInset - s * b.x1;
    const txMax = -STAGE.safeInset - s * b.x0;
    const tyMin = STAGE.height - STAGE.safeInset - s * b.y1;
    const tyMax = -STAGE.safeInset - s * b.y0;
    const fx = 960 - STAGE.safeInset, fy = 540 - STAGE.safeInset;
    tr(camera, clamp(fx - s * cxp, txMin, txMax), clamp(fy - s * cyp, tyMin, tyMax), s);
  }
}

// ---- synthetic artwork helpers -------------------------------------------

function artBuild(t, t0, per, dur) {
  qa("[data-art-build]").forEach(function (el) {
    const idx = Number(el.getAttribute("data-art-build") || 0);
    const at = t0 + idx * per;
    const drawLen = el.getAttribute("data-art-draw");
    if (drawLen) {
      const len = Number(drawLen);
      el.style.strokeDasharray = String(len);
      el.style.strokeDashoffset = String(mix(len, 0, E.outCubic(seg(t, at, at + (dur || 0.6) + 0.3))));
      el.style.opacity = t >= at ? "1" : "0";
    } else {
      const p = E.outCubic(seg(t, at, at + (dur || 0.55)));
      show(el, p);
      el.style.transform = "translate3d(0," + mix(16, 0, p) + "px,0)";
    }
  });
}

function artSpin(t) {
  qa("[data-art-spin]").forEach(function (el) {
    el.setAttribute("transform", "rotate(" + (t * 3).toFixed(2) + " 485 330)");
  });
}

function offTo(el, stopClass) {
  let x = 0, y = 0, node = el;
  while (node && !(node.classList && node.classList.contains(stopClass))) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return { x: x, y: y };
}

// ---- hero-prompt -----------------------------------------------------------

function seekHeroPrompt(t) {
  const logo = q('[data-role="hp-logo"]');
  const composer = q('[data-role="hp-composer"]');
  const art = q('[data-role="hero-art"]');
  const input = q(".hp-input");
  const send = q(".hp-send");
  const files = qa(".hp-file");
  const attachAt = 2.75;
  const typeStart = files.length ? 3.3 : 3.0;
  const typeEnd = Math.max(typeStart + 1.4, D - 4.6);
  const clickSendT = typeEnd + 0.4;
  const revealT = clickSendT + 0.5;
  if (logo) {
    const lIn = E.outBack(seg(t, 0.1, 0.8));
    const lOut = E.inOutCubic(seg(t, 1.05, 1.55));
    show(logo, seg(t, 0.1, 0.4) * (1 - seg(t, 1.1, 1.5)));
    logo.style.transform = "translate(-50%,-50%) translate3d(0," + mix(0, -190, lOut) + "px,0) scale(" + (mix(1.45, 1, lIn) * mix(1, 0.66, lOut)) + ")";
  }
  if (composer) {
    const cIn = E.outBack(seg(t, 1.4, 2.05));
    const cExit = E.inOutCubic(seg(t, revealT + 0.1, revealT + 0.7));
    show(composer, seg(t, 1.4, 1.7) * (1 - E.inCubic(seg(t, revealT + 0.25, revealT + 0.7))));
    composer.style.transform = "translate3d(0," + (mix(48, 0, cIn) - 64 * cExit) + "px,0) scale(" + (mix(0.94, 1, cIn) * mix(1, 0.96, cExit)) + ")";
  }
  files.forEach(function (file, i) {
    const at = attachAt + i * 0.28;
    const p = E.outBack(seg(t, at, at + 0.4));
    show(file, seg(t, at, at + 0.18));
    file.style.transform = "translate3d(0," + mix(14, 0, p) + "px,0) scale(" + mix(0.9, 1, p) + ")";
  });
  cursorRun(t, [
    { t: 2.0, x: 780, y: 730 },
    { t: 2.55, x: 514, y: 398 },
    { t: typeEnd + 0.05, x: 514, y: 398 },
    { t: clickSendT - 0.08, x: 1212, y: 514 }
  ], { clicks: [{ t: 2.62, x: 514, y: 398 }, { t: clickSendT, x: 1212, y: 514 }], hideAt: revealT + 0.05 });
  // typed prompt; after Send the text collapses into a single accent dot
  const collapseP = E.inOutCubic(seg(t, clickSendT + 0.12, clickSendT + 0.42));
  setTyped(input, spec.content.typedText || "Design something delightful", seg(t, typeStart, typeEnd), t, t > 2.62 && t < typeEnd + 0.2);
  if (input) show(input, 1 - collapseP);
  const dot = q('[data-role="hp-dot"]');
  if (dot) {
    const dotIn = E.outBack(seg(t, clickSendT + 0.3, clickSendT + 0.55));
    show(dot, seg(t, clickSendT + 0.3, clickSendT + 0.42) * (1 - E.inCubic(seg(t, revealT + 0.15, revealT + 0.4))));
    dot.style.transform = "scale(" + mix(0.3, 1, dotIn) + ")";
  }
  if (send) send.style.transform = "scale(" + (1 - 0.07 * bell(t, clickSendT, 0.16)) + ")";
  if (art) {
    const p = E.outCubic(seg(t, revealT, revealT + 1.1));
    show(art, p);
    art.style.transform = "translate3d(0," + mix(74, 0, p) + "px,0) scale(" + mix(0.985, 1, p) + ")";
  }
  artBuild(t, revealT + 0.3, 0.11, 0.6);
  artSpin(t);
  // centered white status card cycling working-gerunds over the building art
  const pills = qa('[data-role="hp-pill"]');
  if (pills.length) {
    const start = revealT + 0.85;
    const per = Math.max(0.85, (D - 0.45 - start) / pills.length);
    pills.forEach(function (pill, i) {
      const at = start + i * per;
      const inP = E.outBack(seg(t, at, at + 0.3));
      const outP = E.inCubic(seg(t, at + per - 0.16, at + per - 0.02));
      show(pill, seg(t, at, at + 0.12) * (1 - outP));
      pill.style.transform = "translate(-50%,-50%) translate3d(0," + mix(16, 0, inP) + "px,0) scale(" + (mix(0.88, 1, inP) * mix(1, 0.94, outP)) + ")";
    });
  }
  applyCameraZoom(t, { x: 560, y: 330, width: 610, height: 250 }, { scale: 1.05, tIn: 2.35, inDur: 2.0, tOut: revealT - 0.15, outDur: 0.65 });
}

// ---- agent-work -------------------------------------------------------------

function seekAgentWork(t) {
  const shell = q('[data-role="editor-shell"]');
  if (shell) show(shell, E.outCubic(seg(t, 0.02, 0.4)));
  const wordEl = q('[data-role="aw-word"]');
  const wordText = String(spec.content.statusWord || "Soldering");
  if (wordEl) {
    const p = seg(t, 0.55, 1.2);
    const n = Math.floor(wordText.length * clamp(p));
    wordEl.textContent = n > 0 ? wordText.slice(0, n) + "…" : "";
  }
  const status = q('[data-role="aw-status"]');
  if (status) show(status, seg(t, 0.5, 0.75));
  const spin = q(".aw-spin");
  if (spin) spin.style.transform = "rotate(" + (t * 150).toFixed(1) + "deg)";
  qa(".aw-chip").forEach(function (chip, i) {
    const at = 1.5 + i * 0.42;
    const p = E.outBack(seg(t, at, at + 0.45));
    show(chip, seg(t, at, at + 0.2));
    chip.style.transform = "translate3d(0," + mix(18, 0, p) + "px,0)";
  });
  const prog = q('[data-role="aw-progress"]');
  const progAt = 2.45;
  if (prog) {
    const p = E.outBack(seg(t, progAt, progAt + 0.5));
    show(prog, seg(t, progAt, progAt + 0.22));
    prog.style.transform = "translate3d(0," + mix(24, 0, p) + "px,0)";
  }
  const rows = qa(".aw-task");
  const tickStart = progAt + 0.75;
  const pullT = Math.max(tickStart + 1.2, D - 2.4);
  const per = rows.length ? Math.max(0.4, (pullT - 0.5 - tickStart) / rows.length) : 1;
  let done = 0;
  rows.forEach(function (row, i) {
    const at = tickStart + i * per;
    const tickP = E.outCubic(seg(t, at, at + 0.3));
    if (t >= at + 0.06) { row.classList.add("done"); done += 1; } else { row.classList.remove("done"); }
    const path = row.querySelector("[data-tick-path]");
    if (path) path.style.strokeDashoffset = String(mix(14, 0, tickP));
    const strike = row.querySelector(".aw-strike");
    if (strike) strike.style.transform = "scaleX(" + E.inOutCubic(seg(t, at + 0.04, at + 0.4)) + ")";
    const box = row.querySelector(".aw-box");
    if (box) box.style.transform = "scale(" + (1 + 0.16 * bell(t, at + 0.1, 0.2)) + ")";
  });
  const count = q('[data-role="aw-count"]');
  if (count) count.textContent = done + "/" + rows.length;
  const mini = q('[data-role="es-mini"]');
  if (mini) { const p = E.outCubic(seg(t, 0.5, 1.0)); show(mini, p); mini.style.transform = "translate3d(0," + mix(12, 0, p) + "px,0)"; }
  artBuild(t, tickStart + 0.5, per * 0.7, 0.6);
  artSpin(t);
  applyCameraZoom(t, { x: -60, y: 70, width: 560, height: 760 }, { scale: 1.62, tIn: -0.5, inDur: 0.2, tOut: pullT, outDur: 1.15, focusX: 560, focusY: 560 });
}

// ---- canvas-tour --------------------------------------------------------------

let ctWidthsCache = null;

function seekCanvasTour(t) {
  const shell = q('[data-role="editor-shell"]');
  if (shell) show(shell, E.outCubic(seg(t, 0.02, 0.4)));
  const panel = q('[data-role="es-panel"]');
  if (panel) {
    const p = E.outCubic(seg(t, 0.15, 0.75));
    show(panel, p);
    panel.style.transform = "translate3d(" + mix(-36, 0, p) + "px,0,0)";
  }
  const mini = q('[data-role="es-mini"]');
  if (mini) show(mini, E.outCubic(seg(t, 0.6, 1.1)));
  const phone = q('[data-role="phone"]');
  if (phone) {
    const p = E.outCubic(seg(t, 0.25, 1.0));
    show(phone, p);
    phone.style.transform = "translate(-50%,-50%) translate3d(0," + mix(54, 0, p) + "px,0) scale(0.92)";
  }
  artBuild(t, 0.25, 0.07, 0.5);
  artSpin(t);
  const canvas = q('[data-role="es-canvas"]');
  const cb = canvas
    ? { x: canvas.offsetLeft - STAGE.safeInset, y: canvas.offsetTop - STAGE.safeInset, w: canvas.offsetWidth, h: canvas.offsetHeight }
    : { x: -96, y: 20, w: 1920, h: 964 };
  // Default camera steps: phone mode tours the device; canvas mode tours
  // thirds of the artwork.
  const phoneSteps = [
    { x: 0.36, y: 0.04, width: 0.28, height: 0.52 },
    { x: 0.36, y: 0.48, width: 0.28, height: 0.5 }
  ];
  const canvasSteps = [
    { x: 0.07, y: 0.1, width: 0.36, height: 0.55 },
    { x: 0.5, y: 0.16, width: 0.34, height: 0.42 },
    { x: 0.3, y: 0.5, width: 0.42, height: 0.44 }
  ];
  const rawSteps = (spec.steps && spec.steps.length
    ? spec.steps
    : (spec.content.device === "phone" ? phoneSteps : canvasSteps));
  const steps = rawSteps.map(function (s) {
    const fx = s.x > 1.5 ? s.x / 1160 : s.x;
    const fy = s.y > 1.5 ? s.y / 730 : s.y;
    const fw = s.width > 1.5 ? s.width / 1160 : s.width;
    const fh = s.height > 1.5 ? s.height / 730 : s.height;
    return { x: cb.x + fx * cb.w, y: cb.y + fy * cb.h, width: fw * cb.w, height: fh * cb.h };
  });
  const T0 = 1.0;
  const outroStart = D - 1.05;
  const per = Math.max(0.9, (outroStart - T0) / steps.length);
  const center = { s: 1, cx: SAFE.width / 2, cy: SAFE.height / 2 };
  const kfs = [{ t: 0, s: center.s, cx: center.cx, cy: center.cy }, { t: T0, s: center.s, cx: center.cx, cy: center.cy }];
  const wps = [];
  const clicks = [];
  steps.forEach(function (r, i) {
    const stepStart = T0 + i * per;
    const arrive = stepStart + Math.min(0.75, per * 0.45);
    const scale = clamp(620 / Math.max(180, r.height), 1.18, 1.6);
    const prev = kfs[kfs.length - 1];
    kfs.push({ t: stepStart, s: prev.s, cx: prev.cx, cy: prev.cy });
    kfs.push({ t: arrive, s: scale, cx: r.x + r.width / 2, cy: r.y + r.height / 2 });
    const px = r.x + r.width * 0.6, py = r.y + r.height * 0.62;
    if (i === 0) wps.push({ t: T0 - 0.05, x: px + 220, y: py + 190 });
    else wps.push({ t: stepStart, x: wps[wps.length - 1].x, y: wps[wps.length - 1].y });
    wps.push({ t: arrive, x: px, y: py });
    clicks.push({ t: arrive + 0.08, x: px, y: py });
  });
  const lastKf = kfs[kfs.length - 1];
  kfs.push({ t: outroStart, s: lastKf.s, cx: lastKf.cx, cy: lastKf.cy });
  kfs.push({ t: D - 0.15, s: center.s, cx: center.cx, cy: center.cy });
  let cam = kfs[kfs.length - 1];
  for (let i = 0; i < kfs.length - 1; i++) {
    if (t <= kfs[i + 1].t) {
      const p = E.inOutCubic(seg(t, kfs[i].t, kfs[i + 1].t));
      cam = { s: mix(kfs[i].s, kfs[i + 1].s, p), cx: mix(kfs[i].cx, kfs[i + 1].cx, p), cy: mix(kfs[i].cy, kfs[i + 1].cy, p) };
      break;
    }
  }
  const camera = q(".safe-frame");
  if (camera) {
    const b = pageBounds();
    const txMin = STAGE.width - STAGE.safeInset - cam.s * b.x1;
    const txMax = -STAGE.safeInset - cam.s * b.x0;
    const tyMin = STAGE.height - STAGE.safeInset - cam.s * b.y1;
    const tyMax = -STAGE.safeInset - cam.s * b.y0;
    const fx = 960 - STAGE.safeInset, fy = 540 - STAGE.safeInset;
    tr(camera, clamp(fx - cam.s * cam.cx, txMin, txMax), clamp(fy - cam.s * cam.cy, tyMin, tyMax), cam.s);
  }
  cursorRun(t, wps, { clicks: clicks, hideAt: outroStart });
  // floating tool pill: morphs width + label per step (the signature beat)
  const pill = q('[data-role="ct-pill"]');
  const tools = qa(".ct-tool");
  if (pill && tools.length) {
    if (!ctWidthsCache) {
      // offsetWidth: layout px, immune to the stage preview-scale transform.
      ctWidthsCache = tools.map(function (el) {
        el.style.display = "inline-flex";
        return el.offsetWidth + 58;
      });
    }
    const widths = ctWidthsCache;
    const active = Math.max(0, Math.min(tools.length - 1, Math.floor((t - T0) / per)));
    const swapT = T0 + active * per;
    const wPrev = widths[Math.max(0, active - 1)];
    const morph = E.outBack(seg(t, swapT + 0.05, swapT + 0.45));
    pill.style.width = mix(wPrev, widths[active], active === 0 ? 1 : morph).toFixed(1) + "px";
    pill.style.left = "1080px";
    pill.style.top = "176px";
    const vis = E.outCubic(seg(t, T0 + 0.15, T0 + 0.55)) * (1 - E.inCubic(seg(t, outroStart, outroStart + 0.35)));
    show(pill, vis);
    pill.style.transform = "translate3d(0," + mix(14, 0, vis) + "px,0) scale(" + (1 + 0.045 * bell(t, swapT + 0.22, 0.25)) + ")";
    tools.forEach(function (tool, i) {
      const on = i === active ? E.outCubic(seg(t, swapT + (i === 0 ? 0.15 : 0.08), swapT + 0.4)) : 0;
      // display:none keeps hidden tools out of scrollWidth (QC text-overflow)
      tool.style.display = i === active ? "inline-flex" : "none";
      show(tool, on);
      tool.style.transform = "translate3d(0," + mix(8, 0, on) + "px,0)";
    });
  }
}

// ---- tweaks-panel --------------------------------------------------------------

function seekTweaks(t) {
  const phone = q('[data-role="phone"]');
  if (phone) {
    const p = E.outCubic(seg(t, 0.1, 0.85));
    show(phone, p);
    phone.style.transform = "translate3d(0," + mix(60, 0, p) + "px,0)";
  }
  const card = q('[data-role="tw-card"]');
  if (card) {
    const p = E.outBack(seg(t, 0.35, 0.95));
    show(card, seg(t, 0.35, 0.6));
    card.style.transform = "translate3d(0," + mix(40, 0, p) + "px,0) scale(" + mix(0.96, 1, p) + ")";
  }
  qa(".tw-sw").forEach(function (sw, i) {
    const p = E.outCubic(seg(t, 0.7 + i * 0.05, 1.05 + i * 0.05));
    show(sw, p);
    sw.style.transform = "translate3d(0," + mix(12, 0, p) + "px,0)";
  });
  qa(".tw-slider").forEach(function (sl, i) {
    const p = E.outCubic(seg(t, 1.05 + i * 0.12, 1.5 + i * 0.12));
    show(sl, p);
    sl.style.transform = "translate3d(0," + mix(14, 0, p) + "px,0)";
  });
  const themes = spec.content._themes || [];
  const pickName = String(spec.content.pickTheme || "Moss");
  let pick = 1;
  themes.forEach(function (th, i) { if (th.name === pickName) pick = i; });
  const sws = qa(".tw-sw");
  const clickT = 2.35;
  const swPt = sws[pick] ? offTo(sws[pick], "tw-stage") : { x: 1100, y: 320 };
  const swClick = { x: swPt.x - STAGE.safeInset + 23, y: swPt.y - STAGE.safeInset + 23 };
  // slider drag: knob of slider 0
  const knob = q('[data-slider-index="0"] .tw-knob');
  const track = q('[data-slider-index="0"] .tw-track');
  const dragFrom = 0.5, dragTo = 0.74;
  const dragStart = 3.7, dragEnd = 4.6;
  let knobPt = { x: 1240, y: 560 };
  if (knob && track) {
    const tp = offTo(track, "tw-stage");
    knobPt = { x: tp.x - STAGE.safeInset + track.offsetWidth * dragFrom, y: tp.y - STAGE.safeInset + 3 };
  }
  const dragP = E.inOutCubic(seg(t, dragStart, dragEnd));
  const frac = mix(dragFrom, dragTo, dragP);
  // optional dark-mode beat after the slider drag
  const darkToggle = q('[data-role="tw-toggle"]');
  const darkClickT = dragEnd + 1.0;
  const darkOn = darkToggle && t >= darkClickT;
  const wps = [
    { t: 1.3, x: swClick.x + 280, y: swClick.y + 320 },
    { t: clickT - 0.12, x: swClick.x, y: swClick.y },
    { t: dragStart - 0.45, x: swClick.x, y: swClick.y },
    { t: dragStart, x: knobPt.x, y: knobPt.y },
    { t: dragEnd, x: knobPt.x + (track ? track.offsetWidth : 380) * (dragTo - dragFrom), y: knobPt.y }
  ];
  const clicks = [{ t: clickT, x: swClick.x, y: swClick.y }];
  if (darkToggle) {
    const tp = offTo(darkToggle, "tw-stage");
    const togglePt = { x: tp.x - STAGE.safeInset + 26, y: tp.y - STAGE.safeInset + 15 };
    wps.push({ t: darkClickT - 0.25, x: togglePt.x, y: togglePt.y });
    clicks.push({ t: darkClickT, x: togglePt.x, y: togglePt.y });
  }
  cursorRun(t, wps, { clicks: clicks, hideAt: D - 0.9 });
  // theme switch on click
  const themed = t >= clickT;
  sws.forEach(function (sw, i) {
    sw.classList.toggle("on", themed ? i === pick : i === 0);
  });
  const artEl = q(".art-mobile-music");
  if (artEl && themes.length) {
    const th = themes[themed ? pick : 0];
    if (darkOn) {
      artEl.style.setProperty("--m-bg1", "#22251e");
      artEl.style.setProperty("--m-bg2", "#2d3126");
      artEl.style.setProperty("--m-ink", "#e9ede2");
      artEl.style.setProperty("--m-acc", th.acc);
    } else {
      artEl.style.setProperty("--m-bg1", th.bg1);
      artEl.style.setProperty("--m-bg2", th.bg2);
      artEl.style.setProperty("--m-ink", th.ink);
      artEl.style.setProperty("--m-acc", th.acc);
    }
  }
  if (card) card.classList.toggle("dark", Boolean(darkOn));
  if (darkToggle) {
    const knobEl = darkToggle.querySelector("b");
    if (knobEl) knobEl.style.transform = "translate3d(" + mix(0, 22, E.outBack(seg(t, darkClickT, darkClickT + 0.35))) + "px,0,0)";
  }
  const dim = q('[data-role="tw-dim"]');
  if (dim) {
    const at = darkClickT + 0.12;
    const inP = E.outBack(seg(t, at, at + 0.3));
    const outP = E.inCubic(seg(t, at + 1.0, at + 1.25));
    show(dim, seg(t, at, at + 0.12) * (1 - outP));
    dim.style.transform = "translate(-50%,-50%) translate3d(0," + mix(14, 0, inP) + "px,0) scale(" + mix(0.9, 1, inP) + ")";
  }
  if (phone) {
    const bounce = 1 + 0.012 * bell(t, clickT + 0.16, 0.3);
    const pIn = E.outCubic(seg(t, 0.1, 0.85));
    phone.style.transform = "translate3d(0," + mix(60, 0, pIn) + "px,0) scale(" + bounce + ")";
  }
  artBuild(t, 0.4, 0.12, 0.55);
  // slider knob + value
  if (knob && track) {
    knob.style.left = (frac * 100).toFixed(2) + "%";
    const fill = q('[data-slider-index="0"] .tw-fill');
    if (fill) fill.style.width = (frac * 100).toFixed(2) + "%";
    const val = q('[data-role="tw-val-0"]');
    if (val) val.textContent = Math.round(mix(100, 118, dragP)) + "%";
  }
  applyCameraZoom(t, { x: 920, y: 140, width: 520, height: 560 }, { scale: 1.16, tIn: 1.7, inDur: 1.0, tOut: D - 1.05, outDur: 0.9 });
}

// ---- comment-edit --------------------------------------------------------------

function seekCommentEdit(t) {
  const art = q(".ce-art");
  if (art) {
    const p = E.outCubic(seg(t, 0.05, 0.6));
    show(art, p);
    art.style.transform = "scale(" + mix(1.643, 1.66, p) + ")";
  }
  artBuild(t, 0.2, 0.07, 0.5);
  const toolpill = q(".ce-toolpill");
  if (toolpill) {
    const p = E.outBack(seg(t, 0.55, 1.0));
    show(toolpill, seg(t, 0.55, 0.8));
    toolpill.style.transform = "translate3d(0," + mix(-16, 0, p) + "px,0)";
  }
  const bubble = q('[data-role="ce-bubble"]');
  const typeStart = 1.45;
  const typeEnd = typeStart + 1.1;
  const clickT = typeEnd + 0.65;
  const collapseT = clickT + 0.28;
  if (bubble) {
    const inP = E.outBack(seg(t, 1.05, 1.6));
    const outP = E.inCubic(seg(t, collapseT, collapseT + 0.3));
    show(bubble, seg(t, 1.05, 1.3) * (1 - outP));
    bubble.style.transform = "translate3d(0," + mix(22, 0, inP) + "px,0) scale(" + (mix(0.92, 1, inP) * mix(1, 0.9, outP)) + ")";
  }
  // the comment text types inside the box, then the action button is clicked
  setTyped(q(".ce-box"), spec.content.commentText || "Could this be a line chart instead?", seg(t, typeStart, typeEnd), t, t > typeStart - 0.15 && t < typeEnd + 0.3);
  const actionBtn = q('[data-role="ce-send"]') || q('[data-role="ce-queue"]');
  if (actionBtn) actionBtn.style.transform = "scale(" + (1 - 0.07 * bell(t, clickT, 0.15)) + ")";
  const doneChip = q('[data-role="ce-done"]');
  if (doneChip) {
    const p = E.outBack(seg(t, collapseT + 0.18, collapseT + 0.6));
    show(doneChip, seg(t, collapseT + 0.18, collapseT + 0.35) * (1 - E.inCubic(seg(t, D - 0.85, D - 0.5))));
    doneChip.style.transform = "translate3d(0," + mix(10, 0, p) + "px,0) scale(" + mix(0.88, 1, p) + ")";
  }
  // click point: resolve the action button position at runtime
  let queuePt = { x: 430 + 440 - 70 - 96, y: 300 + 230 - 96 };
  if (actionBtn) {
    const bp = offTo(actionBtn, "ce-stage");
    queuePt = { x: bp.x - STAGE.safeInset + actionBtn.offsetWidth / 2, y: bp.y - STAGE.safeInset + actionBtn.offsetHeight / 2 };
  }
  cursorRun(t, [
    { t: typeEnd - 0.2, x: queuePt.x + 320, y: queuePt.y + 260 },
    { t: clickT - 0.15, x: queuePt.x, y: queuePt.y }
  ], { clicks: [{ t: clickT, x: queuePt.x, y: queuePt.y }], hideAt: collapseT + 0.5 });
  // chart morph: bars flatten, line draws, dots pop, metric counts
  const m0 = collapseT + 0.55;
  qa("[data-chart-bar]").forEach(function (bar, i) {
    const p = E.inOutCubic(seg(t, m0 + i * 0.035, m0 + 0.5 + i * 0.035));
    const buildP = E.outCubic(seg(t, 0.2 + Number(bar.getAttribute("data-art-build") || 0) * 0.07, 0.75 + Number(bar.getAttribute("data-art-build") || 0) * 0.07));
    bar.style.opacity = String(clamp(buildP));
    bar.style.transform = "translate3d(0,0,0) scaleY(" + mix(1, 0.04, p) * clamp(buildP, 0.001, 1) + ")";
  });
  const line = q("[data-chart-line]");
  if (line) {
    const len = Number(line.getAttribute("data-art-draw") || 640);
    line.style.strokeDasharray = String(len);
    line.style.strokeDashoffset = String(mix(len, 0, E.inOutCubic(seg(t, m0 + 0.3, m0 + 1.5))));
    line.style.opacity = t >= m0 + 0.25 ? "1" : "0";
  }
  qa("[data-chart-dot]").forEach(function (dot, i) {
    const p = E.outBack(seg(t, m0 + 0.5 + i * 0.2, m0 + 0.8 + i * 0.2));
    dot.style.opacity = String(clamp(seg(t, m0 + 0.5 + i * 0.2, m0 + 0.6 + i * 0.2)));
    dot.style.transform = "scale(" + mix(0.3, 1, p) + ")";
    dot.style.transformOrigin = dot.getAttribute("cx") + "px " + dot.getAttribute("cy") + "px";
  });
  const metric = q("[data-art-metric]");
  if (metric) {
    const raw = String(metric.getAttribute("data-art-metric") || "");
    const num = Number(raw.replace(/[^0-9]/g, ""));
    if (raw && Number.isFinite(num)) {
      const value = Math.round(mix(Math.round(num * 0.55), num, E.outCubic(seg(t, m0 + 0.3, m0 + 1.6))));
      const grouped = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      metric.textContent = grouped + (raw.indexOf("+") !== -1 ? "+" : "");
    }
  }
  applyCameraZoom(t, { x: 250, y: 190, width: 700, height: 500 }, { scale: 1.26, tIn: m0 - 0.25, inDur: 0.95, tOut: D - 1.0, outDur: 0.85 });
}

// ---- ask-popover ----------------------------------------------------------------

function seekAskPopover(t) {
  const bar = q('[data-role="ap-bar"]');
  if (bar) {
    const p = E.outCubic(seg(t, 0.08, 0.6));
    show(bar, p);
    bar.style.transform = "translate3d(0," + mix(-46, 0, p) + "px,0)";
  }
  artBuild(t, 0, 0.02, 0.3);
  artSpin(t);
  const pop = q('[data-role="ap-pop"]');
  const typeStart = 1.55;
  const typeEnd = Math.max(typeStart + 1.2, D - 1.9);
  const clickSendT = typeEnd + 0.5;
  if (pop) {
    const p = E.outBack(seg(t, 0.55, 1.1));
    show(pop, seg(t, 0.55, 0.8));
    pop.style.transform = "translate3d(0," + mix(-18, 0, p) + "px,0) scale(" + mix(0.95, 1, p) + ")";
  }
  setTyped(q(".ap-box"), spec.content.typedText || "Add tweakable controls for this page", seg(t, typeStart, typeEnd), t, t > 1.35 && t < typeEnd + 0.2);
  const sendBtn = q('[data-role="ap-send"]');
  let sendPt = { x: 1190, y: 420 };
  if (sendBtn) {
    const bp = offTo(sendBtn, "ap-stage");
    sendPt = { x: bp.x - STAGE.safeInset + sendBtn.offsetWidth / 2, y: bp.y - STAGE.safeInset + sendBtn.offsetHeight / 2 };
  }
  const boxPt = { x: sendPt.x - 240, y: sendPt.y - 160 };
  cursorRun(t, [
    { t: 0.85, x: boxPt.x + 260, y: boxPt.y + 330 },
    { t: 1.3, x: boxPt.x, y: boxPt.y },
    { t: typeEnd + 0.05, x: boxPt.x, y: boxPt.y },
    { t: clickSendT - 0.1, x: sendPt.x, y: sendPt.y }
  ], { clicks: [{ t: 1.4, x: boxPt.x, y: boxPt.y }, { t: clickSendT, x: sendPt.x, y: sendPt.y }], hideAt: D - 0.35 });
  if (sendBtn) sendBtn.style.transform = "scale(" + (1 - 0.07 * bell(t, clickSendT, 0.15)) + ")";
  applyCameraZoom(t, { x: 700, y: 130, width: 760, height: 460 }, { scale: 1.07, tIn: 0.3, inDur: 1.4, tOut: D - 0.8, outDur: 0.7 });
}

// ---- menu-reveal ----------------------------------------------------------------

function seekMenuReveal(t) {
  const art = q(".mr-art");
  if (art) {
    const p = E.outCubic(seg(t, 0.02, 0.5));
    show(art, p);
  }
  artBuild(t, 0, 0.02, 0.3);
  const bar = q('[data-role="mr-bar"]');
  if (bar) {
    const p = E.outBack(seg(t, 0.25, 0.75));
    show(bar, seg(t, 0.25, 0.45));
    bar.style.transform = "translate3d(0," + mix(-22, 0, p) + "px,0)";
  }
  const exportBtn = q('[data-role="mr-export"]');
  const clickT = 1.5;
  let exportPt = { x: 1430, y: 60 };
  if (exportBtn) {
    const bp = offTo(exportBtn, "mr-stage");
    exportPt = { x: bp.x - STAGE.safeInset + exportBtn.offsetWidth / 2, y: bp.y - STAGE.safeInset + exportBtn.offsetHeight / 2 };
  }
  if (exportBtn) exportBtn.style.transform = "scale(" + (1 - 0.06 * bell(t, clickT, 0.15)) + ")";
  const menu = q('[data-role="mr-menu"]');
  const menuAt = clickT + 0.16;
  if (menu) {
    const p = E.outBack(seg(t, menuAt, menuAt + 0.45));
    show(menu, seg(t, menuAt, menuAt + 0.2));
    menu.style.transform = "translate3d(0," + mix(-14, 0, p) + "px,0) scale(" + mix(0.96, 1, p) + ")";
  }
  const items = qa(".mr-item");
  items.forEach(function (item, i) {
    const at = menuAt + 0.18 + i * 0.13;
    const p = E.outCubic(seg(t, at, at + 0.4));
    show(item, p);
    item.style.transform = "translate3d(" + mix(-14, 0, p) + "px,0,0)";
  });
  const lastPt = items.length ? (function () {
    const ip = offTo(items[items.length - 1], "mr-stage");
    return { x: ip.x - STAGE.safeInset + 120, y: ip.y - STAGE.safeInset + 30 };
  })() : { x: exportPt.x - 80, y: exportPt.y + 320 };
  cursorRun(t, [
    { t: 0.7, x: exportPt.x - 320, y: exportPt.y + 380 },
    { t: clickT - 0.12, x: exportPt.x, y: exportPt.y },
    { t: menuAt + 0.5, x: exportPt.x, y: exportPt.y },
    { t: Math.min(D - 1.0, menuAt + 1.5), x: lastPt.x, y: lastPt.y }
  ], { clicks: [{ t: clickT, x: exportPt.x, y: exportPt.y }], hideAt: D - 0.4 });
  applyCameraZoom(t, { x: 980, y: 0, width: 700, height: 560 }, { scale: 1.08, tIn: clickT - 0.2, inDur: 1.0, tOut: D - 0.75, outDur: 0.65 });
}

// ---- status-word ----------------------------------------------------------------

function seekStatusWord(t) {
  const row = q('[data-role="sw-row"]');
  const word = q('[data-role="sw-word"]');
  const full = word ? String(word.getAttribute("data-word") || "Polishing") : "";
  if (word) {
    const p = seg(t, 0.22, 0.85);
    const n = Math.floor(full.length * clamp(p));
    word.textContent = n > 0 ? full.slice(0, n) + "…" : "";
  }
  if (row) {
    const inP = E.outCubic(seg(t, 0.08, 0.45));
    const outP = E.inCubic(seg(t, D - 0.4, D - 0.1));
    show(row, inP * (1 - outP));
    row.style.transform = "translate3d(0," + mix(18, 0, inP) + "px,0) scale(" + mix(1, 1.03, seg(t, 0.4, D)) + ")";
  }
  const spin = q(".sw-spin");
  if (spin) spin.style.transform = "rotate(" + (t * 170).toFixed(1) + "deg)";
}

function seekChatPrompt(t) {
  const prompt = stageTarget("prompt");
  const send = stageTarget("send");
  const sendCx = send.x + send.width / 2, sendCy = send.y + send.height / 2;
  const promptCx = prompt.x + 30, promptCy = prompt.y + prompt.height * 0.4;
  const clickPromptT = 1.7;
  const typeStart = 1.95;
  const typeEnd = D - 2.05;
  const sendArrive = D - 1.35;
  const clickSendT = D - 1.2;
  cursorRun(t, [
    { t: 1.05, x: promptCx + 260, y: promptCy + 240 },
    { t: clickPromptT - 0.1, x: promptCx, y: promptCy },
    { t: sendArrive - 0.75, x: promptCx, y: promptCy },
    { t: sendArrive, x: sendCx + 5, y: sendCy + 7 }
  ], { clicks: [{ t: clickPromptT, x: promptCx, y: promptCy }, { t: clickSendT, x: sendCx + 5, y: sendCy + 7 }], hideAt: D - 0.45 });
  setTyped(q(".chatgpt-input"), spec.content.typedText || "Draft a launch video for our new AI workspace", seg(t, typeStart, typeEnd), t, t > clickPromptT && t < typeEnd + 0.2);
  const focusIn = E.outCubic(seg(t, clickPromptT - 0.15, clickPromptT + 0.4));
  setFocusBox(prompt, 18, focusIn * 0.55 * (1 - E.inCubic(seg(t, clickSendT, clickSendT + 0.4))), mix(1.015, 1, focusIn));
  const sendBtn = q(".chatgpt-send");
  if (sendBtn) tr(sendBtn, 0, 0, 1 - 0.08 * bell(t, clickSendT, 0.16));
  const cam = spec.camera || {};
  applyCameraZoom(t, prompt, { scale: Number(cam.scale || 1.5), tIn: 1.35, inDur: 1.15, tOut: D - 0.85, outDur: 0.8, focusX: Number(cam.focusX || 960), focusY: Number(cam.focusY || 600) });
}

window.scene = { duration: D, fps: 30, width: 1920, height: 1080 };
updatePreviewScale();
window.addEventListener("resize", updatePreviewScale);
window.seekTo = (t) => {
  reset();
  applyEntrance(t);
  if (spec.template === "auto-type-input") seekAutoType(t);
  else if (spec.template === "form-fill-submit") seekForm(t);
  else if (spec.template === "focus-zoom") seekFocus(t);
  else if (spec.template === "control-morph") seekMorph(t);
  else if (spec.template === "page-transition") seekTransition(t);
  else if (spec.template === "data-refresh") seekData(t);
  else if (spec.template === "chat-prompt-send") seekChatPrompt(t);
  else if (spec.template === "title-card") seekTitleCard(t);
  else if (spec.template === "screenshot-tour") seekTour(t);
  else if (spec.template === "task-checklist") seekTaskChecklist(t);
  else if (spec.template === "prompt-reveal") seekPromptReveal(t);
  else if (spec.template === "screen-wall") seekScreenWall(t);
  else if (spec.template === "hero-prompt") seekHeroPrompt(t);
  else if (spec.template === "agent-work") seekAgentWork(t);
  else if (spec.template === "canvas-tour") seekCanvasTour(t);
  else if (spec.template === "tweaks-panel") seekTweaks(t);
  else if (spec.template === "comment-edit") seekCommentEdit(t);
  else if (spec.template === "status-word") seekStatusWord(t);
  else if (spec.template === "ask-popover") seekAskPopover(t);
  else if (spec.template === "menu-reveal") seekMenuReveal(t);
  else seekCta(t);
};
// Embedding contract: hosts (galleries, players) can drive the shot across
// origin boundaries where direct contentWindow access is blocked.
window.addEventListener("message", function (event) {
  const data = event.data || {};
  if (data.type === "launch-seek" && typeof data.t === "number") window.seekTo(data.t);
  if (data.type === "launch-ping" && event.source) {
    event.source.postMessage({ type: "launch-scene", duration: window.scene.duration }, "*");
  }
});
const params = new URLSearchParams(location.search);
window.seekTo(Number(params.get("t") || 0));
if (params.get("play") === "1") {
  const start = performance.now();
  function tick(now) { window.seekTo(((now - start) / 1000) % window.scene.duration); requestAnimationFrame(tick); }
  requestAnimationFrame(tick);
}
})();