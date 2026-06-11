(() => {
// Self-contained QC: open index.html?qc=1&times=0,1,2 and read the
// <script id="qc-report" type="application/json"> node (or window.__QC_REPORT__).
function effectiveOpacity(el) {
  let node = el, opacity = 1;
  while (node && node.nodeType === 1) {
    opacity *= Number(getComputedStyle(node).opacity || "1");
    node = node.parentElement;
  }
  return opacity;
}
function area(r) { return Math.max(0, r.width) * Math.max(0, r.height); }
function intersect(a, b) {
  const x1 = Math.max(a.x, b.x), y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.width, b.x + b.width), y2 = Math.min(a.y + a.height, b.y + b.height);
  return { x: x1, y: y1, width: Math.max(0, x2 - x1), height: Math.max(0, y2 - y1) };
}
window.__runLaunchQC = (times) => {
  const stage = document.querySelector("[data-composition-id]");
  const samples = [];
  let total = 0;
  for (const time of times) {
    window.seekTo(time);
    const issues = [];
    const stageRect = stage.getBoundingClientRect();
    let cameraScale = 1;
    try {
      const m = new DOMMatrixReadOnly(getComputedStyle(document.querySelector(".safe-frame")).transform);
      cameraScale = Math.hypot(m.a, m.b) || 1;
    } catch {}
    const els = [...document.querySelectorAll("[data-qc]")].map((el, uid) => {
      const rect = el.getBoundingClientRect();
      return {
        uid, el,
        sel: el.id ? "#" + el.id : "." + String(el.className).split(/\s+/)[0],
        role: el.getAttribute("data-role") || "",
        qc: el.getAttribute("data-qc") || "",
        contain: el.getAttribute("data-contain") || "",
        group: el.getAttribute("data-overlap-group") || "",
        rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
        visible: rect.width > 0 && rect.height > 0 && getComputedStyle(el).visibility !== "hidden" && effectiveOpacity(el) > 0.05,
      };
    });
    const zoomed = cameraScale > 1.01;
    for (const item of els) {
      if (!item.visible) continue;
      const r = item.rect;
      if (!zoomed && item.contain === "strict") {
        if (r.x < stageRect.x - 1 || r.y < stageRect.y - 1 || r.x + r.width > stageRect.x + stageRect.width + 1 || r.y + r.height > stageRect.y + stageRect.height + 1) {
          issues.push({ code: "STRICT_CONTAINMENT", selector: item.sel, role: item.role });
        }
      }
      if ((item.qc === "text" || item.qc === "control" || item.qc === "overlay") && item.el.scrollWidth > item.el.clientWidth + 3) {
        issues.push({ code: "TEXT_OVERFLOW", selector: item.sel, role: item.role, scrollWidth: item.el.scrollWidth, clientWidth: item.el.clientWidth });
      }
      const tf = item.el.style.transform || "";
      if (tf.indexOf("NaN") !== -1) issues.push({ code: "NAN_TRANSFORM", selector: item.sel, role: item.role });
    }
    const solid = els.filter((i) => i.visible && i.qc !== "cursor" && i.qc !== "focus" && i.qc !== "overlay");
    for (let i = 0; i < solid.length; i++) {
      for (let j = i + 1; j < solid.length; j++) {
        const a = solid[i], b = solid[j];
        if (a.group && a.group === b.group) continue;
        if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
        const overlap = area(intersect(a.rect, b.rect));
        const smaller = Math.min(area(a.rect), area(b.rect));
        if (smaller > 0 && overlap / smaller > 0.18) {
          issues.push({ code: "UNAPPROVED_OVERLAP", selectors: [a.sel, b.sel], ratio: Number((overlap / smaller).toFixed(3)) });
        }
      }
    }
    total += issues.length;
    samples.push({ time, cameraScale: Number(cameraScale.toFixed(3)), issues });
  }
  const report = { ok: total === 0, issueCount: total, samples };
  window.__QC_REPORT__ = report;
  let tag = document.getElementById("qc-report");
  if (!tag) {
    tag = document.createElement("script");
    tag.id = "qc-report";
    tag.type = "application/json";
    document.body.appendChild(tag);
  }
  tag.textContent = JSON.stringify(report);
  document.title = (report.ok ? "QCOK " : "QCFAIL ") + document.title.replace(/^QC(OK|FAIL) /, "");
  return report;
};
const params = new URLSearchParams(location.search);
if (params.get("qc") === "1") {
  const times = (params.get("times") || "0,1,2,3,4,5")
    .split(",").map(Number).filter(Number.isFinite);
  window.__runLaunchQC(times);
  window.seekTo(Number(params.get("t") || 0));
}
})();