(function () {
  "use strict";

  let panel = null;
  let canvasWrap = null;
  let canvas = null;
  let ctx = null;
  let toolbar = null;
  let watermark = null;
  let toggleBtn = null;
  let tabDraw = null;
  let tabText = null;
  let paneDraw = null;
  let paneText = null;
  let sizeBtn = null;

  let isOpen = false;
  let activeTab = "draw"; // "draw" | "text"
  let isExpanded = false;
  let isDrawing = false;
  let mode = "pen"; // "pen" | "eraser"
  let penColor = "#111827";
  let penWidth = 2.6;
  let eraserWidth = 24;

  // Stroke stack for undo & high-DPI redraw
  let strokes = [];
  let activeStroke = null;
  let dpr = 1;

  function effectiveColor(strokeColor) {
    if (strokeColor === "#111827" && document.documentElement.getAttribute("data-theme") === "dark") {
      return "#f8fafc";
    }
    return strokeColor;
  }

  function resizeCanvas() {
    if (!canvas || !ctx || !canvasWrap || !isOpen || activeTab !== "draw") return;
    const rect = canvasWrap.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawAll();
  }

  function drawStroke(s) {
    if (!ctx || !s || !s.points.length) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (s.mode === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.lineWidth = s.width;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = effectiveColor(s.color);
      ctx.lineWidth = s.width;
    }

    if (s.points.length === 1) {
      const p = s.points[0];
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, ctx.lineWidth / 2), 0, Math.PI * 2);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(s.points[0].x, s.points[0].y);
    for (let i = 1; i < s.points.length - 1; i++) {
      const midX = (s.points[i].x + s.points[i + 1].x) / 2;
      const midY = (s.points[i].y + s.points[i + 1].y) / 2;
      ctx.quadraticCurveTo(s.points[i].x, s.points[i].y, midX, midY);
    }
    const last = s.points[s.points.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
    ctx.restore();
  }

  function redrawAll() {
    if (!ctx || !canvas) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    for (let i = 0; i < strokes.length; i++) {
      drawStroke(strokes[i]);
    }
    if (activeStroke) drawStroke(activeStroke);
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      pressure: e.pressure && e.pressure > 0 ? e.pressure : 0.5
    };
  }

  function updateWatermark() {
    if (watermark) {
      watermark.hidden = strokes.length > 0 || activeStroke !== null;
    }
  }

  function onPointerDown(e) {
    if (!isOpen || activeTab !== "draw") return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    isDrawing = true;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {
      // ignore
    }
    const width = mode === "eraser"
      ? eraserWidth
      : (e.pointerType === "pen" ? Math.max(1.6, penWidth * (0.65 + (e.pressure || 0.5) * 0.7)) : penWidth);
    activeStroke = {
      mode,
      color: penColor,
      width,
      points: [getPoint(e)]
    };
    updateWatermark();
    drawStroke(activeStroke);
  }

  function onPointerMove(e) {
    if (!isDrawing || !activeStroke) return;
    e.preventDefault();
    activeStroke.points.push(getPoint(e));
    const pts = activeStroke.points;
    if (pts.length >= 2) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (activeStroke.mode === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.strokeStyle = "rgba(0,0,0,1)";
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = effectiveColor(activeStroke.color);
      }
      ctx.lineWidth = activeStroke.width;
      const p0 = pts[pts.length - 2];
      const p1 = pts[pts.length - 1];
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  function onPointerUp(e) {
    if (!isDrawing || !activeStroke) return;
    isDrawing = false;
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch (err) {
      // ignore
    }
    strokes.push(activeStroke);
    activeStroke = null;
    redrawAll();
    updateUI();
  }

  function updateUI() {
    if (!panel) return;
    panel.hidden = !isOpen;
    panel.classList.toggle("expanded", isExpanded);
    document.body.classList.toggle("scratchpad-open", isOpen);

    if (tabDraw) {
      tabDraw.classList.toggle("active", activeTab === "draw");
      tabDraw.setAttribute("aria-selected", activeTab === "draw" ? "true" : "false");
    }
    if (tabText) {
      tabText.classList.toggle("active", activeTab === "text");
      tabText.setAttribute("aria-selected", activeTab === "text" ? "true" : "false");
    }
    if (paneDraw) paneDraw.hidden = activeTab !== "draw";
    if (paneText) paneText.hidden = activeTab !== "text";
    if (sizeBtn) sizeBtn.textContent = isExpanded ? "⤡ 半分" : "⤢ 広く";

    if (toggleBtn) {
      toggleBtn.classList.toggle("active", isOpen);
      toggleBtn.classList.toggle("draw-active-topbtn", isOpen);
      toggleBtn.innerHTML = isOpen
        ? '<span aria-hidden="true">✕</span><span class="tool-label-force">閉じる</span>'
        : '<span aria-hidden="true">✏️</span><span class="tool-label">計算メモ</span>';
      toggleBtn.title = isOpen ? "計算メモを閉じる" : "計算メモ（手書き方眼ノート＆テキスト）";
    }

    if (toolbar) {
      toolbar.querySelectorAll("[data-draw-color]").forEach((btn) => {
        btn.classList.toggle("active", mode === "pen" && penColor === btn.dataset.drawColor);
      });
      const eraserBtn = toolbar.querySelector("#draw-eraser-btn");
      if (eraserBtn) eraserBtn.classList.toggle("active", mode === "eraser");
      const undoBtn = toolbar.querySelector("#draw-undo-btn");
      if (undoBtn) undoBtn.disabled = strokes.length === 0;
    }

    updateWatermark();
    if (isOpen && activeTab === "draw") {
      requestAnimationFrame(resizeCanvas);
    }
  }

  function open(tab) {
    isOpen = true;
    if (tab === "draw" || tab === "text") activeTab = tab;
    updateUI();
  }

  function close() {
    isOpen = false;
    isDrawing = false;
    activeStroke = null;
    updateUI();
  }

  function toggle() {
    if (isOpen) close();
    else open();
  }

  function undo() {
    if (!strokes.length) return;
    strokes.pop();
    redrawAll();
    updateUI();
  }

  function clear() {
    strokes = [];
    activeStroke = null;
    redrawAll();
    updateUI();
  }

  function init() {
    panel = document.getElementById("scratchpad-panel");
    canvasWrap = document.getElementById("sp-canvas-wrap");
    canvas = document.getElementById("handwriting-canvas");
    toolbar = document.getElementById("draw-toolbar");
    watermark = document.getElementById("sp-watermark");
    toggleBtn = document.getElementById("toggle-draw-btn");
    tabDraw = document.getElementById("sp-tab-draw");
    tabText = document.getElementById("sp-tab-text");
    paneDraw = document.getElementById("sp-pane-draw");
    paneText = document.getElementById("sp-pane-text");
    sizeBtn = document.getElementById("sp-size-btn");
    if (!panel || !canvas || !canvasWrap) return;

    ctx = canvas.getContext("2d");

    window.addEventListener("resize", () => {
      if (isOpen && activeTab === "draw") resizeCanvas();
    });

    canvas.addEventListener("pointerdown", onPointerDown, { passive: false });
    canvas.addEventListener("pointermove", onPointerMove, { passive: false });
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    panel.addEventListener("click", (e) => {
      const colorBtn = e.target.closest("[data-draw-color]");
      if (colorBtn) {
        penColor = colorBtn.dataset.drawColor;
        mode = "pen";
        updateUI();
        return;
      }
      const btn = e.target.closest("button[id]");
      if (!btn) return;
      switch (btn.id) {
        case "sp-tab-draw":
          activeTab = "draw";
          updateUI();
          break;
        case "sp-tab-text":
          activeTab = "text";
          updateUI();
          break;
        case "sp-size-btn":
          isExpanded = !isExpanded;
          updateUI();
          break;
        case "draw-eraser-btn":
          mode = "eraser";
          updateUI();
          break;
        case "draw-undo-btn":
          undo();
          break;
        case "draw-clear-btn":
          clear();
          break;
        case "draw-close-btn":
          close();
          break;
      }
    });

    // Redraw ink when theme changes so black ink stays visible in dark mode
    const mo = new MutationObserver(() => redrawAll());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    updateUI();
  }

  window.BokiHandwriting = {
    init,
    open,
    close,
    toggle,
    undo,
    clear,
    redrawAll,
    isOpen: () => isOpen
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
