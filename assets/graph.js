/* Animated hero background: a random graph with a breadth-first search
   frontier spreading from a start node, then restarting elsewhere. */
(function () {
  const c = document.getElementById("graph");
  if (!c) return;
  const ctx = c.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W, H, nodes, adj, dist, start, t0, maxD;

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = c.clientWidth; H = c.clientHeight;
    c.width = W * dpr; c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(24, Math.min(70, Math.round(W * H / 14000)));
    nodes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H }));
    adj = nodes.map(() => new Set());
    nodes.forEach((a, i) => {
      nodes.map((b, j) => [j, (a.x - b.x) ** 2 + (a.y - b.y) ** 2])
        .filter(([j]) => j !== i).sort((p, q) => p[1] - q[1]).slice(0, 3)
        .forEach(([j]) => { adj[i].add(j); adj[j].add(i); });
    });
    restart();
  }

  function restart() {
    start = Math.floor(Math.random() * nodes.length);
    dist = nodes.map(() => Infinity); dist[start] = 0;
    const q = [start];
    while (q.length) { const u = q.shift(); adj[u].forEach(v => { if (dist[v] === Infinity) { dist[v] = dist[u] + 1; q.push(v); } }); }
    maxD = Math.max(...dist.filter(isFinite));
    t0 = performance.now();
  }

  function frame(now) {
    const step = 420, hold = 1800;
    const level = reduce ? maxD + 1 : (now - t0) / step;
    if (!reduce && level > maxD + 1 + hold / step) restart();
    ctx.clearRect(0, 0, W, H);
    // edges
    nodes.forEach((a, i) => adj[i].forEach(j => {
      if (j < i) return;
      const b = nodes[j], lit = Math.min(dist[i], dist[j]) < level - 0.5 && Math.abs(dist[i] - dist[j]) === 1;
      ctx.strokeStyle = lit ? "rgba(129,140,248,0.55)" : "rgba(160,170,230,0.10)";
      ctx.lineWidth = lit ? 1.4 : 1;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }));
    // nodes
    nodes.forEach((p, i) => {
      const d = dist[i], seen = d <= level, frontier = seen && d > level - 1;
      const r = i === start ? 5 : frontier ? 4 : 2.6;
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = i === start ? "#22d3ee" : frontier ? "#c084fc" : seen ? "rgba(129,140,248,0.9)" : "rgba(170,178,230,0.35)";
      ctx.shadowColor = frontier || i === start ? ctx.fillStyle : "transparent";
      ctx.shadowBlur = frontier || i === start ? 14 : 0;
      ctx.fill(); ctx.shadowBlur = 0;
    });
    if (!reduce) requestAnimationFrame(frame);
  }

  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 200); });
  build(); requestAnimationFrame(frame);
})();
