// Perspective-projected, depth-sorted 3D geometry for the engineering sculpture.
// Canvas 2D keeps the scene dependency-free and works without a WebGL context.
(() => {
  const canvas = document.getElementById("architectureCanvas");
  const stage = canvas?.parentElement;
  const figure = stage?.closest(".architecture");
  if (!canvas || !stage || !figure) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const layers = ["data", "policy", "api"];
  const colors = {
    data: { top: "#526b7c", side: "#263b4b", front: "#344b5e", edge: "#a5c6db", glow: "#b7d9ee" },
    policy: { top: "#39796b", side: "#153f38", front: "#28574f", edge: "#a4e2c8", glow: "#9ee4c8" },
    api: { top: "#477fb2", side: "#16344d", front: "#254f76", edge: "#aad8ff", glow: "#98ccff" },
    chip: { top: "#142733", side: "#0b1822", front: "#152f43", edge: "#96bdd4", glow: "#ccecff" }
  };
  let width = 0, height = 0, dpr = 1, scale = 1;
  let yaw = -.62, pitch = .43, separation = motion.matches ? 1 : .65;
  let scroll = 0, mouseX = 0, mouseY = 0, frame = 0, visible = true;
  let last = 0, selected = layers.indexOf(figure.dataset.layer), active = [0, 0, 1];
  let pulseFrom = 2, pulseTo = 0, pulse = motion.matches ? 1 : 0;
  let commands = [], markings = [], boardOffset = 0;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  // The camera looks down onto the stack. Depth and perspective are computed
  // in camera space, so changing the angle changes occlusion as well as shape.
  function camera([x, y, z]) {
    z += boardOffset;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    const y1 = y * cp - z1 * sp;
    const depth = y * sp + z1 * cp;
    const perspective = 10 / (10 - depth);
    return { x: width * .5 + x1 * scale * perspective, y: height * .51 - y1 * scale * perspective, depth };
  }
  function screenPath(points, closed = false) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    if (closed) ctx.closePath();
  }
  function enqueue(points, draw, bias = 0, queue = commands) {
    const projected = points.map(camera);
    const depth = projected.reduce((sum, p) => sum + p.depth, 0) / projected.length + bias;
    queue.push({ depth, draw: () => draw(projected) });
  }
  function face(points, fill, edge, light = false) {
    enqueue(points, p => {
      screenPath(p, true);
      if (light) {
        const minY = Math.min(...p.map(v => v.y));
        const maxY = Math.max(...p.map(v => v.y));
        const shade = ctx.createLinearGradient(0, minY, 0, maxY === minY ? maxY + 1 : maxY);
        shade.addColorStop(0, fill);
        shade.addColorStop(1, colors.chip.top);
        ctx.fillStyle = shade;
      } else ctx.fillStyle = fill;
      ctx.fill();
      if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = .9; ctx.stroke(); }
    });
  }
  function line(points, color, thickness = 1, dashed = false, bias = .015) {
    enqueue(points, p => {
      screenPath(p);
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      if (dashed) ctx.setLineDash([3, 5]);
      ctx.stroke();
      if (dashed) ctx.setLineDash([]);
    }, bias);
  }
  function onTop(points, color, width = 1.2) {
    // Markings are decals on a board. Draw them over that board's mesh but
    // before the next board, which may physically occlude them.
    enqueue(points, p => {
      screenPath(p);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }, 0, markings);
  }
  function visibleFace(normal) {
    return -normal[0] * Math.sin(yaw) * Math.cos(pitch) + normal[1] * Math.sin(pitch) + normal[2] * Math.cos(yaw) * Math.cos(pitch) > 0;
  }
  function box(x, y, z, w, h, d, palette, edge = true) {
    const a = x - w / 2, b = x + w / 2, c = y - h / 2, e = y + h / 2, f = z - d / 2, g = z + d / 2;
    const sides = [
      [[0,1,0], [[a,e,f],[b,e,f],[b,e,g],[a,e,g]], palette.top, true],
      [[0,-1,0], [[a,c,f],[a,c,g],[b,c,g],[b,c,f]], palette.side],
      [[0,0,1], [[a,c,g],[a,e,g],[b,e,g],[b,c,g]], palette.front],
      [[0,0,-1], [[a,c,f],[b,c,f],[b,e,f],[a,e,f]], palette.side],
      [[1,0,0], [[b,c,f],[b,c,g],[b,e,g],[b,e,f]], palette.side],
      [[-1,0,0], [[a,c,f],[a,e,f],[a,e,g],[a,c,g]], palette.front]
    ];
    for (const [normal, corners, color, lit] of sides) {
      if (visibleFace(normal)) face(corners, color, edge ? palette.edge : null, lit);
    }
  }
  function circlePoints(x, y, z, radius, count = 40) {
    return Array.from({length: count}, (_, i) => {
      const a = i * Math.PI * 2 / count;
      return [x + Math.cos(a) * radius, y, z + Math.sin(a) * radius];
    });
  }
  function cylinder(x, y, z, radius, h, palette) {
    const bottom = circlePoints(x, y, z, radius, 24);
    const top = circlePoints(x, y + h, z, radius, 24);
    for (let i = 0; i < top.length; i++) {
      const j = (i + 1) % top.length;
      const angle = (i + .5) / top.length * Math.PI * 2;
      if (visibleFace([Math.cos(angle), 0, Math.sin(angle)])) {
        face([bottom[i], bottom[j], top[j], top[i]], i % 2 === 0 ? palette.front : palette.side, null);
      }
    }
    face(top, palette.top, palette.edge, true);
    line([...top, top[0]], palette.edge, 1.1);
  }
  function node(x, y, z, color, radius = 2.4) {
    enqueue([[x, y, z]], ([p]) => {
      ctx.beginPath(); ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
    }, .1);
  }
  function floor() {
    const ground = -2.05;
    // Static blueprint grid, clipped visually by the viewport.
    for (let i = -3; i <= 3; i += .5) {
      const a = camera([i, ground, -3]), b = camera([i, ground, 3]);
      const c = camera([-3, ground, i]), d = camera([3, ground, i]);
      ctx.strokeStyle = i === 0 ? "#7db4d24c" : "#7db4d21b";
      ctx.lineWidth = .65;
      screenPath([a,b]); ctx.stroke(); screenPath([c,d]); ctx.stroke();
    }
    const orbit = circlePoints(0, ground + .02, 0, 2.85, 64).map(camera);
    screenPath(orbit, true); ctx.setLineDash([2, 7]); ctx.strokeStyle = "#9dcbea65"; ctx.stroke(); ctx.setLineDash([]);
  }
  function flushBoardPass() {
    commands.sort((a,b) => a.depth - b.depth).forEach(command => command.draw());
    markings.forEach(command => command.draw());
    commands = [];
    markings = [];
  }
  function board(name, y, emphasis) {
    const palette = colors[name], top = y + .115;
    box(0, y, 0, 4.1, .23, 2.9, palette);
    box(0, top + .025, 0, 3.86, .055, 2.67, palette);
    const surface = top + .068;
    flushBoardPass();

    // Decals on the lower board must be rendered before the components:
    // this preserves physical occlusion rather than painting traces over chips.
    onTop([[-1.75,surface,-1.15],[1.75,surface,-1.15],[1.75,surface,1.15],[-1.75,surface,1.15],[-1.75,surface,-1.15]], palette.edge, .9);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const z = -.8 + i * .4;
        onTop([[side * 1.49,surface + .014,z],[side * 1.12,surface + .014,z],[side * .99,surface + .014,z + .13]], palette.edge, .9);
      }
      for (let i = 0; i < 4; i++) {
        const x = side * (.95 + i * .24);
        onTop([[x,y-.035,1.46],[x+.095,y-.035,1.46]], palette.glow, 1.5);
      }
      node(side * 1.83, surface + .01, -.96, palette.glow);
      node(side * 1.83, surface + .01, .96, palette.glow);
    }
    if (name === "api") {
      for (let i = 0; i < 7; i++) {
        const x = -.65 + i * .215;
        onTop([[x,surface,.88],[x,surface,1.09]], palette.edge, 1);
        onTop([[x,surface,-.88],[x,surface,-1.09]], palette.edge, 1);
      }
    } else if (name === "policy") {
      for (const side of [-1,1]) {
        onTop([[side*.74,surface,0],[side*1.12,surface,0],[side*1.12,surface,-.69]], palette.glow, 1.5);
        node(side*1.12,surface+.01,-.69,palette.glow,3);
      }
    }
    if (emphasis > .02) {
      const alpha = Math.round(90 + emphasis * 165).toString(16).padStart(2, "0");
      onTop([[-1.9,y-.13,1.47],[1.9,y-.13,1.47]], palette.glow + alpha, 2.6);
      onTop([[2.06,y-.13,1.35],[2.06,y-.13,-1.35]], palette.glow + alpha, 2.6);
    }
    flushBoardPass();

    for (const side of [-1,1]) {
      for (let i = 0; i < 5; i++) {
        box(side * 1.62, surface + .055, -.8 + i * .4, .16, .11, .21, colors.chip, false);
      }
    }
    if (name === "api") {
      box(0, surface + .10, 0, 1.72, .20, 1.55, colors.chip);
    } else if (name === "policy") {
      box(0, surface + .08, 0, 1.35, .16, 1.42, colors.chip);
    } else {
      for (let i = 0; i < 3; i++) cylinder(0, surface + i * .175, 0, .69, .14, palette);
      for (const side of [-1,1]) box(side*1.1,surface+.08,0,.38,.16,.60,colors.chip);
    }
    flushBoardPass();

    // Component-specific marks sit on the component's actual top plane.
    if (name === "api") {
      const p = surface + .215;
      const ink = emphasis > .35 ? "#e1f3ff" : palette.edge;
      onTop([[-.38,p,-.42],[-.72,p,0],[-.38,p,.42]], ink, 3);
      onTop([[.38,p,-.42],[.72,p,0],[.38,p,.42]], ink, 3);
      onTop([[.17,p,-.54],[-.17,p,.54]], ink, 2.6);
    } else if (name === "policy") {
      const p = surface + .17;
      onTop([[0,p,-.56],[.48,p,-.34],[.41,p,.23],[0,p,.55],[-.41,p,.23],[-.48,p,-.34],[0,p,-.56]], palette.glow, 2.4);
      onTop([[-.23,p,0],[-.04,p,.18],[.27,p,-.2]], "#ddfcec", 2.8);
    } else {
      for (const side of [-1,1]) {
        const p = surface+.18;
        onTop([[side*1.21,p,-.18],[side*1.02,p,-.18],[side*1.02,p,.18]],palette.glow,1.2);
      }
    }
    flushBoardPass();
  }
  function annotation(name, y, index, emphasis) {
    const label = name === "policy" ? "ACCESS" : name.toUpperCase();
    const side = index === 1 ? -1 : 1;
    const anchor = camera([side * 2.08, y, .15 + emphasis * .28]);
    const end = clamp(anchor.x + side * 54, 48, width - 48);
    ctx.strokeStyle = emphasis > .3 ? colors[name].glow : "#708b9b";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(end, anchor.y - 13);
    ctx.lineTo(end + side * 13, anchor.y - 13);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(anchor.x, anchor.y, 2.2, 0, Math.PI * 2); ctx.fillStyle = colors[name].glow; ctx.fill();
    ctx.font = "10px Cascadia Mono, Consolas, monospace";
    ctx.fillStyle = emphasis > .3 ? "#e1f3ff" : "#a5bbc7";
    ctx.textAlign = side === 1 ? "right" : "left";
    ctx.fillText(label, end + side * 13, anchor.y - 20);
  }
  function render() {
    if (!width || !height) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const glow = ctx.createRadialGradient(width*.51,height*.48,10,width*.51,height*.48,Math.min(width,height)*.48);
    glow.addColorStop(0,"#7eb7e51c"); glow.addColorStop(.55,"#6ea7db0a"); glow.addColorStop(1,"#6ea7db00");
    ctx.fillStyle = glow; ctx.fillRect(0,0,width,height);
    floor();
    commands = [];
    const positions = layers.map((_, i) => (i - 1) * (1.47 * separation) + active[i] * .12);
    for (const side of [-1,1]) {
      line([[side*1.85,positions[0],-.95],[side*1.85,positions[2],-.95]], "#96c9e47d", .9, true);
      line([[side*1.85,positions[0],.95],[side*1.85,positions[2],.95]], "#96c9e44c", .9, true);
    }
    if (pulse < 1) {
      const travel = pulse * pulse * (3 - 2 * pulse);
      const point = camera([1.85, lerp(positions[pulseFrom], positions[pulseTo], travel), .95]);
      ctx.save();
      ctx.shadowBlur = 14;
      ctx.shadowColor = "#a5d5ff";
      ctx.fillStyle = "#e6f5ff";
      ctx.beginPath();
      ctx.arc(point.x, point.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    commands.sort((a,b) => a.depth - b.depth).forEach(command => command.draw());
    layers.forEach((name, i) => {
      boardOffset = active[i] * .28;
      board(name, positions[i], active[i]);
      boardOffset = 0;
    });
    layers.forEach((name, i) => annotation(name, positions[i], i, active[i]));
  }

  function resize() {
    const bounds = stage.getBoundingClientRect();
    width = Math.max(0, bounds.width);
    height = Math.max(0, bounds.height);
    dpr = Math.min(devicePixelRatio || 1, 1.8);
    scale = Math.min(width / 6.65, height / 5.85);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    render();
  }
  function drawFrame(time) {
    frame = 0;
    if (!visible || document.hidden) { last = 0; return; }
    const elapsed = Math.min(time - (last || time - 16), 50);
    const weight = motion.matches ? 1 : 1 - Math.exp(-elapsed / 115);
    last = time;
    const targetYaw = -.62 + mouseX * .24 + scroll * .35;
    const targetPitch = .43 + mouseY * .14 + scroll * .09;
    yaw = lerp(yaw, targetYaw, weight);
    pitch = lerp(pitch, targetPitch, weight);
    separation = lerp(separation, 1, weight * .72);
    active = active.map((value, i) => lerp(value, i === selected ? 1 : 0, weight));
    pulse = motion.matches ? 1 : Math.min(1, pulse + elapsed / 900);
    render();
    const remaining = Math.abs(yaw-targetYaw) + Math.abs(pitch-targetPitch) + Math.abs(separation-1) +
      active.reduce((sum,value,i) => sum + Math.abs(value - (i === selected ? 1 : 0)), 0);
    if (remaining > .006 || pulse < 1) requestDraw();
    else last = 0;
  }
  function requestDraw() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(drawFrame);
  }
  function resetPointer() { mouseX = mouseY = 0; requestDraw(); }
  function onScroll() {
    if (!visible || motion.matches || !fine.matches) return;
    scroll = clamp(-figure.getBoundingClientRect().top / window.innerHeight, 0, 1);
    requestDraw();
  }
  stage.addEventListener("pointermove", event => {
    if (motion.matches || !fine.matches || event.pointerType !== "mouse") return;
    const r = stage.getBoundingClientRect();
    mouseX = (event.clientX-r.left)/r.width*2-1;
    mouseY = (event.clientY-r.top)/r.height*2-1;
    requestDraw();
  }, {passive: true});
  stage.addEventListener("pointerleave", resetPointer);
  new MutationObserver(() => {
    const current = layers.indexOf(figure.dataset.layer);
    if (current < 0 || current === selected) return;
    pulseFrom = selected;
    pulseTo = current;
    pulse = motion.matches ? 1 : 0;
    selected = current;
    requestDraw();
  }).observe(figure,{attributes:true,attributeFilter:["data-layer"]});
  motion.addEventListener("change", () => { scroll = 0; resetPointer(); });
  fine.addEventListener("change", resetPointer);
  window.addEventListener("scroll", onScroll, {passive:true});
  document.addEventListener("visibilitychange", requestDraw);
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener("resize", resize);
  if ("IntersectionObserver" in window) new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { onScroll(); requestDraw(); }
    else if (frame) { cancelAnimationFrame(frame); frame = 0; last = 0; }
  }).observe(stage);
  canvas.addEventListener("contextlost", () => {
    stage.classList.remove("is-rendered");
    visible = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  });
  canvas.addEventListener("contextrestored", () => {
    visible = true;
    resize();
    stage.classList.add("is-rendered");
    requestDraw();
  });
  // The inline SVG remains a complete fallback until the first successful draw.
  try {
    resize();
    stage.classList.add("is-rendered");
    requestDraw();
  } catch {
    stage.classList.remove("is-rendered");
  }
})();
