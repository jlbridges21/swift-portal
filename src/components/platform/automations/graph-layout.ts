/**
 * A small deterministic top-down layout for workflow graphs (no layout library).
 *
 *   1. BFS from the root fixes an order. An edge is "forward" when it points later in that order;
 *      edges pointing back (loops) are drawn but ignored for layout.
 *   2. Rank (the row, so y) is the longest forward path from the root, so a step where branches
 *      merge sits below every branch that leads into it.
 *   3. Columns (x): each node hangs under one parent (its deepest forward parent). Subtrees take
 *      as many columns as their leaves; a branching step's children go left to right in edge
 *      order (Yes left, No right) and the parent centres over them.
 *   4. A merge step is then moved to the middle of its parents when that doesn't overlap anything.
 *
 * Pure: the same graph always gives the same positions.
 */

export type LayoutNode = { id: string; width: number; height: number };
/** Out-edges are laid out in the order given: put Yes before No. */
export type LayoutEdge = { source: string; target: string };
export type LayoutResult = Map<string, { x: number; y: number; rank: number; col: number }>;

export function layeredLayout(
  roots: string[],
  nodes: LayoutNode[],
  edges: LayoutEdge[],
  opts: { colWidth?: number; rowGap?: number } = {}
): LayoutResult {
  const colW = opts.colWidth ?? 320;
  const rowGap = opts.rowGap ?? 64;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const out = new Map<string, string[]>();
  for (const n of nodes) out.set(n.id, []);
  for (const e of edges) if (byId.has(e.source) && byId.has(e.target)) out.get(e.source)!.push(e.target);

  // 1. BFS order (roots first, then any unreachable node in definition order).
  const order = new Map<string, number>();
  const bfs: string[] = [];
  const visit = (start: string) => {
    if (order.has(start) || !byId.has(start)) return;
    const queue = [start];
    order.set(start, bfs.length);
    bfs.push(start);
    while (queue.length) {
      const u = queue.shift()!;
      for (const v of out.get(u) ?? []) {
        if (order.has(v)) continue;
        order.set(v, bfs.length);
        bfs.push(v);
        queue.push(v);
      }
    }
  };
  roots.forEach(visit);
  nodes.forEach((n) => visit(n.id));

  const forwardPreds = new Map<string, string[]>();
  for (const n of nodes) forwardPreds.set(n.id, []);
  for (const e of edges) {
    if (!byId.has(e.source) || !byId.has(e.target)) continue;
    if (order.get(e.target)! > order.get(e.source)!) {
      const list = forwardPreds.get(e.target)!;
      if (!list.includes(e.source)) list.push(e.source);
    }
  }

  // 2. Longest-path rank (BFS order is a topological order of forward edges).
  const rank = new Map<string, number>();
  for (const id of bfs) {
    const preds = forwardPreds.get(id)!;
    rank.set(id, preds.length ? Math.max(...preds.map((p) => rank.get(p)! + 1)) : 0);
  }

  // 3. Tree: parent = deepest forward predecessor (ties: earliest in BFS order).
  const children = new Map<string, string[]>();
  for (const n of nodes) children.set(n.id, []);
  const parent = new Map<string, string>();
  for (const id of bfs) {
    const preds = forwardPreds.get(id)!;
    if (!preds.length) continue;
    const p = [...preds].sort((a, b) => rank.get(b)! - rank.get(a)! || order.get(a)! - order.get(b)!)[0];
    parent.set(id, p);
  }
  // Children in the parent's edge order (Yes before No).
  for (const n of nodes) {
    for (const v of out.get(n.id) ?? []) {
      if (parent.get(v) === n.id && !children.get(n.id)!.includes(v)) children.get(n.id)!.push(v);
    }
  }

  const width = new Map<string, number>();
  const measure = (u: string): number => {
    const kids = children.get(u)!;
    const w = kids.length ? kids.reduce((s, c) => s + measure(c), 0) : 1;
    width.set(u, Math.max(1, w));
    return width.get(u)!;
  };
  const col = new Map<string, number>();
  const place = (u: string, left: number) => {
    const kids = children.get(u)!;
    if (!kids.length) {
      col.set(u, left + width.get(u)! / 2);
      return;
    }
    let cursor = left;
    for (const c of kids) {
      place(c, cursor);
      cursor += width.get(c)!;
    }
    col.set(u, (col.get(kids[0])! + col.get(kids[kids.length - 1])!) / 2);
  };
  let left = 0;
  for (const id of bfs) {
    if (parent.has(id)) continue;
    measure(id);
    place(id, left);
    left += width.get(id)!;
  }

  // 4. Centre merge steps between their parents when the move overlaps nothing.
  const subtree = (u: string): string[] => [u, ...children.get(u)!.flatMap(subtree)];
  for (const id of bfs) {
    const preds = forwardPreds.get(id)!;
    if (preds.length < 2) continue;
    const target = preds.reduce((s, p) => s + col.get(p)!, 0) / preds.length;
    const delta = target - col.get(id)!;
    if (Math.abs(delta) < 0.01) continue;
    const moving = new Set(subtree(id));
    const clash = [...moving].some((m) =>
      bfs.some((o) => !moving.has(o) && rank.get(o) === rank.get(m) && Math.abs(col.get(o)! - (col.get(m)! + delta)) < 1)
    );
    if (!clash) for (const m of moving) col.set(m, col.get(m)! + delta);
  }

  // Rows: each rank as tall as its tallest node.
  const maxRank = Math.max(0, ...rank.values());
  const rowH: number[] = Array.from({ length: maxRank + 1 }, () => 0);
  for (const id of bfs) rowH[rank.get(id)!] = Math.max(rowH[rank.get(id)!], byId.get(id)!.height);
  const rowY: number[] = [];
  let y = 0;
  for (let r = 0; r <= maxRank; r++) {
    rowY.push(y);
    y += rowH[r] + rowGap;
  }

  const result: LayoutResult = new Map();
  for (const id of bfs) {
    const n = byId.get(id)!;
    const r = rank.get(id)!;
    const c = col.get(id)!;
    // Centre each node in its column and vertically in its row.
    result.set(id, { x: Math.round(c * colW - n.width / 2), y: Math.round(rowY[r] + (rowH[r] - n.height) / 2), rank: r, col: c });
  }
  return result;
}
