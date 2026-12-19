// Animated "Safety Parabola": trajectories launched with the same speed at 10°, 20° … 170°,
// each one touching the safety parabola (its envelope). Units: v = 1, g = 1.
//   trajectory:      x = t cosθ,  y = t sinθ − t²/2
//   safety parabola: y = 1/2 − x²/2
//   tangency point:  t = 1/sinθ  →  (cotθ, 1/2 − cot²θ/2)
// drawParabolaFrame(ctx, W, H, time, opts) is pure (same time → same picture), so it also renders the video.

(function () {
  const ANGLES = [10, 20, 30, 40, 45, 50, 60, 70, 80, 90, 100, 110, 120, 130, 135, 140, 150, 160, 170];
  const T_AXES = 0.8, T_SAFE = 1.6, T_EACH = 1.05, T_STEP = 0.525, T_HOLD = 3.0, T_FADE = 0.8;
  const T_START = T_AXES + T_SAFE + 0.3;
  // each trajectory starts when the previous one passes its vertex (half of its flight)
  const DURATION = T_START + (ANGLES.length - 1) * T_STEP + T_EACH + T_HOLD + T_FADE;

  const X_MIN = -1.12, X_MAX = 1.12, Y_MIN = -0.06, Y_MAX = 0.6;

  const THEMES = {
    dark:  { bg: ["#0b1d2a", "#0d3b35"], ground: "rgba(0,0,0,.18)", ink: "255,255,255", grid: 0.06, axis: 0.75, safe: "#ffd25a", safeGlow: "rgba(255,210,90,.85)", dot: "#fff", light: 62, zoneSafe: "#7ee2a8", zoneRisk: "#ff7a6b", pill: "rgba(11,29,42,.82)", tintSafe: "rgba(60,220,140,.12)", tintRisk: "rgba(255,60,80,.17)" },
    light: { bg: ["#ffffff", "#ffffff"], ground: "rgba(0,0,0,0)", ink: "28,40,38", grid: 0.07, axis: 0.8, safe: "#e8742a", safeGlow: "rgba(232,116,42,.45)", dot: "#14665a", light: 48, zoneSafe: "#14665a", zoneRisk: "#d23a2a", pill: "rgba(255,255,255,.88)", tintSafe: "rgba(20,160,90,.08)", tintRisk: "rgba(230,60,40,.10)" }
  };
  let TH = THEMES.dark;
  function colorFor(i, a) {
    const hue = 190 + (i / (ANGLES.length - 1)) * 170; // cyan → magenta → orange
    return `hsla(${hue % 360}, 85%, ${TH.light}%, ${a})`;
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = p => p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

  function drawParabolaFrame(ctx, W, H, time, opts) {
    opts = opts || {};
    const label = opts.label === undefined ? "Safety Parabola" : opts.label;
    TH = THEMES[opts.theme] || THEMES.dark;
    time *= opts.speed || 1;
    const t = ((time % DURATION) + DURATION) % DURATION;
    const s = Math.min(W / 1600, H / 820);           // design size 1600 x 820
    const ts = opts.textScale || 1;                    // bigger text for small/portrait outputs
    const padX = 60 * s, padTop = 40 * s, padBot = 50 * s;
    const sx = (W - 2 * padX) / (X_MAX - X_MIN);
    const sy = (H - padTop - padBot) / (Y_MAX - Y_MIN);
    const ox = W / 2, oy = H - padBot + Y_MIN * sy;
    const P = (x, y) => [ox + x * sx, oy - y * sy];

    // background
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, TH.bg[0]); g.addColorStop(1, TH.bg[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    { const [, gy] = P(0, 0); ctx.fillStyle = TH.ground; ctx.fillRect(0, gy, W, H - gy); }
    const fadeOut = t > DURATION - T_FADE ? 1 - (t - (DURATION - T_FADE)) / T_FADE : 1;
    ctx.save(); ctx.globalAlpha = fadeOut;

    // zone tints: outside the safety parabola (safe) and inside it (risk), fading in after the parabola is drawn
    const tintA = clamp((t - T_AXES - T_SAFE * 0.6) / 1.0, 0, 1);
    if (tintA > 0) {
      const [, gy] = P(0, 0);
      ctx.save(); ctx.globalAlpha *= tintA;
      ctx.fillStyle = TH.tintSafe; ctx.fillRect(0, 0, W, gy);
      ctx.fillStyle = TH.tintRisk; ctx.beginPath();
      for (let i = 0; i <= 120; i++) { const x = -1 + 2 * i / 120; const [px, py] = P(x, 0.5 - x * x / 2); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    // grid + axes
    const aA = clamp(t / T_AXES, 0, 1);
    ctx.lineWidth = 1 * s; ctx.strokeStyle = `rgba(${TH.ink},${TH.grid * aA})`;
    for (let x = -1; x <= 1.001; x += 0.1) { const [px] = P(x, 0); ctx.beginPath(); ctx.moveTo(px, P(0, Y_MAX)[1]); ctx.lineTo(px, P(0, Y_MIN)[1]); ctx.stroke(); }
    for (let y = 0.1; y <= 0.6001; y += 0.1) { const [, py] = P(0, y); ctx.beginPath(); ctx.moveTo(P(X_MIN, 0)[0], py); ctx.lineTo(P(X_MAX, 0)[0], py); ctx.stroke(); }
    ctx.strokeStyle = `rgba(${TH.ink},${TH.axis * aA})`; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = 2.2 * s;
    let [x0, y0] = P(X_MIN, 0), [x1] = P(X_MAX, 0);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
    let [yx, yTop] = P(0, Y_MAX), [, yBot] = P(0, Y_MIN);
    ctx.beginPath(); ctx.moveTo(yx, yBot); ctx.lineTo(yx, yTop); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1, y0); ctx.lineTo(x1 - 14 * s, y0 - 6 * s); ctx.lineTo(x1 - 14 * s, y0 + 6 * s); ctx.fill();
    ctx.beginPath(); ctx.moveTo(yx, yTop); ctx.lineTo(yx - 6 * s, yTop + 14 * s); ctx.lineTo(yx + 6 * s, yTop + 14 * s); ctx.fill();
    ctx.font = `700 ${38 * s * ts}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;
    ctx.fillText("X", x1 - 22 * s * ts, y0 + 44 * s * ts); ctx.fillText("Y", yx + 14 * s, yTop + 30 * s * ts);
    for (let x = -1; x <= 1.001; x += 0.1) { const [px] = P(x, 0); ctx.beginPath(); ctx.moveTo(px, y0 - 5 * s); ctx.lineTo(px, y0 + 5 * s); ctx.lineWidth = 1.5 * s; ctx.stroke(); }

    // safety parabola (drawn from left to right)
    const pS = ease(clamp((t - T_AXES) / T_SAFE, 0, 1));
    if (pS > 0) {
      const XE = 1;            // where the parabola leaves the view
      const xa = -XE, xb = xa + 2 * XE * pS;
      ctx.save();
      ctx.shadowColor = TH.safeGlow; ctx.shadowBlur = 18 * s;
      ctx.strokeStyle = TH.safe; ctx.lineWidth = 5 * s; ctx.lineCap = "round";
      const seg = (u, v, dashed) => {
        if (v <= u) return;
        ctx.setLineDash(dashed ? [10 * s, 9 * s] : []); ctx.globalAlpha = dashed ? 0.6 : 1;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) { const x = u + (v - u) * i / 80; const [px, py] = P(x, 0.5 - x * x / 2); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
        ctx.stroke();
      };
      seg(xa, Math.min(xb, -1), true); seg(Math.max(xa, -1), Math.min(xb, 1), false); seg(Math.max(xa, 1), xb, true);
      ctx.restore();
      if (label && pS >= 1) {
        const a = clamp((t - T_AXES - T_SAFE) / 0.5, 0, 1);
        const [ax, ay] = P(-0.5, 0.5 - 0.5 * 0.5 / 2);
        ctx.save(); ctx.globalAlpha *= a;
        ctx.strokeStyle = TH.safe; ctx.fillStyle = TH.safe; ctx.lineWidth = 2.5 * s;
        const lx = ax - 70 * s, ly = ay - 70 * s;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(ax - 10 * s, ay - 10 * s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ax - 6 * s, ay - 6 * s); ctx.lineTo(ax - 22 * s, ay - 10 * s); ctx.lineTo(ax - 10 * s, ay - 22 * s); ctx.fill();
        ctx.font = `600 ${30 * s * ts}px system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif`;
        ctx.textBaseline = "bottom"; ctx.textAlign = "right";
        const tw = ctx.measureText(label).width;
        ctx.fillText(label, Math.max(lx - 6 * s, tw + 20 * s), ly - 2 * s);
        ctx.restore();
      }
    }

    // trajectories
    let current = -1, curP = 0;
    ANGLES.forEach((deg, i) => {
      const start = T_START + i * T_STEP;
      const p = clamp((t - start) / T_EACH, 0, 1);
      if (p <= 0) return;
      if (p < 1 && i > current) { current = i; curP = p; }
      const th = deg * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th);
      // flight continues below the ground (dashed) until it leaves the picture
      const tLand = 2 * sn;
      const tOut = Math.min(sn + Math.sqrt(sn * sn - 2 * Y_MIN), Math.abs(c) > 1e-6 ? (X_MAX - 0.02) / Math.abs(c) : 1e9);
      const tEnd = tLand; void tOut;
      const tf = tEnd * ease(p) ;
      ctx.save();
      ctx.strokeStyle = colorFor(i, p < 1 ? 1 : 0.85); ctx.lineWidth = (p < 1 ? 3.2 : 2.4) * s;
      if (p < 1) { ctx.shadowColor = colorFor(i, 0.9); ctx.shadowBlur = 12 * s; }
      const path = (u, v) => { ctx.beginPath(); for (let j = 0; j <= 100; j++) { const tt = u + (v - u) * j / 100; const [px, py] = P(tt * c, tt * sn - tt * tt / 2); j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); };
      path(0, Math.min(tf, tLand));
      if (tf > tLand) { ctx.setLineDash([7 * s, 7 * s]); ctx.globalAlpha = 0.55; path(tLand, tf); }
      ctx.restore();

      // tangency point appears when the projectile reaches it
      const tTan = 1 / sn;
      if (tf >= tTan && tTan <= tEnd) {
        const [tx, ty] = P(tTan * c, tTan * sn - tTan * tTan / 2);
        const since = (tf - tTan) / tEnd * T_EACH;
        const pulse = (p < 1 && since < 0.6) ? 1 + 1.6 * (1 - since / 0.6) : 1;
        ctx.save();
        ctx.fillStyle = TH.dot; ctx.shadowColor = TH.dot; ctx.shadowBlur = 14 * s * pulse;
        ctx.beginPath(); ctx.arc(tx, ty, 5.5 * s * pulse, 0, 2 * Math.PI); ctx.fill();
        ctx.restore();
      }
      // projectile
      if (p < 1) {
        const [bx, by] = P(tf * c, tf * sn - tf * tf / 2);
        ctx.save(); ctx.fillStyle = TH.dot; ctx.shadowColor = colorFor(i, 1); ctx.shadowBlur = 22 * s;
        ctx.beginPath(); ctx.arc(bx, by, 8 * s, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
      }
    });

    // launch angle: arc at the origin + big label
    const showIdx = current >= 0 ? current : (t > T_START ? Math.min(ANGLES.length - 1, Math.floor((t - T_START) / T_STEP)) : -1);
    if (showIdx >= 0 && t < DURATION - T_HOLD - T_FADE + 0.2) {
      const deg = ANGLES[showIdx], th = deg * Math.PI / 180;
      const [cx, cy] = P(0, 0);
      ctx.save();
      ctx.strokeStyle = colorFor(showIdx, 1); ctx.lineWidth = 3 * s;
      ctx.beginPath(); ctx.arc(cx, cy, 46 * s, 0, -th, true); ctx.stroke();
      ctx.setLineDash([6 * s, 6 * s]); ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(th) * 120 * s, cy - Math.sin(th) * 120 * s); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = colorFor(showIdx, 1);
      ctx.font = `700 ${54 * s * ts}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
      ctx.textBaseline = "top";
      ctx.fillText(`θ = ${deg}°`, 36 * s, 26 * s);
      ctx.restore();
    }
    // zone names
    const zA = clamp((t - T_AXES - T_SAFE - 0.3) / 0.6, 0, 1);
    if (zA > 0) {
      const zone = (text, x, y, color, pill) => {
        if (!text) return;
        const [zx, zy] = P(x, y);
        ctx.save(); ctx.globalAlpha *= zA;
        ctx.font = `800 ${34 * s * ts}px system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const w = ctx.measureText(text).width;
        if (pill) { ctx.fillStyle = pill; const r = 22 * s; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(zx - w / 2 - 18 * s, zy - r, w + 36 * s, 2 * r, r) : ctx.rect(zx - w / 2 - 18 * s, zy - r, w + 36 * s, 2 * r); ctx.fill(); }
        ctx.fillStyle = color; ctx.fillText(text, zx, zy);
        ctx.restore();
      };
      zone(opts.zoneSafe === undefined ? "Safety Zone" : opts.zoneSafe, 0.74, 0.47, TH.zoneSafe, null);
      zone(opts.zoneRisk === undefined ? "Risk Zone" : opts.zoneRisk, 0.6, 0.07, TH.zoneRisk, TH.pill);
    }
    ctx.restore();
    if (opts.watermark) {
      ctx.save(); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.textAlign = "right"; ctx.textBaseline = "bottom";
      ctx.font = `600 ${22 * s * ts}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
      ctx.fillText(opts.watermark, W - 24 * s, H - 14 * s); ctx.restore();
    }
  }

  window.drawParabolaFrame = drawParabolaFrame;
  window.PARABOLA_DURATION = DURATION;
  window.PARABOLA_THEMES = THEMES;

  // Auto-start on any <canvas class="parabola-anim">. Label comes from the site's language (i18n.js) when present.
  function start(canvas) {
    const ctx = canvas.getContext("2d");
    const reduce = false; // always animate (Renato asked to see it running even with Windows animations off)
    let t0 = null, visible = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas);
    function frame(now) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      if (t0 === null) t0 = now;
      const d = (typeof T !== "undefined" && typeof currentLang !== "undefined" && T[currentLang]) ? T[currentLang] : null;
      const o = d ? { label: d.parabolaLabel, zoneSafe: d.zoneSafe, zoneRisk: d.zoneRisk } : {};
      if (visible || reduce) drawParabolaFrame(ctx, w, h, reduce ? DURATION - 3 : (now - t0) / 1000, o);
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  document.addEventListener("DOMContentLoaded", () => document.querySelectorAll("canvas.parabola-anim").forEach(start));
})();
