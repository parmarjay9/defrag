// Diagrams for the cards added in the 100-card update. Same 320 x 180 space and primitives as
// index.tsx. Two small layout helpers (Cells, Seq) keep the array and message diagrams short.
// Text is monospace: at size 9 a character is about 5.4 units wide, which is how labels are fitted.

import type { ReactNode } from "react";
import { Arrow, Box, Frame, INK, LINE, Label, MUTED, Node, PANEL } from "./primitives";

const BAD = "#fb7185"; // same rose as wrong answers in the app

// A row of touching cells, like an array in memory. Highlighted cells are drawn last so their
// border sits on top of the neighbours'.
function Cells({
  x,
  y,
  values,
  w = 26,
  h = 24,
  size = 10,
  hi = [],
  c = INK,
  dim = [],
}: {
  x: number;
  y: number;
  values: (string | number)[];
  w?: number;
  h?: number;
  size?: number;
  hi?: number[];
  c?: string;
  dim?: number[];
}) {
  const order = values.map((_, i) => i).sort((a, b) => Number(hi.includes(a)) - Number(hi.includes(b)));
  return (
    <g>
      {order.map((i) => {
        const on = hi.includes(i);
        return (
          <Box
            key={i}
            x={x + i * w}
            y={y}
            w={w}
            h={h}
            text={String(values[i])}
            size={size}
            r={0}
            stroke={on ? c : LINE}
            color={on ? c : dim.includes(i) ? MUTED : INK}
          />
        );
      })}
    </g>
  );
}

type Tone = "hi" | "bad" | "plain";

// A sequence diagram: actors across the top, dashed lifelines, messages as arrows going down
function Seq({
  actors,
  msgs,
  c,
  top = 8,
}: {
  actors: { x: number; label: string }[];
  msgs: { from: number; to: number; y: number; text: string; tone?: Tone; dashed?: boolean }[];
  c: string;
  top?: number;
}) {
  return (
    <g>
      {actors.map((a) => (
        <g key={a.label}>
          <line x1={a.x} y1={top + 22} x2={a.x} y2={176} stroke={LINE} strokeDasharray="3 3" />
          <Box x={a.x - 36} y={top} w={72} h={22} text={a.label} size={10} />
        </g>
      ))}
      {msgs.map((m) => {
        const x1 = actors[m.from].x;
        const x2 = actors[m.to].x;
        const dir = Math.sign(x2 - x1);
        const color = m.tone === "hi" ? c : m.tone === "bad" ? BAD : MUTED;
        return (
          <g key={m.y}>
            <Arrow x1={x1 + dir * 2} y1={m.y} x2={x2 - dir * 2} y2={m.y} color={color} dashed={m.dashed} />
            <Label x={(x1 + x2) / 2} y={m.y - 8} text={m.text} size={9} color={m.tone && m.tone !== "plain" ? color : INK} />
          </g>
        );
      })}
    </g>
  );
}

function Divider({ x = 160 }: { x?: number }) {
  return <line x1={x} y1={8} x2={x} y2={172} stroke={LINE} strokeDasharray="4 3" />;
}

function Dashed({ x, y, w, h, c, children }: { x: number; y: number; w: number; h: number; c: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={PANEL} stroke={c} strokeWidth={1.5} strokeDasharray="5 3" />
      {children}
    </g>
  );
}

// ---------- Data Structures ----------

export function Strings({ c }: { c: string }) {
  return (
    <Frame label="Adding to an immutable string copies every character into a brand new string">
      <Label x={20} y={14} text={'s = "hello"'} anchor="start" />
      <Cells x={20} y={24} values={["h", "e", "l", "l", "o"]} />
      <Label x={160} y={36} text="old string, never changed" anchor="start" size={9} />
      <Arrow x1={46} y1={50} x2={46} y2={90} color={c} />
      <Label x={56} y={70} text={'s + "!" copies all of it'} anchor="start" size={9} color={c} />
      <Cells x={20} y={94} values={["h", "e", "l", "l", "o", "!"]} hi={[0, 1, 2, 3, 4, 5]} c={c} />
      <Label x={186} y={106} text="a new string" anchor="start" size={9} color={c} />
      <Label x={160} y={146} text="in a loop: n copies, O(n²)" size={9} color={BAD} />
      <Label x={160} y={164} text="StringBuilder or join: one buffer, O(n)" size={9} color={c} />
    </Frame>
  );
}

export function Matrix({ c }: { c: string }) {
  const rows = 4;
  const cols = 6;
  const near = new Set(["0,2", "2,2", "1,1", "1,3"]);
  return (
    <Frame label="A grid with 4 rows and 6 columns; cell row 1, column 2 and its four neighbours are highlighted">
      {Array.from({ length: cols }, (_, j) => (
        <Label key={`c${j}`} x={83 + j * 26} y={14} text={String(j)} size={9} />
      ))}
      {Array.from({ length: rows }, (_, i) => (
        <Label key={`r${i}`} x={58} y={36 + i * 24} text={String(i)} size={9} />
      ))}
      {Array.from({ length: rows * cols }, (_, k) => {
        const i = Math.floor(k / cols);
        const j = k % cols;
        const key = `${i},${j}`;
        const centre = key === "1,2";
        return (
          <Box
            key={key}
            x={70 + j * 26}
            y={24 + i * 24}
            w={26}
            h={24}
            r={0}
            text={centre ? "1,2" : undefined}
            size={9}
            color={c}
            fill={centre ? `${c}55` : near.has(key) ? `${c}22` : PANEL}
          />
        );
      })}
      <Label x={36} y={14} text="col" size={9} />
      <Label x={36} y={36} text="row" size={9} />
      <Label x={160} y={142} text="grid[1][2] and its 4 neighbours" size={9} color={c} />
      <Label x={160} y={160} text="R rows × C cols = R × C cells" size={9} />
    </Frame>
  );
}

export function Sets({ c }: { c: string }) {
  return (
    <Frame label="A list with duplicates becomes a set holding each value once">
      <Label x={72} y={20} text="list" size={9} />
      <Cells x={12} y={30} values={[3, 7, 3, 9, 7]} w={24} />
      <Arrow x1={136} y1={42} x2={174} y2={42} color={c} />
      <Label x={155} y={30} text="set()" size={9} color={c} />
      <rect x={180} y={18} width={130} height={48} rx={24} fill={PANEL} stroke={c} strokeWidth={1.5} />
      {[3, 7, 9].map((v, i) => (
        <Node key={v} x={215 + i * 30} y={42} r={12} text={String(v)} stroke={c} />
      ))}
      <Label x={245} y={78} text="each value once" size={9} color={c} />
      <Label x={160} y={118} text="contains(9)?" />
      <Label x={160} y={142} text="list: check every item, O(n)" size={9} color={BAD} />
      <Label x={160} y={160} text="hash set: jump to its bucket, O(1)" size={9} color={c} />
    </Frame>
  );
}

export function Traversal({ c }: { c: string }) {
  const nodes: [number, number, string][] = [
    [160, 18, "4"],
    [110, 48, "2"],
    [210, 48, "6"],
    [85, 80, "1"],
    [135, 80, "3"],
    [185, 80, "5"],
    [235, 80, "7"],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
  ];
  const rows: [string, string, boolean][] = [
    ["inorder", "1 2 3 4 5 6 7  sorted", true],
    ["preorder", "4 2 1 3 6 5 7", false],
    ["postorder", "1 3 2 5 7 6 4", false],
    ["level", "4 2 6 1 3 5 7", false],
  ];
  return (
    <Frame label="A binary search tree and the order each traversal visits its nodes">
      {edges.map(([a, b]) => (
        <line key={`${a}${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={LINE} strokeWidth={1.5} />
      ))}
      {nodes.map(([x, y, t]) => (
        <Node key={t} x={x} y={y} r={11} text={t} size={10} />
      ))}
      {rows.map(([name, order, hi], i) => (
        <g key={name}>
          <Label x={52} y={112 + i * 18} text={name} anchor="start" size={10} color={hi ? c : MUTED} />
          <Label x={134} y={112 + i * 18} text={order} anchor="start" size={10} color={hi ? c : INK} />
        </g>
      ))}
    </Frame>
  );
}

export function RingBuffer({ c }: { c: string }) {
  const values = ["", "", "a", "b", "c", "d", "", ""];
  const cx = 100;
  const cy = 92;
  const r = 60;
  const pos = (i: number) => {
    const a = ((-90 + i * 45) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  return (
    <Frame label="A circular buffer of 8 slots; head reads, tail writes, both wrap around">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={LINE} strokeDasharray="3 3" />
      {values.map((v, i) => {
        const [x, y] = pos(i);
        const tail = i === 6;
        return (
          <Box key={i} x={x - 13} y={y - 11} w={26} h={22} text={v || undefined} size={10} r={4} stroke={tail ? c : LINE} />
        );
      })}
      <Arrow x1={cx} y1={cy} x2={cx + 44} y2={cy} />
      <Label x={cx + 22} y={cy - 9} text="head" size={9} />
      <Arrow x1={cx} y1={cy} x2={cx - 44} y2={cy} color={c} />
      <Label x={cx - 22} y={cy - 9} text="tail" size={9} color={c} />
      <Label x={186} y={48} text="tail = (tail + 1) % 8" anchor="start" size={9} color={c} />
      <Label x={186} y={66} text="head = (head + 1) % 8" anchor="start" size={9} />
      <Label x={186} y={104} text="no shifting," anchor="start" size={9} />
      <Label x={186} y={118} text="no resizing" anchor="start" size={9} />
      <Label x={186} y={142} text="full? reject or" anchor="start" size={9} />
      <Label x={186} y={156} text="overwrite oldest" anchor="start" size={9} />
    </Frame>
  );
}

export function UnionFind({ c }: { c: string }) {
  return (
    <Frame label="Two groups as trees; union links one root under the other, find follows parents to the root">
      <Node x={60} y={44} text="1" stroke={c} color={c} />
      <Node x={32} y={100} text="2" />
      <Node x={88} y={100} text="3" />
      <Arrow x1={38} y1={88} x2={52} y2={57} />
      <Arrow x1={82} y1={88} x2={68} y2={57} />
      <Node x={250} y={44} text="4" />
      <Node x={250} y={100} text="5" />
      <Arrow x1={250} y1={87} x2={250} y2={59} />
      <Arrow x1={236} y1={44} x2={75} y2={44} color={c} dashed />
      <Label x={156} y={32} text="union(3, 5): root 4 → root 1" size={9} color={c} />
      <Label x={60} y={124} text="group A" size={9} />
      <Label x={250} y={124} text="group B" size={9} />
      <Label x={160} y={148} text="find(5): 5 → 4 → 1, the leader" size={9} />
      <Label x={160} y={166} text="same group? compare leaders" size={9} color={c} />
    </Frame>
  );
}

export function Bloom({ c }: { c: string }) {
  const bits = [0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0];
  const x0 = 28;
  const mid = (i: number) => x0 + i * 22 + 11;
  return (
    <Frame label="A Bloom filter: an item sets a few bits; one zero bit proves an item was never added">
      <Box x={36} y={14} w={56} h={22} text="add cat" size={9} stroke={c} color={c} />
      <Box x={222} y={14} w={66} h={22} text="dog?" size={9} />
      {[1, 4, 9].map((i) => (
        <Arrow key={`c${i}`} x1={64} y1={36} x2={mid(i)} y2={76} color={c} />
      ))}
      {[4, 7, 10].map((i) => (
        <Arrow key={`d${i}`} x1={255} y1={36} x2={mid(i)} y2={76} dashed />
      ))}
      <Cells x={x0} y={78} values={bits} w={22} hi={[1, 4, 9]} c={c} />
      <Box x={x0 + 7 * 22} y={78} w={22} h={24} r={0} text="0" size={10} stroke={BAD} color={BAD} />
      <Label x={160} y={126} text="all of cat's bits are 1: probably added" size={9} color={c} />
      <Label x={160} y={144} text="dog's bit 7 is 0: definitely not added" size={9} color={BAD} />
      <Label x={160} y={164} text="k hash functions pick the bits" size={9} />
    </Frame>
  );
}

// ---------- Algorithms ----------

export function Space({ c }: { c: string }) {
  return (
    <Frame label="Reversing in place needs two indexes; making a reversed copy needs n new cells">
      <Label x={20} y={12} text="O(1) extra: swap in place" anchor="start" size={9} color={c} />
      <path d="M 33 36 Q 85 8 137 36" fill="none" stroke={c} strokeWidth={1.5} />
      <path d="M 59 36 Q 85 20 111 36" fill="none" stroke={c} strokeWidth={1.5} strokeDasharray="3 3" />
      <Cells x={20} y={38} values={[1, 2, 3, 4, 5]} />
      <Label x={162} y={50} text="just i and j" anchor="start" size={9} color={c} />
      <Label x={20} y={96} text="O(n) extra: build a reversed copy" anchor="start" size={9} color={BAD} />
      <Cells x={20} y={110} values={[1, 2, 3, 4, 5]} />
      <Arrow x1={152} y1={122} x2={176} y2={122} />
      <Cells x={180} y={110} values={[5, 4, 3, 2, 1]} hi={[0, 1, 2, 3, 4]} c={BAD} />
      <Label x={245} y={150} text="n new cells" size={9} color={BAD} />
    </Frame>
  );
}

export function SimpleSorts({ c }: { c: string }) {
  return (
    <Frame label="Insertion sort lifts the next item and slides it into the sorted part">
      <Cells x={80} y={62} values={[2, 5, 8, "", 1]} w={32} hi={[0, 1, 2]} c={c} />
      <Box x={176} y={16} w={32} h={24} r={0} text="3" stroke={c} color={c} />
      <Label x={226} y={28} text="next item" anchor="start" size={9} />
      <path d="M 186 40 Q 150 54 113 60" fill="none" stroke={c} strokeWidth={1.5} strokeDasharray="4 3" />
      <polygon points="0,0 -7,-3.5 -7,3.5" fill={c} transform="translate(113 60) rotate(170)" />
      <Label x={128} y={98} text="sorted part" size={9} color={c} />
      <Label x={160} y={124} text="insertion: slide it into the sorted part" size={9} color={c} />
      <Label x={160} y={142} text="bubble: swap neighbours until no swaps" size={9} />
      <Label x={160} y={160} text="selection: take the smallest, put it next" size={9} />
    </Frame>
  );
}

export function PrefixSums({ c }: { c: string }) {
  return (
    <Frame label="An array and its prefix sums; a range sum is the difference of two prefix values">
      <Label x={52} y={40} text="a" anchor="end" size={10} />
      <Cells x={58} y={28} values={[3, 1, 4, 1, 5, 9]} w={34} hi={[1, 2, 3]} c={c} />
      <Label x={38} y={96} text="prefix" anchor="end" size={9} />
      <Cells x={41} y={84} values={[0, 3, 4, 8, 9, 14, 23]} w={34} hi={[1, 4]} c={c} />
      <Label x={160} y={68} text="range a[1..3] = 1 + 4 + 1" size={9} color={c} />
      <Label x={160} y={136} text="sum(a[1..3]) = prefix[4] - prefix[1]" size={10} color={c} />
      <Label x={160} y={156} text="= 9 - 3 = 6, one subtraction, O(1)" size={9} />
    </Frame>
  );
}

export function Greedy({ c }: { c: string }) {
  return (
    <Frame label="Making 6 from coins 1, 3 and 4: greedy uses three coins, the best answer uses two">
      <Label x={160} y={14} text="make 6 from coins 1, 3, 4" size={10} />
      <Label x={14} y={52} text="greedy" anchor="start" size={10} color={BAD} />
      {["4", "1", "1"].map((v, i) => (
        <Node key={i} x={96 + i * 34} y={52} r={14} text={v} stroke={BAD} />
      ))}
      <Label x={206} y={52} text="= 3 coins" anchor="start" size={10} color={BAD} />
      <Label x={14} y={100} text="best" anchor="start" size={10} color={c} />
      {["3", "3"].map((v, i) => (
        <Node key={i} x={96 + i * 34} y={100} r={14} text={v} stroke={c} />
      ))}
      <Label x={206} y={100} text="= 2 coins" anchor="start" size={10} color={c} />
      <Label x={160} y={146} text="greedy grabs the biggest coin first" size={9} />
      <Label x={160} y={164} text="and never reconsiders" size={9} />
    </Frame>
  );
}

export function Backtracking({ c }: { c: string }) {
  return (
    <Frame label="A tree of choices: one branch hits a dead end and is undone, the next branch finds a solution">
      <Box x={136} y={8} w={48} h={22} text="start" size={9} />
      <Box x={56} y={56} w={48} h={22} text="A" size={10} stroke={c} />
      <Box x={136} y={56} w={48} h={22} text="B" size={10} />
      <Box x={216} y={56} w={48} h={22} text="C" size={10} />
      <Arrow x1={150} y1={30} x2={88} y2={54} color={c} />
      <Arrow x1={160} y1={30} x2={160} y2={54} dashed />
      <Arrow x1={170} y1={30} x2={232} y2={54} dashed />
      <Box x={16} y={110} w={52} h={22} text="A, B" size={9} stroke={BAD} color={BAD} />
      <Box x={92} y={110} w={52} h={22} text="A, C" size={9} stroke={c} color={c} />
      <Arrow x1={72} y1={78} x2={46} y2={108} color={BAD} />
      <path d="M 30 108 Q 22 84 56 74" fill="none" stroke={BAD} strokeWidth={1.5} strokeDasharray="3 3" />
      <Arrow x1={88} y1={78} x2={114} y2={108} color={c} />
      <Label x={42} y={146} text="dead end: undo" size={9} color={BAD} />
      <Label x={118} y={146} text="solution" size={9} color={c} />
      <Label x={226} y={98} text="B, C: not tried yet," size={9} anchor="middle" />
      <Label x={226} y={112} text="or pruned early" size={9} anchor="middle" />
      <Label x={160} y={168} text="choose, check, undo, try the next" size={9} />
    </Frame>
  );
}

export function Dijkstra({ c }: { c: string }) {
  const p = { A: [40, 90], B: [160, 40], C: [160, 136], D: [280, 90] } as const;
  type K = keyof typeof p;
  const edges: [K, K, string, boolean][] = [
    ["A", "B", "4", false],
    ["A", "C", "1", true],
    ["C", "B", "2", true],
    ["B", "D", "1", true],
    ["C", "D", "5", false],
  ];
  const dist: [K, string, number, number][] = [
    ["A", "0", 40, 114],
    ["B", "3", 184, 30],
    ["C", "1", 184, 148],
    ["D", "4", 280, 114],
  ];
  return (
    <Frame label="Weighted graph: the shortest path from A to D goes A, C, B, D with total cost 4">
      {edges.map(([a, b, w, on]) => (
        <g key={a + b}>
          <line x1={p[a][0]} y1={p[a][1]} x2={p[b][0]} y2={p[b][1]} stroke={on ? c : LINE} strokeWidth={on ? 2.5 : 1.5} />
          <Label x={(p[a][0] + p[b][0]) / 2 + (a === "C" && b === "B" ? 10 : 0)} y={(p[a][1] + p[b][1]) / 2 - 8} text={w} size={10} color={on ? c : MUTED} />
        </g>
      ))}
      {(Object.keys(p) as K[]).map((k) => (
        <Node key={k} x={p[k][0]} y={p[k][1]} text={k} stroke={c} />
      ))}
      {dist.map(([k, d, x, y]) => (
        <Label key={k} x={x} y={y} text={`d=${d}`} size={9} color={c} />
      ))}
      <Label x={10} y={170} text="A to D: A, C, B, D = 4" anchor="start" size={9} color={c} />
    </Frame>
  );
}

export function TopoSort({ c }: { c: string }) {
  return (
    <Frame label="Courses with prerequisites form a graph with no cycles, and a valid order lists every prerequisite first">
      <Box x={16} y={22} w={56} h={24} text="intro" size={10} />
      <Box x={16} y={82} w={56} h={24} text="math" size={10} />
      <Box x={128} y={22} w={56} h={24} text="DS" size={10} />
      <Box x={128} y={112} w={56} h={24} text="web" size={10} />
      <Box x={244} y={56} w={60} h={24} text="algo" size={10} stroke={c} />
      <Arrow x1={72} y1={34} x2={126} y2={34} />
      <Arrow x1={64} y1={46} x2={136} y2={110} />
      <Arrow x1={184} y1={38} x2={242} y2={62} />
      <Arrow x1={72} y1={92} x2={242} y2={72} />
      <Label x={274} y={102} text="needs DS" size={9} />
      <Label x={274} y={116} text="and math" size={9} />
      <Label x={160} y={162} text="order: intro, math, DS, web, algo" size={9} color={c} />
    </Frame>
  );
}

// ---------- System Design ----------

export function Latency({ c }: { c: string }) {
  return (
    <Frame label="Latency is how long one trip takes; throughput is how many trips finish per second">
      <Label x={20} y={12} text="latency: how long one request takes" anchor="start" size={9} />
      <line x1={20} y1={42} x2={300} y2={42} stroke={LINE} strokeWidth={1.5} />
      <Box x={24} y={33} w={34} h={18} text="req" size={9} stroke={c} />
      <Arrow x1={62} y1={42} x2={296} y2={42} color={c} />
      <Label x={178} y={58} text="120 ms" size={10} color={c} />
      <Label x={20} y={86} text="throughput: how many finish per second" anchor="start" size={9} />
      {[0, 1, 2].map((lane) => (
        <g key={lane}>
          <line x1={20} y1={108 + lane * 22} x2={300} y2={108 + lane * 22} stroke={LINE} strokeWidth={1.5} />
          {[30, 110, 190].map((x) => (
            <Box key={x} x={x} y={100 + lane * 22} w={28} h={16} text="req" size={8} stroke={c} />
          ))}
        </g>
      ))}
      <Label x={160} y={170} text="3 lanes: 3x the throughput, same 120 ms" size={9} color={c} />
    </Frame>
  );
}

export function Cdn({ c }: { c: string }) {
  const edges = ["edge EU", "edge US", "edge Asia"];
  return (
    <Frame label="An origin server copies files to edge servers around the world; users download from the nearest edge">
      <Box x={8} y={70} w={70} h={34} text="origin" size={10} />
      {edges.map((e, i) => (
        <g key={e}>
          <Box x={142} y={14 + i * 58} w={74} h={26} text={e} size={9} stroke={c} />
          <Arrow x1={78} y1={87} x2={140} y2={27 + i * 58} dashed />
          <Box x={262} y={14 + i * 58} w={50} h={26} text="user" size={9} />
          <Arrow x1={260} y1={27 + i * 58} x2={218} y2={27 + i * 58} color={c} />
        </g>
      ))}
      <Label x={100} y={128} text="copy once" size={9} />
      <Label x={238} y={170} text="fetch from the nearest" size={9} color={c} />
    </Frame>
  );
}

export function Microservices({ c }: { c: string }) {
  return (
    <Frame label="A monolith holds every part in one deployable app; microservices split them into separate services">
      <Label x={72} y={12} text="monolith" size={10} />
      <rect x={12} y={22} width={120} height={112} rx={8} fill="none" stroke={LINE} strokeWidth={1.5} />
      {["users", "orders", "payments"].map((s, i) => (
        <Box key={s} x={24} y={34 + i * 32} w={96} h={24} text={s} size={10} />
      ))}
      <Label x={72} y={152} text="one deploy" size={9} />
      <Divider />
      <Label x={240} y={12} text="microservices" size={10} color={c} />
      <Box x={170} y={26} w={64} h={24} text="users" size={10} stroke={c} />
      <Box x={248} y={26} w={64} h={24} text="orders" size={10} stroke={c} />
      <Box x={202} y={100} w={76} h={24} text="payments" size={10} stroke={c} />
      <Arrow x1={234} y1={38} x2={246} y2={38} color={c} dashed />
      <Arrow x1={202} y1={50} x2={228} y2={98} color={c} dashed />
      <Arrow x1={280} y1={50} x2={254} y2={98} color={c} dashed />
      <Label x={240} y={140} text="calls over the network" size={9} color={c} />
      <Label x={240} y={158} text="each deploys alone" size={9} />
    </Frame>
  );
}

export function Gateway({ c }: { c: string }) {
  return (
    <Frame label="Clients call one API gateway, which handles auth and limits and routes to each service">
      <Box x={8} y={40} w={56} h={24} text="phone" size={10} />
      <Box x={8} y={100} w={56} h={24} text="web" size={10} />
      <Arrow x1={64} y1={52} x2={104} y2={74} />
      <Arrow x1={64} y1={112} x2={104} y2={92} />
      <Box x={106} y={44} w={92} h={76} stroke={c} />
      <Label x={152} y={64} text="gateway" size={11} color={c} />
      <Label x={152} y={86} text="auth, limits," size={9} />
      <Label x={152} y={100} text="logs, TLS" size={9} />
      {["users", "orders", "search"].map((s, i) => (
        <g key={s}>
          <Arrow x1={198} y1={82} x2={234} y2={28 + i * 54} color={c} />
          <Box x={236} y={16 + i * 54} w={76} h={24} text={s} size={10} />
        </g>
      ))}
      <Label x={152} y={160} text="one front door" size={9} color={c} />
    </Frame>
  );
}

export function Idempotency({ c }: { c: string }) {
  return (
    <Frame label="A payment is retried with the same idempotency key, and the server returns the first result instead of charging again">
      <Seq
        c={c}
        actors={[
          { x: 60, label: "client" },
          { x: 240, label: "server" },
        ]}
        msgs={[
          { from: 0, to: 1, y: 52, text: "POST /pay key=abc" },
          { from: 1, to: 0, y: 84, text: "200 OK (lost)", tone: "bad", dashed: true },
          { from: 0, to: 1, y: 116, text: "retry, same key=abc" },
          { from: 1, to: 0, y: 148, text: "seen abc: same result", tone: "hi" },
        ]}
      />
      <Label x={246} y={64} text="charge $10" anchor="start" size={9} color={c} />
      <Label x={246} y={128} text="no charge" anchor="start" size={9} color={c} />
    </Frame>
  );
}

export function HashRing({ c }: { c: string }) {
  const cx = 96;
  const cy = 90;
  const r = 60;
  const at = (deg: number, rad = r) => {
    const a = (deg * Math.PI) / 180;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  };
  const servers: [string, number][] = [
    ["A", -90],
    ["B", 30],
    ["C", 150],
  ];
  const keys: [string, number, boolean][] = [
    ["k1", -30, true],
    ["k2", 90, false],
    ["k3", 200, false],
  ];
  const [dx, dy] = at(0);
  return (
    <Frame label="Servers and keys on a hash ring; each key goes to the next server clockwise, and a new server takes only one key">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={LINE} strokeWidth={1.5} />
      {keys.map(([k, deg, moved]) => {
        const [x, y] = at(deg);
        const [lx, ly] = at(deg, r + 16);
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={5} fill={moved ? c : MUTED} />
            <Label x={lx} y={ly} text={k} size={9} color={moved ? c : MUTED} />
          </g>
        );
      })}
      {servers.map(([s, deg]) => {
        const [x, y] = at(deg);
        return <Node key={s} x={x} y={y} text={s} />;
      })}
      <circle cx={dx} cy={dy} r={13} fill={PANEL} stroke={c} strokeWidth={1.5} strokeDasharray="3 2" />
      <Label x={dx} y={dy} text="D" size={11} color={c} />
      <Label x={186} y={36} text="key → next server" anchor="start" size={9} />
      <Label x={186} y={50} text="clockwise" anchor="start" size={9} />
      <Label x={186} y={78} text="add D: only k1 moves" anchor="start" size={9} color={c} />
      <Label x={186} y={120} text="hash % N: change N" anchor="start" size={9} />
      <Label x={186} y={134} text="and almost every" anchor="start" size={9} color={BAD} />
      <Label x={186} y={148} text="key moves" anchor="start" size={9} color={BAD} />
    </Frame>
  );
}

export function Breaker({ c }: { c: string }) {
  return (
    <Frame label="Circuit breaker states: closed opens after failures, open becomes half-open after a cool-down, a good test call closes it">
      <Box x={16} y={72} w={76} h={30} text="closed" size={10} stroke={c} color={c} />
      <Box x={226} y={18} w={76} h={30} text="open" size={10} stroke={BAD} color={BAD} />
      <Box x={226} y={124} w={86} h={30} text="half-open" size={10} />
      <Arrow x1={92} y1={80} x2={224} y2={38} color={BAD} />
      <Label x={130} y={40} text="too many failures" size={9} color={BAD} />
      <Arrow x1={264} y1={48} x2={264} y2={122} />
      <Label x={256} y={86} text="after cool-down" anchor="end" size={9} />
      <Arrow x1={224} y1={136} x2={94} y2={96} color={c} />
      <Label x={142} y={132} text="test call works" size={9} color={c} />
      <Label x={160} y={172} text="open: fail fast, leave the sick service alone" size={9} />
    </Frame>
  );
}

// ---------- Operating Systems ----------

export function Kernel({ c }: { c: string }) {
  return (
    <Frame label="A program in user mode makes a system call; the kernel in kernel mode talks to the hardware">
      <Box x={70} y={12} w={190} h={30} text="your program: read(file)" size={10} />
      <line x1={8} y1={64} x2={312} y2={64} stroke={LINE} strokeDasharray="4 3" />
      <Label x={8} y={54} text="user mode" anchor="start" size={9} />
      <Label x={8} y={76} text="kernel mode" anchor="start" size={9} color={c} />
      <Arrow x1={165} y1={42} x2={165} y2={86} color={c} />
      <Label x={172} y={64} text="system call" anchor="start" size={9} color={c} />
      <Box x={70} y={88} w={190} h={30} text="kernel" size={10} stroke={c} color={c} />
      <Arrow x1={165} y1={118} x2={165} y2={136} />
      <Box x={70} y={138} w={190} h={30} text="hardware: disk, network" size={10} />
    </Frame>
  );
}

export function MemHierarchy({ c }: { c: string }) {
  const levels: [string, string][] = [
    ["registers", "< 1 ns"],
    ["cache", "~1 ns"],
    ["RAM", "~100 ns"],
    ["SSD", "~100 µs"],
    ["disk, network", "~10 ms"],
  ];
  return (
    <Frame label="Memory hierarchy from small fast registers at the top to big slow disk at the bottom">
      {levels.map(([name, time], i) => {
        const w = 66 + i * 36;
        return (
          <g key={name}>
            <Box x={118 - w / 2} y={10 + i * 32} w={w} h={26} text={name} size={10} stroke={i === 1 ? c : LINE} color={i === 1 ? c : INK} />
            <Label x={232} y={23 + i * 32} text={time} anchor="start" size={9} color={i === 1 ? c : MUTED} />
          </g>
        );
      })}
      <Arrow x1={302} y1={150} x2={302} y2={16} color={c} />
      <Label x={296} y={170} text="faster" anchor="end" size={9} color={c} />
    </Frame>
  );
}

export function FileSystem({ c }: { c: string }) {
  return (
    <Frame label="A process holds a file descriptor; a folder maps a name to an inode, which points to the disk blocks">
      <Box x={8} y={10} w={70} h={24} text="process" size={10} />
      <Arrow x1={78} y1={24} x2={150} y2={64} color={c} />
      <Label x={124} y={30} text="fd 3" size={9} color={c} />
      <Box x={8} y={66} w={110} h={22} text="/home/jay" size={9} />
      <Box x={8} y={88} w={110} h={22} text="notes.txt → 812" size={9} r={0} stroke={c} color={c} />
      <Box x={8} y={110} w={110} h={22} text="cv.pdf → 977" size={9} r={0} />
      <Arrow x1={118} y1={99} x2={148} y2={99} color={c} />
      <Box x={150} y={62} w={84} h={78} />
      <Label x={192} y={76} text="inode 812" size={10} color={c} />
      <Label x={192} y={96} text="size: 2 KB" size={9} />
      <Label x={192} y={110} text="owner: jay" size={9} />
      <Label x={192} y={124} text="blocks →" size={9} />
      <Arrow x1={234} y1={124} x2={244} y2={124} />
      <Cells x={246} y={112} values={["", "", ""]} w={22} hi={[0, 1, 2]} c={c} />
      <Label x={279} y={150} text="disk blocks" size={9} />
      <Label x={63} y={150} text="folder: names" size={9} />
    </Frame>
  );
}

export function Interrupt({ c }: { c: string }) {
  return (
    <Frame label="The CPU runs an app, a keyboard interrupt runs a short handler, then the app resumes">
      <Box x={112} y={14} w={80} h={24} text="keyboard" size={10} />
      <Arrow x1={152} y1={38} x2={152} y2={84} color={c} />
      <Label x={158} y={60} text="interrupt!" anchor="start" size={9} color={c} />
      <Label x={6} y={98} text="CPU" anchor="start" size={9} />
      <Box x={30} y={86} w={92} h={24} text="app" size={10} r={0} />
      <Box x={122} y={86} w={60} h={24} text="handler" size={9} r={0} stroke={c} color={c} />
      <Box x={182} y={86} w={118} h={24} text="app" size={10} r={0} />
      <Label x={122} y={124} text="save state" size={9} />
      <Label x={182} y={124} text="resume" size={9} />
      <Arrow x1={30} y1={146} x2={300} y2={146} />
      <Label x={165} y={162} text="time" size={9} />
    </Frame>
  );
}

export function Ipc({ c }: { c: string }) {
  return (
    <Frame label="A pipe streams bytes from ls to grep; two processes can also share a block of memory guarded by a lock">
      <Box x={16} y={20} w={60} h={30} text="ls" size={10} />
      <Box x={244} y={20} w={60} h={30} text="grep" size={10} />
      <line x1={76} y1={28} x2={244} y2={28} stroke={LINE} strokeWidth={1.5} />
      <line x1={76} y1={42} x2={244} y2={42} stroke={LINE} strokeWidth={1.5} />
      <Arrow x1={92} y1={35} x2={226} y2={35} color={c} />
      <Label x={160} y={62} text="pipe: a one way byte stream" size={9} color={c} />
      <Box x={16} y={110} w={60} h={30} text="P1" size={10} />
      <Box x={244} y={110} w={60} h={30} text="P2" size={10} />
      <Box x={114} y={104} w={92} h={42} text="shared memory" size={9} />
      <Arrow x1={76} y1={125} x2={112} y2={125} dashed />
      <Arrow x1={244} y1={125} x2={208} y2={125} dashed />
      <Label x={160} y={164} text="fastest, but needs a lock" size={9} />
    </Frame>
  );
}

export function Gc({ c }: { c: string }) {
  return (
    <Frame label="Objects reachable from the roots are kept; objects nothing reaches are freed">
      <Box x={8} y={44} w={56} h={30} text="roots" size={10} />
      <Node x={110} y={59} text="A" stroke={c} />
      <Node x={186} y={30} text="B" stroke={c} />
      <Node x={186} y={88} text="C" stroke={c} />
      <Arrow x1={64} y1={59} x2={95} y2={59} color={c} />
      <Arrow x1={123} y1={53} x2={172} y2={35} color={c} />
      <Arrow x1={123} y1={65} x2={172} y2={83} color={c} />
      <Label x={212} y={58} text="reachable: kept" anchor="start" size={9} color={c} />
      <Node x={110} y={136} text="D" stroke={BAD} color={BAD} />
      <Node x={176} y={136} text="E" stroke={BAD} color={BAD} />
      <Arrow x1={123} y1={136} x2={161} y2={136} color={BAD} dashed />
      <Label x={202} y={136} text="unreachable: freed" anchor="start" size={9} color={BAD} />
      <Label x={160} y={170} text="mark from the roots, sweep the rest" size={9} />
    </Frame>
  );
}

export function PageReplace({ c }: { c: string }) {
  const pages: [string, string, boolean][] = [
    ["page 1", "used 1 step ago", false],
    ["page 2", "used 5 steps ago", true],
    ["page 3", "used 2 steps ago", false],
  ];
  return (
    <Frame label="RAM holds three pages; when page 4 arrives LRU evicts page 2, the one unused the longest">
      <Label x={160} y={10} text="RAM is full: 3 frames" size={9} />
      {pages.map(([p, used, victim], i) => (
        <g key={p}>
          <Box x={20 + i * 100} y={22} w={80} h={30} text={p} size={10} stroke={victim ? c : LINE} color={victim ? c : INK} />
          <Label x={60 + i * 100} y={64} text={used} size={8} color={victim ? c : MUTED} />
        </g>
      ))}
      <Box x={120} y={112} w={80} h={28} text="page 4" size={10} stroke={c} />
      <Arrow x1={160} y1={110} x2={160} y2={76} color={c} />
      <Label x={172} y={93} text="LRU evicts page 2" anchor="start" size={9} color={c} />
      <Label x={160} y={164} text="FIFO would evict page 1, the first loaded" size={9} />
    </Frame>
  );
}

// ---------- Networking ----------

export function Layers({ c }: { c: string }) {
  const layers: [string, boolean][] = [
    ["application: HTTP, DNS", false],
    ["transport: TCP, UDP", true],
    ["network: IP", false],
    ["link: Ethernet, Wi-Fi", false],
  ];
  return (
    <Frame label="Four network layers: application, transport, network and link">
      {layers.map(([name, on], i) => (
        <Box key={name} x={70} y={10 + i * 34} w={180} h={28} text={name} size={10} stroke={on ? c : LINE} color={on ? c : INK} />
      ))}
      <Arrow x1={40} y1={14} x2={40} y2={132} />
      <Label x={40} y={148} text="send" size={9} />
      <Arrow x1={280} y1={132} x2={280} y2={14} />
      <Label x={280} y={148} text="receive" size={9} />
      <Label x={160} y={168} text="each layer adds its own header" size={9} />
    </Frame>
  );
}

export function HttpMethods({ c }: { c: string }) {
  const rows: [string, string, string][] = [
    ["GET", "read", "yes"],
    ["POST", "create", "no"],
    ["PUT", "replace", "yes"],
    ["PATCH", "update part", "not always"],
    ["DELETE", "remove", "yes"],
  ];
  return (
    <Frame label="HTTP methods, what each does, and whether repeating it is safe">
      <Label x={46} y={14} text="method" size={9} />
      <Label x={146} y={14} text="does" size={9} />
      <Label x={256} y={14} text="idempotent" size={9} />
      {rows.map(([m, does, idem], i) => (
        <g key={m}>
          <Box x={12} y={26 + i * 28} w={68} h={26} text={m} size={10} r={0} color={c} />
          <Box x={80} y={26 + i * 28} w={132} h={26} text={does} size={10} r={0} />
          <Box x={212} y={26 + i * 28} w={96} h={26} text={idem} size={9} r={0} color={idem === "yes" ? c : idem === "no" ? BAD : MUTED} />
        </g>
      ))}
    </Frame>
  );
}

export function Handshake({ c }: { c: string }) {
  return (
    <Frame label="TCP handshake: client sends SYN, server answers SYN-ACK, client sends ACK, then data flows">
      <Seq
        c={c}
        actors={[
          { x: 70, label: "client" },
          { x: 250, label: "server" },
        ]}
        msgs={[
          { from: 0, to: 1, y: 52, text: "1. SYN" },
          { from: 1, to: 0, y: 82, text: "2. SYN-ACK" },
          { from: 0, to: 1, y: 112, text: "3. ACK" },
          { from: 0, to: 1, y: 146, text: "data", tone: "hi" },
        ]}
      />
      <Label x={160} y={168} text="one round trip before the first byte" size={9} />
    </Frame>
  );
}

export function Cookies({ c }: { c: string }) {
  return (
    <Frame label="After login the server sets a session cookie; the browser sends it back and the server looks up the session">
      <Seq
        c={c}
        actors={[
          { x: 56, label: "browser" },
          { x: 236, label: "server" },
        ]}
        msgs={[
          { from: 0, to: 1, y: 50, text: "POST /login" },
          { from: 1, to: 0, y: 80, text: "Set-Cookie: sid=8f2a", tone: "hi" },
          { from: 0, to: 1, y: 110, text: "GET /cart  sid=8f2a", tone: "hi" },
        ]}
      />
      <Box x={178} y={126} w={134} h={44} stroke={c} />
      <Label x={245} y={139} text="server sessions" size={9} />
      <Label x={245} y={156} text="8f2a → Jay, cart" size={10} color={c} />
    </Frame>
  );
}

export function Cors({ c }: { c: string }) {
  return (
    <Frame label="The browser sends the page's origin to the API and only lets the page read the reply if the API allows that origin">
      <Seq
        c={c}
        actors={[
          { x: 50, label: "app.com JS" },
          { x: 160, label: "browser" },
          { x: 270, label: "api.com" },
        ]}
        msgs={[
          { from: 0, to: 1, y: 50, text: "fetch()" },
          { from: 1, to: 2, y: 78, text: "Origin: app.com" },
          { from: 2, to: 1, y: 108, text: "Allow-Origin: app.com", tone: "hi" },
          { from: 1, to: 0, y: 138, text: "ok, read it", tone: "hi" },
        ]}
      />
      <Label x={160} y={166} text="no header: the browser blocks it" size={9} color={BAD} />
    </Frame>
  );
}

export function HttpVersions({ c }: { c: string }) {
  const h2 = ["A", "B", "C", "A", "B", "C", "A", "B", "C"];
  const h3: [string, boolean][] = [
    ["A", false],
    ["B", false],
    ["C", false],
    ["A", false],
    ["x", true],
    ["C", false],
    ["A", false],
    ["C", false],
  ];
  return (
    <Frame label="HTTP/1.1 sends one request at a time, HTTP/2 interleaves them on one connection, HTTP/3 keeps going when one stream loses a packet">
      <Label x={12} y={10} text="HTTP/1.1: one at a time" anchor="start" size={9} />
      {["A", "B", "C"].map((t, i) => (
        <Box key={t} x={12 + i * 76} y={20} w={70} h={20} text={t} size={9} r={0} />
      ))}
      <Label x={12} y={62} text="HTTP/2: interleaved on one connection" anchor="start" size={9} color={c} />
      {h2.map((t, i) => (
        <Box key={i} x={12 + i * 28} y={72} w={28} h={20} text={t} size={9} r={0} stroke={c} />
      ))}
      <Label x={12} y={114} text="HTTP/3 (QUIC over UDP): a lost B packet" anchor="start" size={9} />
      {h3.map(([t, lost], i) => (
        <Box key={i} x={12 + i * 28} y={124} w={28} h={20} text={t} size={9} r={0} stroke={lost ? BAD : c} color={lost ? BAD : INK} />
      ))}
      <Label x={12} y={162} text="only stalls B; A and C keep going" anchor="start" size={9} color={c} />
    </Frame>
  );
}

export function Nat({ c }: { c: string }) {
  const devices = ["laptop .2", "phone .3", "tv .4"];
  return (
    <Frame label="Devices on a private subnet share one public IP address through the router's NAT">
      <Label x={52} y={10} text="192.168.1.0/24" size={9} color={c} />
      {devices.map((d, i) => (
        <g key={d}>
          <Box x={8} y={22 + i * 36} w={88} h={26} text={d} size={9} />
          <Arrow x1={96} y1={35 + i * 36} x2={128} y2={71} />
        </g>
      ))}
      <Box x={130} y={50} w={64} h={42} text="NAT" size={11} stroke={c} color={c} />
      <Arrow x1={194} y1={71} x2={226} y2={71} color={c} />
      <Box x={228} y={56} w={84} h={30} text="internet" size={10} />
      <Label x={270} y={100} text="sees 203.0.113.7" size={9} />
      <Label x={160} y={138} text="router remembers: :5001 → .2, :5002 → .3" size={9} />
      <Label x={160} y={160} text="/24 = 256 addresses" size={9} color={c} />
    </Frame>
  );
}

// ---------- Databases ----------

export function SqlSelect({ c }: { c: string }) {
  const rows: [string, string, boolean][] = [
    ["Ada", "36", true],
    ["Linus", "15", false],
    ["Grace", "52", true],
    ["Alan", "41", true],
  ];
  return (
    <Frame label="A SELECT with WHERE age over 18 keeps three of four rows">
      <Label x={160} y={10} text="SELECT name FROM users WHERE age > 18" size={9} color={c} />
      <Box x={30} y={22} w={120} h={22} text="name" size={9} r={0} color={MUTED} />
      <Box x={150} y={22} w={80} h={22} text="age" size={9} r={0} color={MUTED} />
      {rows.map(([name, age, keep], i) => (
        <g key={name}>
          <Box x={30} y={44 + i * 22} w={120} h={22} text={name} size={10} r={0} stroke={keep ? c : LINE} color={keep ? INK : MUTED} />
          <Box x={150} y={44 + i * 22} w={80} h={22} text={age} size={10} r={0} stroke={keep ? c : LINE} color={keep ? INK : MUTED} />
        </g>
      ))}
      <Label x={238} y={77} text="filtered out" anchor="start" size={9} color={BAD} />
      <Label x={160} y={152} text="result: Ada, Grace, Alan" size={10} color={c} />
    </Frame>
  );
}

export function GroupBy({ c }: { c: string }) {
  const groups: [string, number][] = [
    ["IN", 3],
    ["US", 2],
    ["UK", 1],
  ];
  return (
    <Frame label="Rows grouped by country with a count per group; HAVING keeps only groups with more than one row">
      <Label x={50} y={12} text="country" size={9} />
      <Cells x={20} y={22} values={["IN", "US", "IN", "UK", "US", "IN"]} w={20} h={20} size={8} />
      <Label x={80} y={60} text="6 rows" size={9} />
      <Arrow x1={150} y1={32} x2={176} y2={32} color={c} />
      <Label x={146} y={52} text="GROUP BY" size={9} color={c} />
      <Label x={244} y={12} text="country, COUNT(*)" size={9} />
      {groups.map(([g, n], i) => (
        <Box key={g} x={184} y={22 + i * 26} w={120} h={24} text={`${g}   ${n}`} size={10} r={0} stroke={n > 1 ? c : LINE} color={n > 1 ? INK : MUTED} />
      ))}
      <Label x={160} y={124} text="HAVING COUNT(*) > 1 keeps IN and US" size={9} color={c} />
      <Label x={160} y={146} text="WHERE: filters rows, before grouping" size={9} />
      <Label x={160} y={162} text="HAVING: filters groups, after" size={9} />
    </Frame>
  );
}

export function QueryPlan({ c }: { c: string }) {
  return (
    <Frame label="EXPLAIN shows a full table scan of a million rows; after adding an index the plan reads 12 rows">
      <Label x={160} y={10} text="EXPLAIN SELECT * FROM orders WHERE user_id = 7" size={8} />
      <Box x={12} y={22} w={296} h={40} stroke={BAD} />
      <Label x={24} y={35} text="Seq Scan on orders" anchor="start" size={10} color={BAD} />
      <Label x={24} y={50} text="reads 1,000,000 rows" anchor="start" size={9} />
      <Arrow x1={160} y1={64} x2={160} y2={94} color={c} />
      <Label x={168} y={79} text="CREATE INDEX ON orders(user_id)" anchor="start" size={8} color={c} />
      <Box x={12} y={96} w={296} h={40} stroke={c} />
      <Label x={24} y={109} text="Index Scan using orders_user_id" anchor="start" size={10} color={c} />
      <Label x={24} y={124} text="reads 12 rows" anchor="start" size={9} />
      <Label x={160} y={160} text="read the plan, then fix" size={9} />
    </Frame>
  );
}

export function NPlusOne({ c }: { c: string }) {
  const lots = ["author of post 1", "author of post 2", "author of post 3", "...", "author of post 100"];
  return (
    <Frame label="N plus one: one query for posts then one per author, versus two queries in total">
      <Label x={80} y={10} text="N+1: 101 queries" size={10} color={BAD} />
      <Box x={14} y={20} w={132} h={20} text="SELECT posts" size={9} r={0} />
      {lots.map((t, i) => (
        <Box key={t} x={14} y={46 + i * 18} w={132} h={18} text={t} size={8} r={0} stroke={t === "..." ? LINE : BAD} />
      ))}
      <Divider />
      <Label x={240} y={10} text="fixed: 2 queries" size={10} color={c} />
      <Box x={174} y={20} w={132} h={20} text="SELECT posts" size={9} r={0} />
      <Box x={174} y={46} w={132} h={20} text="SELECT authors" size={9} r={0} stroke={c} color={c} />
      <Label x={240} y={80} text="WHERE id IN (1..100)" size={9} color={c} />
      <Label x={240} y={104} text="or one JOIN" size={9} />
    </Frame>
  );
}

export function NosqlTypes({ c }: { c: string }) {
  return (
    <Frame label="Four NoSQL families: key-value, document, wide column and graph">
      <Box x={8} y={6} w={148} h={80} />
      <Label x={82} y={20} text="key-value" size={10} color={c} />
      <Label x={82} y={46} text="user:42 → {...}" size={9} />
      <Label x={82} y={70} text="Redis" size={9} />
      <Box x={164} y={6} w={148} h={80} />
      <Label x={238} y={20} text="document" size={10} color={c} />
      <Label x={238} y={40} text="{ name: 'Ada'," size={9} />
      <Label x={238} y={54} text="  tags: [...] }" size={9} />
      <Label x={238} y={72} text="MongoDB" size={9} />
      <Box x={8} y={92} w={148} h={82} />
      <Label x={82} y={106} text="wide column" size={10} color={c} />
      <Cells x={27} y={118} values={["id", "c1", "c2", "c3", "..."]} w={22} h={18} size={8} />
      <Label x={82} y={158} text="Cassandra" size={9} />
      <Box x={164} y={92} w={148} h={82} />
      <Label x={238} y={106} text="graph" size={10} color={c} />
      <line x1={204} y1={136} x2={238} y2={124} stroke={c} strokeWidth={1.5} />
      <line x1={238} y1={124} x2={272} y2={138} stroke={c} strokeWidth={1.5} />
      <line x1={204} y1={136} x2={272} y2={138} stroke={c} strokeWidth={1.5} />
      <Node x={204} y={136} r={7} />
      <Node x={238} y={124} r={7} />
      <Node x={272} y={138} r={7} />
      <Label x={238} y={160} text="Neo4j" size={9} />
    </Frame>
  );
}

export function Isolation({ c }: { c: string }) {
  const levels: [string, boolean][] = [
    ["serializable", true],
    ["repeatable read", false],
    ["read committed (default)", false],
    ["read uncommitted", false],
  ];
  return (
    <Frame label="Isolation levels from serializable, the safest and slowest, down to read uncommitted">
      {levels.map(([name, on], i) => (
        <Box key={name} x={40} y={10 + i * 32} w={200} h={26} text={name} size={10} stroke={on ? c : LINE} color={on ? c : INK} />
      ))}
      <Arrow x1={266} y1={130} x2={266} y2={14} color={c} />
      <Label x={290} y={22} text="safer" size={9} color={c} />
      <Label x={290} y={122} text="faster" size={9} />
      <Label x={160} y={160} text="how much of others' unfinished work you see" size={9} />
    </Frame>
  );
}

export function Mvcc({ c }: { c: string }) {
  return (
    <Frame label="With MVCC a writer adds a new row version while a reader keeps seeing the last committed one">
      <Label x={160} y={12} text="writers add versions, readers never wait" size={9} color={c} />
      <Label x={75} y={36} text="v1: committed" size={9} />
      <Box x={20} y={46} w={110} h={34} text="balance 100" size={10} stroke={c} />
      <Label x={245} y={36} text="v2: being written" size={9} />
      <Box x={190} y={46} w={110} h={34} text="balance 70" size={10} />
      <Arrow x1={188} y1={63} x2={132} y2={63} dashed />
      <Label x={160} y={92} text="older" size={9} />
      <Box x={20} y={124} w={80} h={26} text="T1 reads" size={9} stroke={c} />
      <Arrow x1={60} y1={122} x2={60} y2={82} color={c} />
      <Label x={106} y={137} text="sees 100" anchor="start" size={9} color={c} />
      <Box x={220} y={124} w={80} h={26} text="T2 writes" size={9} />
      <Arrow x1={260} y1={122} x2={260} y2={82} />
    </Frame>
  );
}

// ---------- OOP & Design ----------

export function Inheritance({ c }: { c: string }) {
  return (
    <Frame label="Dog and Cat extend Animal, inheriting its name and eat method and adding their own">
      <Box x={110} y={12} w={100} h={24} text="Animal" size={10} stroke={c} color={c} />
      <Box x={110} y={36} w={100} h={22} text="name, eat()" size={9} r={0} />
      <Box x={30} y={108} w={100} h={24} text="Dog" size={10} />
      <Box x={30} y={132} w={100} h={22} text="bark()" size={9} r={0} />
      <Box x={190} y={108} w={100} h={24} text="Cat" size={10} />
      <Box x={190} y={132} w={100} h={22} text="meow()" size={9} r={0} />
      <Arrow x1={80} y1={106} x2={140} y2={60} color={c} />
      <Arrow x1={240} y1={106} x2={180} y2={60} color={c} />
      <Label x={160} y={86} text="extends" size={9} color={c} />
      <Label x={160} y={172} text="a Dog is an Animal" size={9} />
    </Frame>
  );
}

export function Polymorphism({ c }: { c: string }) {
  return (
    <Frame label="A loop calls area on every shape, and each shape runs its own version">
      <Box x={8} y={58} w={124} h={44} />
      <Label x={16} y={72} text="for s in shapes:" anchor="start" size={9} />
      <Label x={16} y={88} text="  s.area()" anchor="start" size={9} color={c} />
      <Arrow x1={132} y1={72} x2={178} y2={36} color={c} />
      <Arrow x1={132} y1={88} x2={178} y2={124} color={c} />
      <Box x={180} y={22} w={132} h={26} text="Circle.area()" size={10} />
      <Label x={246} y={62} text="π × r²" size={10} color={c} />
      <Box x={180} y={112} w={132} h={26} text="Square.area()" size={10} />
      <Label x={246} y={152} text="side²" size={10} color={c} />
      <Label x={70} y={140} text="the real type" size={9} />
      <Label x={70} y={154} text="picks the method" size={9} />
    </Frame>
  );
}

export function StaticInstance({ c }: { c: string }) {
  const dogs = ['name = "Rex"', 'name = "Bella"', 'name = "Max"'];
  return (
    <Frame label="One static count belongs to the Dog class and is shared; each dog object has its own name">
      <Box x={100} y={10} w={120} h={24} text="class Dog" size={10} />
      <Box x={100} y={34} w={120} h={24} text="static count = 3" size={9} r={0} stroke={c} color={c} />
      {dogs.map((d, i) => (
        <g key={d}>
          <Box x={8 + i * 106} y={112} w={98} h={30} text={d} size={9} />
          <Arrow x1={57 + i * 106} y1={110} x2={130 + i * 30} y2={60} color={c} dashed />
        </g>
      ))}
      <Label x={286} y={82} text="shared" size={9} color={c} />
      <Label x={160} y={162} text="each object: its own name" size={9} />
    </Frame>
  );
}

export function Strategy({ c }: { c: string }) {
  const impls = ["Standard", "Express", "Pickup"];
  return (
    <Frame label="Checkout depends on a ShippingStrategy interface, and Standard, Express and Pickup each implement it">
      <Box x={8} y={66} w={76} h={30} text="Checkout" size={10} />
      <Arrow x1={84} y1={81} x2={106} y2={81} color={c} />
      <Dashed x={108} y={60} w={112} h={42} c={c}>
        <Label x={164} y={74} text="interface" size={8} color={c} />
        <Label x={164} y={88} text="ShippingStrategy" size={9} color={c} />
      </Dashed>
      {impls.map((s, i) => (
        <g key={s}>
          <Box x={240} y={14 + i * 54} w={72} h={26} text={s} size={10} />
          <Arrow x1={238} y1={27 + i * 54} x2={222} y2={81} dashed />
        </g>
      ))}
      <Label x={160} y={164} text="pick one at runtime, no if/else" size={9} color={c} />
    </Frame>
  );
}

export function Singleton({ c }: { c: string }) {
  const callers = ["orders", "billing", "auth"];
  return (
    <Frame label="Every caller asks getInstance and receives the same single config object">
      {callers.map((s, i) => (
        <g key={s}>
          <Box x={8} y={18 + i * 52} w={68} h={26} text={s} size={10} />
          <Arrow x1={76} y1={31 + i * 52} x2={110} y2={84} />
        </g>
      ))}
      <Box x={112} y={70} w={100} h={30} text="getInstance()" size={9} />
      <Arrow x1={212} y1={85} x2={238} y2={85} color={c} />
      <Box x={240} y={64} w={72} h={42} text="config" size={11} stroke={c} color={c} />
      <Label x={276} y={52} text="just one" size={9} color={c} />
      <Label x={162} y={160} text="same object for everyone" size={9} />
    </Frame>
  );
}

export function Adapter({ c }: { c: string }) {
  return (
    <Frame label="An adapter turns a pay call from your code into the new library's makePayment call">
      <Label x={160} y={14} text="translate one interface into another" size={9} color={c} />
      <Box x={8} y={62} w={72} h={36} text="your code" size={10} />
      <Box x={112} y={56} w={96} h={48} text="adapter" size={11} stroke={c} color={c} />
      <Box x={240} y={62} w={72} h={36} text="new lib" size={10} />
      <Arrow x1={80} y1={80} x2={110} y2={80} color={c} />
      <Arrow x1={208} y1={80} x2={238} y2={80} color={c} />
      <Label x={44} y={116} text="pay(10)" size={9} />
      <Label x={276} y={116} text="makePayment" size={9} />
      <Label x={276} y={130} text="(1000 cents)" size={9} />
      <Label x={160} y={162} text="swap the library, keep your code" size={9} />
    </Frame>
  );
}

export function Mvc({ c }: { c: string }) {
  return (
    <Frame label="MVC: the user clicks, the controller updates the model, the model notifies the view, the view renders for the user">
      <Box x={120} y={12} w={80} h={28} text="Model" size={10} stroke={c} color={c} />
      <Box x={14} y={96} w={80} h={28} text="View" size={10} />
      <Box x={222} y={96} w={92} h={28} text="Controller" size={10} />
      <Box x={130} y={146} w={60} h={24} text="user" size={10} />
      <Arrow x1={190} y1={156} x2={250} y2={126} />
      <Label x={238} y={150} text="click" anchor="start" size={9} />
      <Arrow x1={256} y1={94} x2={196} y2={42} color={c} />
      <Label x={238} y={62} text="update" anchor="start" size={9} color={c} />
      <Arrow x1={124} y1={42} x2={64} y2={94} />
      <Label x={82} y={62} text="notify" anchor="end" size={9} />
      <Arrow x1={64} y1={126} x2={128} y2={156} />
      <Label x={82} y={150} text="render" anchor="end" size={9} />
    </Frame>
  );
}

export function Di({ c }: { c: string }) {
  return (
    <Frame label="Without injection the service builds its own database; with injection a real or fake database is passed in">
      <Label x={80} y={12} text="builds its own" size={10} color={BAD} />
      <Box x={14} y={24} w={132} h={70} />
      <Label x={80} y={38} text="OrderService" size={10} />
      <Box x={26} y={52} w={108} h={30} text="new Database()" size={9} stroke={BAD} color={BAD} />
      <Label x={80} y={116} text="can't swap it in tests" size={9} color={BAD} />
      <Divider />
      <Label x={240} y={12} text="injected" size={10} color={c} />
      <Box x={174} y={24} w={132} h={36} text="OrderService(db)" size={9} stroke={c} />
      <Box x={174} y={104} w={60} h={26} text="Database" size={9} />
      <Box x={246} y={104} w={60} h={26} text="FakeDb" size={9} stroke={c} color={c} />
      <Arrow x1={204} y1={102} x2={220} y2={62} dashed />
      <Arrow x1={276} y1={102} x2={260} y2={62} color={c} dashed />
      <Label x={240} y={150} text="tests pass in a fake" size={9} color={c} />
    </Frame>
  );
}
