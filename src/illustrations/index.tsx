// One small SVG diagram per concept. Each takes the topic color as `c`.
// The ILLUSTRATIONS map at the bottom connects a card's `illustration` key to its component.

import type { ComponentType } from "react";
import { Arrow, Box, Frame, INK, LINE, Label, MUTED, Node } from "./primitives";

type Illo = ComponentType<{ c: string }>;
const RED = "#f87171";

function HashMap({ c }: { c: string }) {
  const keys = ["apple", "kiwi", "plum"];
  return (
    <Frame label="Keys go through a hash function into array buckets">
      {keys.map((k, i) => (
        <g key={k}>
          <Box x={6} y={28 + i * 50} w={60} h={24} text={`"${k}"`} size={10} />
          <Arrow x1={66} y1={40 + i * 50} x2={112} y2={90} />
        </g>
      ))}
      <Box x={112} y={72} w={66} h={36} text="hash(k)" stroke={c} color={c} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <Box x={196} y={12 + i * 32} w={24} h={28} text={String(i)} size={10} r={3} />
        </g>
      ))}
      <Arrow x1={178} y1={86} x2={195} y2={58} color={c} />
      <Arrow x1={178} y1={96} x2={195} y2={122} color={c} />
      <Arrow x1={220} y1={58} x2={232} y2={58} />
      <Box x={232} y={46} w={44} h={24} text="apple" size={9} />
      <Arrow x1={220} y1={122} x2={232} y2={122} />
      <Box x={232} y={110} w={38} h={24} text="kiwi" size={9} stroke={c} />
      <Arrow x1={270} y1={122} x2={278} y2={122} />
      <Box x={278} y={110} w={38} h={24} text="plum" size={9} stroke={c} />
      <Label x={274} y={148} text="collision: chain" color={c} size={9} />
    </Frame>
  );
}

function Heap({ c }: { c: string }) {
  const nodes = [
    [90, 28, "1"],
    [50, 78, "3"],
    [130, 78, "2"],
    [28, 130, "7"],
    [72, 130, "4"],
    [112, 130, "5"],
  ] as const;
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
  ];
  return (
    <Frame label="Min heap as a tree and as an array">
      {edges.map(([a, b]) => (
        <line
          key={`${a}${b}`}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={LINE}
          strokeWidth={1.5}
        />
      ))}
      {nodes.map(([x, y, t], i) => (
        <Node key={i} x={x} y={y} text={t} stroke={i === 0 ? c : LINE} color={i === 0 ? c : INK} />
      ))}
      <Label x={140} y={22} text="min on top" color={c} size={9} anchor="start" />
      {nodes.map(([, , t], i) => (
        <g key={`a${i}`}>
          <Box x={176 + i * 23} y={70} w={22} h={26} text={t} r={2} stroke={i === 0 ? c : LINE} size={10} />
          <Label x={187 + i * 23} y={106} text={String(i)} size={9} />
        </g>
      ))}
      <Label x={245} y={56} text="same heap as an array" size={9} />
      <Label x={245} y={130} text="kids of i: 2i+1, 2i+2" color={c} size={9} />
    </Frame>
  );
}

function Trie({ c }: { c: string }) {
  const n = {
    root: [160, 20],
    c: [110, 62],
    d: [215, 62],
    a: [110, 106],
    o: [215, 106],
    r: [80, 152],
    t: [140, 152],
  } as const;
  const edges: [keyof typeof n, keyof typeof n][] = [
    ["root", "c"],
    ["root", "d"],
    ["c", "a"],
    ["d", "o"],
    ["a", "r"],
    ["a", "t"],
  ];
  const ends = ["r", "t", "o"];
  return (
    <Frame label="A trie storing car, cat and do">
      {edges.map(([a, b]) => (
        <line key={a + b} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={LINE} strokeWidth={1.5} />
      ))}
      {(Object.keys(n) as (keyof typeof n)[]).map((k) => (
        <Node
          key={k}
          x={n[k][0]}
          y={n[k][1]}
          text={k === "root" ? "•" : k}
          stroke={ends.includes(k) ? c : LINE}
          color={ends.includes(k) ? c : INK}
        />
      ))}
      <Label x={80} y={174} text="car" color={c} />
      <Label x={140} y={174} text="cat" color={c} />
      <Label x={240} y={106} text="do" color={c} anchor="start" />
      <Label x={14} y={100} text="shared prefix" size={9} anchor="start" />
      <Label x={14} y={112} text={`"ca"`} size={9} anchor="start" />
    </Frame>
  );
}

function BigO() {
  // left = put the label on the left of the curve's end so the steep ones don't collide
  const curves: { name: string; color: string; f: (t: number) => number; left?: boolean }[] = [
    { name: "1", color: "#7cf0c5", f: () => 0.08 },
    { name: "log n", color: "#9db4ff", f: (t) => (Math.log(1 + 9 * t) / Math.log(10)) * 0.4 },
    { name: "n", color: "#ffd36b", f: (t) => t * 0.75 },
    { name: "n²", color: "#ffb86b", f: (t) => t * t * 1.6 },
    { name: "2ⁿ", color: "#f78fb3", f: (t) => (Math.pow(2, 9 * t) - 1) / 120, left: true },
  ];
  const X0 = 30,
    Y0 = 162,
    W = 220,
    H = 145;
  return (
    <Frame label="Growth curves for common Big-O classes">
      <Arrow x1={X0} y1={Y0} x2={X0 + W + 20} y2={Y0} color={LINE} />
      <Arrow x1={X0} y1={Y0} x2={X0} y2={10} color={LINE} />
      <Label x={X0 + W + 12} y={Y0 + 11} text="n" size={9} />
      <Label x={X0 - 12} y={18} text="time" size={9} />
      {curves.map(({ name, color, f, left }) => {
        const pts: [number, number][] = [];
        for (let i = 0; i <= 50; i++) {
          const t = i / 50;
          const v = f(t);
          if (v > 1) break;
          pts.push([X0 + t * W, Y0 - v * H]);
        }
        const [lx, ly] = pts[pts.length - 1];
        return (
          <g key={name}>
            <polyline
              points={pts.map((p) => p.join(",")).join(" ")}
              fill="none"
              stroke={color}
              strokeWidth={2}
            />
            <Label
              x={left ? lx - 6 : lx + 5}
              y={left ? ly + 4 : ly}
              text={`O(${name})`}
              color={color}
              size={9}
              anchor={left ? "end" : "start"}
            />
          </g>
        );
      })}
    </Frame>
  );
}

function BinarySearch({ c }: { c: string }) {
  const vals = [2, 5, 8, 12, 16, 23, 38, 56, 72];
  const x = (i: number) => 16 + i * 32;
  const marks: [number, string][] = [
    [0, "lo"],
    [4, "mid"],
    [8, "hi"],
  ];
  return (
    <Frame label="Binary search checks the middle and discards half">
      {vals.map((v, i) => (
        <g key={v} opacity={i <= 4 && i !== 4 ? 0.35 : 1}>
          <Box x={x(i)} y={74} w={30} h={30} text={String(v)} r={3} stroke={i === 4 ? c : LINE} color={i === 4 ? c : INK} size={10} />
        </g>
      ))}
      {marks.map(([i, t]) => (
        <g key={t}>
          <Label x={x(i) + 15} y={36} text={t} color={i === 4 ? c : MUTED} />
          <Arrow x1={x(i) + 15} y1={46} x2={x(i) + 15} y2={70} color={i === 4 ? c : MUTED} />
        </g>
      ))}
      <line x1={x(0)} y1={116} x2={x(4) - 2} y2={116} stroke={RED} strokeWidth={1.5} />
      <Label x={x(2) + 15} y={130} text="discarded" color={RED} size={9} />
      <Label x={160} y={160} text="target 23 > 16, so search the right half" color={INK} size={10} />
    </Frame>
  );
}

function BfsDfs({ c }: { c: string }) {
  const layout = [
    [80, 44],
    [45, 92],
    [115, 92],
    [25, 142],
    [65, 142],
    [115, 142],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
  ];
  const bfs = [1, 2, 3, 4, 5, 6];
  const dfs = [1, 2, 5, 3, 4, 6];
  const graph = (dx: number, order: number[], title: string) => (
    <g transform={`translate(${dx} 0)`}>
      <Label x={80} y={14} text={title} color={c} />
      {edges.map(([a, b]) => (
        <line key={`${a}${b}`} x1={layout[a][0]} y1={layout[a][1]} x2={layout[b][0]} y2={layout[b][1]} stroke={LINE} strokeWidth={1.5} />
      ))}
      {layout.map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={12} text={String(order[i])} stroke={c} />
      ))}
    </g>
  );
  return (
    <Frame label="Visit order for BFS and DFS on the same tree">
      {graph(0, bfs, "BFS: queue")}
      <line x1={160} y1={10} x2={160} y2={170} stroke={LINE} strokeDasharray="4 3" />
      {graph(160, dfs, "DFS: stack")}
      <Label x={160} y={172} text="numbers = visit order" size={9} />
    </Frame>
  );
}

function Dp({ c }: { c: string }) {
  const W = "#ffb86b";
  const nodes: [number, number, string, boolean][] = [
    [160, 22, "f5", false],
    [100, 62, "f4", false],
    [225, 62, "f3", true],
    [65, 104, "f3", true],
    [135, 104, "f2", true],
    [200, 104, "f2", true],
    [250, 104, "f1", false],
    [40, 146, "f2", true],
    [90, 146, "f1", false],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
    [3, 7],
    [3, 8],
  ];
  return (
    <Frame label="Fibonacci recursion tree with repeated subproblems">
      {edges.map(([a, b]) => (
        <line key={`${a}${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={LINE} strokeWidth={1.5} />
      ))}
      {nodes.map(([x, y, t, rep], i) => (
        <Node key={i} x={x} y={y} r={14} text={t} stroke={rep ? W : LINE} color={rep ? W : INK} size={10} />
      ))}
      <Label x={300} y={140} text="repeated work" color={W} size={9} anchor="end" />
      <Label x={300} y={156} text="memo: solve once" color={c} size={9} anchor="end" />
    </Frame>
  );
}

function LoadBalancer({ c }: { c: string }) {
  return (
    <Frame label="Load balancer spreading users across servers">
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={8} y={28 + i * 46} w={50} h={26} text="user" size={10} />
          <Arrow x1={58} y1={41 + i * 46} x2={112} y2={90} />
        </g>
      ))}
      <Box x={112} y={68} w={64} h={44} text="LB" stroke={c} color={c} size={13} />
      {["server 1", "server 2", "server 3"].map((s, i) => {
        const down = i === 2;
        return (
          <g key={s}>
            <Arrow x1={176} y1={90} x2={232} y2={32 + i * 56} color={down ? RED : c} dashed={down} />
            <Box x={232} y={18 + i * 56} w={80} h={28} text={down ? "server 3 ✕" : s} size={10} stroke={down ? RED : LINE} color={down ? RED : INK} />
          </g>
        );
      })}
      <Label x={272} y={172} text="failed health check" color={RED} size={9} />
    </Frame>
  );
}

function Cache({ c }: { c: string }) {
  return (
    <Frame label="Cache aside: check cache, on miss read database and save to cache">
      <Box x={8} y={68} w={56} h={44} text="App" />
      <Box x={140} y={14} w={76} h={40} text="Cache" stroke={c} color={c} />
      <Box x={140} y={126} w={76} h={40} text="DB" />
      <Arrow x1={64} y1={76} x2={138} y2={34} color={c} />
      <Label x={92} y={44} text="1" color={c} />
      <Arrow x1={64} y1={104} x2={138} y2={146} />
      <Label x={92} y={136} text="2" />
      <Arrow x1={70} y1={90} x2={138} y2={50} dashed color={c} />
      <Label x={115} y={80} text="3" color={c} />
      <Label x={228} y={60} text="1 check cache" anchor="start" size={9} color={c} />
      <Label x={228} y={80} text="2 miss: read DB" anchor="start" size={9} />
      <Label x={228} y={100} text="3 save in cache" anchor="start" size={9} color={c} />
      <Label x={228} y={124} text="next read = hit" anchor="start" size={9} color={INK} />
    </Frame>
  );
}

function Cap({ c }: { c: string }) {
  return (
    <Frame label="Network partition forces a choice between consistency and availability">
      <Box x={30} y={34} w={84} h={36} text="Node A" />
      <Box x={206} y={34} w={84} h={36} text="Node B" />
      <line x1={114} y1={52} x2={148} y2={52} stroke={MUTED} strokeWidth={1.5} />
      <line x1={172} y1={52} x2={206} y2={52} stroke={MUTED} strokeWidth={1.5} />
      <Label x={160} y={52} text="✕" color={RED} size={16} />
      <Label x={160} y={22} text="partition" color={RED} size={10} />
      <Label x={160} y={96} text="a write arrives. now what?" color={INK} size={10} />
      <Box x={12} y={118} w={140} h={42} stroke={c} />
      <Label x={82} y={132} text="CP" color={c} size={11} />
      <Label x={82} y={148} text="refuse: stay correct" size={9} />
      <Box x={168} y={118} w={140} h={42} stroke={c} />
      <Label x={238} y={132} text="AP" color={c} size={11} />
      <Label x={238} y={148} text="answer: sync later" size={9} />
    </Frame>
  );
}

function ProcessThread({ c }: { c: string }) {
  return (
    <Frame label="A process holds shared code and heap, each thread has its own stack">
      <rect x={6} y={6} width={308} height={168} rx={10} fill="none" stroke={LINE} strokeWidth={1.5} />
      <Label x={16} y={20} text="process" anchor="start" size={10} />
      <Box x={20} y={32} w={130} h={30} text="code" size={10} />
      <Box x={170} y={32} w={130} h={30} text="heap (shared)" stroke={c} color={c} size={10} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={22 + i * 98} y={98} w={84} h={62} />
          <Label x={64 + i * 98} y={112} text={`thread ${i + 1}`} color={INK} size={10} />
          <Box x={34 + i * 98} y={124} w={60} h={26} text="stack" size={9} />
          <Arrow x1={64 + i * 98} y1={98} x2={235} y2={64} dashed color={c} head={false} />
        </g>
      ))}
    </Frame>
  );
}

function Deadlock({ c }: { c: string }) {
  return (
    <Frame label="Two threads each hold one lock and wait for the other">
      <Node x={60} y={90} r={24} text="T1" stroke={c} color={c} />
      <Node x={260} y={90} r={24} text="T2" stroke={c} color={c} />
      <Box x={130} y={14} w={60} h={30} text="lock A" />
      <Box x={130} y={136} w={60} h={30} text="lock B" />
      <Arrow x1={130} y1={34} x2={78} y2={72} />
      <Label x={88} y={42} text="held by" size={9} />
      <Arrow x1={78} y1={108} x2={130} y2={146} color={RED} dashed />
      <Label x={86} y={140} text="wants" size={9} color={RED} />
      <Arrow x1={190} y1={146} x2={242} y2={108} />
      <Label x={234} y={140} text="held by" size={9} />
      <Arrow x1={242} y1={72} x2={190} y2={34} color={RED} dashed />
      <Label x={232} y={42} text="wants" size={9} color={RED} />
      <Label x={160} y={90} text="circular wait" color={RED} size={10} />
    </Frame>
  );
}

function Paging({ c }: { c: string }) {
  const W = "#ffb86b";
  const rowY = (i: number) => 28 + i * 34;
  const table = ["0 → 5", "1 → 2", "2 → disk", "3 → 7"];
  const frames = ["frame 2", "frame 5", "frame 7"];
  const target = [1, 0, 3, 2]; // which right side row each table row points to
  return (
    <Frame label="Virtual pages map through a page table to physical frames">
      <Label x={45} y={12} text="virtual" size={9} />
      <Label x={160} y={12} text="page table" size={9} color={c} />
      <Label x={275} y={12} text="RAM" size={9} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={15} y={rowY(i)} w={60} h={26} text={`page ${i}`} size={9} />
          <Arrow x1={75} y1={rowY(i) + 13} x2={128} y2={rowY(i) + 13} />
          <Box x={128} y={rowY(i)} w={64} h={26} text={table[i]} size={9} stroke={i === 2 ? W : c} color={i === 2 ? W : INK} />
          <Arrow
            x1={192}
            y1={rowY(i) + 13}
            x2={244}
            y2={rowY(target[i]) + 13}
            color={i === 2 ? W : MUTED}
            dashed={i === 2}
          />
        </g>
      ))}
      {frames.map((f, i) => (
        <Box key={f} x={244} y={rowY(i)} w={62} h={26} text={f} size={9} />
      ))}
      <Box x={244} y={rowY(3)} w={62} h={26} text="disk" size={9} stroke={W} color={W} />
      <Label x={160} y={170} text="page 2 not in RAM → page fault" size={9} color={W} />
    </Frame>
  );
}

function TcpHandshake({ c }: { c: string }) {
  const steps: [number, number, string][] = [
    [50, 74, "SYN"],
    [86, 110, "SYN-ACK"],
    [122, 146, "ACK"],
  ];
  return (
    <Frame label="TCP three way handshake">
      <Label x={60} y={16} text="client" color={INK} />
      <Label x={260} y={16} text="server" color={INK} />
      <line x1={60} y1={28} x2={60} y2={170} stroke={LINE} strokeWidth={2} />
      <line x1={260} y1={28} x2={260} y2={170} stroke={LINE} strokeWidth={2} />
      {steps.map(([y1, y2, t], i) => {
        const toServer = i % 2 === 0;
        return (
          <g key={t}>
            <Arrow x1={toServer ? 60 : 260} y1={y1} x2={toServer ? 260 : 60} y2={y2} color={c} />
            <Label x={160} y={(y1 + y2) / 2 - 9} text={t} color={c} size={10} />
          </g>
        );
      })}
      <Label x={160} y={166} text="connection open" color={INK} size={10} />
    </Frame>
  );
}

function UrlJourney({ c }: { c: string }) {
  const steps: [string, string][] = [
    ["DNS", "name → IP"],
    ["TCP", "connect"],
    ["TLS", "encrypt"],
    ["HTTP", "request"],
    ["Render", "paint"],
  ];
  return (
    <Frame label="Steps from typing a URL to seeing a page">
      <Box x={90} y={14} w={140} h={26} text="example.com ⏎" size={10} stroke={c} color={c} />
      <Arrow x1={160} y1={40} x2={160} y2={60} />
      {steps.map(([t, sub], i) => (
        <g key={t}>
          <Box x={4 + i * 64} y={64} w={56} h={40} text={t} size={10} stroke={c} />
          <Label x={32 + i * 64} y={118} text={sub} size={9} />
          {i < steps.length - 1 && <Arrow x1={60 + i * 64} y1={84} x2={68 + i * 64} y2={84} />}
        </g>
      ))}
      <Label x={160} y={152} text="each step is a follow up question" size={9} color={INK} />
      <Label x={160} y={166} text="in interviews, so know one level deeper" size={9} color={INK} />
    </Frame>
  );
}

function HttpStatus() {
  const rows: [string, string, string][] = [
    ["2xx", "success", "#7cf0c5"],
    ["3xx", "redirect, look elsewhere", "#9db4ff"],
    ["4xx", "client error: your request", "#ffb86b"],
    ["5xx", "server error: our bug", "#f87171"],
  ];
  return (
    <Frame label="HTTP status code classes">
      {rows.map(([code, text, color], i) => (
        <g key={code}>
          <Box x={20} y={14 + i * 40} w={62} h={32} text={code} stroke={color} color={color} size={13} />
          <Label x={96} y={30 + i * 40} text={text} anchor="start" color={INK} size={11} />
        </g>
      ))}
    </Frame>
  );
}

function BTree({ c }: { c: string }) {
  return (
    <Frame label="B-tree index lookup for the value 45">
      <Box x={125} y={12} w={70} h={28} text="30 | 60" size={10} stroke={c} />
      {[
        [20, "10 | 20"],
        [125, "40 | 50"],
        [230, "70 | 80"],
      ].map(([x, t], i) => (
        <g key={t}>
          <line x1={160} y1={40} x2={(x as number) + 35} y2={78} stroke={i === 1 ? c : LINE} strokeWidth={i === 1 ? 2 : 1.5} />
          <Box x={x as number} y={78} w={70} h={28} text={t as string} size={10} stroke={i === 1 ? c : LINE} />
        </g>
      ))}
      <Arrow x1={160} y1={106} x2={160} y2={132} color={c} />
      <Box x={120} y={132} w={80} h={28} text="row 45" size={10} stroke={c} color={c} />
      <Label x={212} y={140} text="find 45:" anchor="start" size={10} color={INK} />
      <Label x={212} y={154} text="2 hops, no scan" anchor="start" size={9} />
    </Frame>
  );
}

function Acid({ c }: { c: string }) {
  return (
    <Frame label="A bank transfer inside one transaction">
      <Box x={10} y={34} w={80} h={48} />
      <Label x={50} y={50} text="Alice" color={INK} />
      <Label x={50} y={66} text="$100" />
      <Box x={230} y={34} w={80} h={48} />
      <Label x={270} y={50} text="Bob" color={INK} />
      <Label x={270} y={66} text="$0" />
      <rect x={104} y={22} width={112} height={72} rx={8} fill="none" stroke={c} strokeDasharray="5 4" strokeWidth={1.5} />
      <Label x={160} y={36} text="transaction" color={c} size={9} />
      <Label x={160} y={56} text="Alice -$50" color={INK} size={10} />
      <Label x={160} y={74} text="Bob   +$50" color={INK} size={10} />
      <Label x={160} y={112} text="both happen, or neither does" size={10} color={INK} />
      {["A", "C", "I", "D"].map((l, i) => (
        <Box key={l} x={70 + i * 48} y={132} w={36} h={32} text={l} stroke={c} color={c} size={14} />
      ))}
    </Frame>
  );
}

function SqlNosql({ c }: { c: string }) {
  const rows = [
    ["id", "name", "city"],
    ["1", "Ada", "Paris"],
    ["2", "Linus", "Oslo"],
  ];
  return (
    <Frame label="A SQL table next to a NoSQL document">
      <Label x={80} y={14} text="SQL: table" color={c} size={10} />
      {rows.map((r, ri) =>
        r.map((cell, ci) => (
          <Box
            key={`${ri}${ci}`}
            x={10 + ci * 47}
            y={30 + ri * 30}
            w={47}
            h={30}
            text={cell}
            r={0}
            size={9}
            color={ri === 0 ? c : INK}
          />
        )),
      )}
      <Label x={80} y={136} text="fixed columns, joins" size={9} />
      <Label x={240} y={14} text="NoSQL: document" color={c} size={10} />
      <Box x={170} y={30} w={140} h={92} />
      {[`{ "id": 1,`, `  "name": "Ada",`, `  "tags": ["cs","ml"],`, `  "address": {...} }`].map((l, i) => (
        <Label key={i} x={178} y={48 + i * 19} text={l} anchor="start" size={9} color={INK} />
      ))}
      <Label x={240} y={136} text="nested, flexible shape" size={9} />
    </Frame>
  );
}

function Solid({ c }: { c: string }) {
  const items: [string, string, string][] = [
    ["S", "Single responsibility", "one reason to change"],
    ["O", "Open / closed", "extend, don't edit"],
    ["L", "Liskov substitution", "child works as parent"],
    ["I", "Interface segregation", "small interfaces"],
    ["D", "Dependency inversion", "rely on abstractions"],
  ];
  return (
    <Frame label="The five SOLID principles">
      {items.map(([l, name, gist], i) => (
        <g key={l}>
          <Box x={14} y={6 + i * 34} w={30} h={30} text={l} stroke={c} color={c} size={15} />
          <Label x={56} y={21 + i * 34} text={name} anchor="start" size={10} color={INK} />
          <Label x={306} y={21 + i * 34} text={gist} anchor="end" size={9} />
        </g>
      ))}
    </Frame>
  );
}

function Observer({ c }: { c: string }) {
  const obs = ["EmailUI", "Chart", "Logger"];
  return (
    <Frame label="A subject notifying three observers">
      <Box x={16} y={68} w={86} h={44} text="Subject" stroke={c} color={c} />
      <Label x={59} y={54} text="state changed" size={9} />
      {obs.map((o, i) => (
        <g key={o}>
          <Arrow x1={102} y1={90} x2={208} y2={30 + i * 60} color={c} />
          <Box x={208} y={14 + i * 60} w={96} h={32} text={o} size={10} />
        </g>
      ))}
      <Label x={152} y={98} text="notify()" color={c} size={9} />
    </Frame>
  );
}

function Composition({ c }: { c: string }) {
  const chain = ["Animal", "Bird", "FlyingBird", "Duck"];
  return (
    <Frame label="Deep inheritance chain compared with composition">
      <Label x={70} y={12} text="inheritance: is-a" size={9} />
      {chain.map((t, i) => (
        <g key={t}>
          <Box x={20} y={24 + i * 38} w={100} h={26} text={t} size={10} />
          {i > 0 && <Arrow x1={70} y1={24 + i * 38} x2={70} y2={50 + (i - 1) * 38} />}
        </g>
      ))}
      <line x1={146} y1={10} x2={146} y2={172} stroke={LINE} strokeDasharray="4 3" />
      <Label x={236} y={12} text="composition: has-a" size={9} color={c} />
      <Box x={196} y={34} w={80} h={30} text="Duck" stroke={c} color={c} />
      <Arrow x1={220} y1={64} x2={196} y2={110} color={c} />
      <Arrow x1={252} y1={64} x2={276} y2={110} color={c} />
      <Box x={160} y={110} w={72} h={30} text="Flyer" size={10} />
      <Box x={240} y={110} w={72} h={30} text="Quacker" size={10} />
      <Label x={236} y={160} text="swap parts at runtime" size={9} />
    </Frame>
  );
}

export const ILLUSTRATIONS: Record<string, Illo> = {
  hashMap: HashMap,
  heap: Heap,
  trie: Trie,
  bigO: BigO,
  binarySearch: BinarySearch,
  bfsDfs: BfsDfs,
  dp: Dp,
  loadBalancer: LoadBalancer,
  cache: Cache,
  cap: Cap,
  processThread: ProcessThread,
  deadlock: Deadlock,
  paging: Paging,
  tcpHandshake: TcpHandshake,
  urlJourney: UrlJourney,
  httpStatus: HttpStatus,
  bTree: BTree,
  acid: Acid,
  sqlNosql: SqlNosql,
  solid: Solid,
  observer: Observer,
  composition: Composition,
};
