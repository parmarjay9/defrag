// Diagrams for the cards added in the 50-card update. Same 320 x 180 space and primitives as index.tsx.

import { Arrow, Box, Frame, INK, LINE, Label, MUTED, Node, PANEL } from "./primitives";

const RED = "#f87171";

export function StackQueue({ c }: { c: string }) {
  return (
    <Frame label="A stack adds and removes at the top, a queue adds at the back and removes at the front">
      <Label x={75} y={14} text="stack: last in, first out" size={9} />
      <Arrow x1={58} y1={24} x2={58} y2={46} />
      <Label x={52} y={34} text="push" anchor="end" size={9} />
      <Arrow x1={92} y1={46} x2={92} y2={24} color={c} />
      <Label x={98} y={34} text="pop" anchor="start" color={c} size={9} />
      <Box x={40} y={50} w={70} h={26} text="C" stroke={c} color={c} r={3} />
      <Box x={40} y={78} w={70} h={26} text="B" r={3} />
      <Box x={40} y={106} w={70} h={26} text="A" r={3} />
      <Label x={75} y={152} text="undo, back button" size={9} />
      <line x1={140} y1={10} x2={140} y2={170} stroke={LINE} strokeDasharray="4 3" />
      <Label x={232} y={14} text="queue: first in, first out" size={9} />
      {["A", "B", "C"].map((t, i) => (
        <Box key={t} x={176 + i * 38} y={70} w={36} h={30} text={t} stroke={i === 0 ? c : LINE} color={i === 0 ? c : INK} r={3} />
      ))}
      <Arrow x1={174} y1={85} x2={152} y2={85} color={c} />
      <Label x={160} y={112} text="out" color={c} size={9} />
      <Arrow x1={314} y1={85} x2={292} y2={85} />
      <Label x={304} y={112} text="in" size={9} />
      <Label x={232} y={152} text="print jobs, BFS" size={9} />
    </Frame>
  );
}

export function Bst({ c }: { c: string }) {
  const nodes = [
    [160, 26, "8"],
    [100, 76, "3"],
    [220, 76, "10"],
    [66, 126, "1"],
    [134, 126, "6"],
    [254, 126, "14"],
  ] as const;
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
  ];
  const path = new Set([0, 1, 4]);
  return (
    <Frame label="Binary search tree: smaller values go left, larger go right, so finding 6 takes three steps">
      {edges.map(([a, b]) => (
        <line
          key={`${a}${b}`}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={path.has(a) && path.has(b) ? c : LINE}
          strokeWidth={1.5}
        />
      ))}
      {nodes.map(([x, y, t], i) => (
        <Node key={t} x={x} y={y} text={t} stroke={path.has(i) ? c : LINE} color={path.has(i) ? c : INK} />
      ))}
      <Label x={116} y={44} text="smaller" size={9} anchor="end" />
      <Label x={204} y={44} text="larger" size={9} anchor="start" />
      <Label x={160} y={164} text="find 6: three steps, half the tree gone each time" color={c} size={9} />
    </Frame>
  );
}

export function Graph({ c }: { c: string }) {
  const pos: Record<string, [number, number]> = { A: [40, 44], B: [150, 44], C: [40, 140], D: [150, 140] };
  const edges: [string, string, string][] = [
    ["A", "B", "4"],
    ["A", "C", "2"],
    ["B", "D", "5"],
    ["C", "D", "1"],
  ];
  const rows = ["A: B, C", "B: A, D", "C: A, D", "D: B, C"];
  return (
    <Frame label="A small weighted graph and the same graph as an adjacency list">
      {edges.map(([a, b, w]) => (
        <g key={a + b}>
          <line x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} stroke={a === "A" ? c : LINE} strokeWidth={1.5} />
          <Label x={(pos[a][0] + pos[b][0]) / 2 + 8} y={(pos[a][1] + pos[b][1]) / 2 - 6} text={w} size={9} color={a === "A" ? c : MUTED} />
        </g>
      ))}
      {Object.entries(pos).map(([k, [x, y]]) => (
        <Node key={k} x={x} y={y} text={k} stroke={k === "A" ? c : LINE} color={k === "A" ? c : INK} />
      ))}
      <Label x={262} y={18} text="adjacency list" size={9} />
      {rows.map((r, i) => (
        <Box key={r} x={210} y={32 + i * 28} w={104} h={24} text={r} size={10} r={3} stroke={i === 0 ? c : LINE} color={i === 0 ? c : INK} />
      ))}
      <Label x={262} y={160} text="real edges only" size={9} />
    </Frame>
  );
}

export function Lru({ c }: { c: string }) {
  const keys = ["k1", "k2", "k3"];
  const list = [
    ["k3", 110],
    ["k1", 180],
    ["k2", 250],
  ] as const;
  return (
    <Frame label="LRU cache: a hash map points into a doubly linked list ordered from most to least recently used">
      <Label x={44} y={14} text="hash map" size={9} />
      {keys.map((k, i) => (
        <Box key={k} x={14} y={24 + i * 28} w={60} h={24} text={k} size={10} r={3} stroke={k === "k3" ? c : LINE} />
      ))}
      <Arrow x1={74} y1={36} x2={198} y2={122} dashed />
      <Arrow x1={74} y1={64} x2={268} y2={122} dashed />
      <Arrow x1={74} y1={92} x2={132} y2={122} color={c} dashed />
      {list.map(([k, x], i) => (
        <g key={k}>
          <Box x={x} y={124} w={52} h={28} text={k} stroke={i === 0 ? c : LINE} color={i === 0 ? c : INK} />
          {i < 2 && (
            <>
              <Arrow x1={x + 52} y1={132} x2={x + 70} y2={132} />
              <Arrow x1={x + 70} y1={144} x2={x + 52} y2={144} />
            </>
          )}
        </g>
      ))}
      <Label x={136} y={166} text="newest" color={c} size={9} />
      <Label x={276} y={166} text="evict" color={RED} size={9} />
      <Label x={236} y={30} text="O(1) get and put" color={c} size={10} />
    </Frame>
  );
}

export function Sorting({ c }: { c: string }) {
  return (
    <Frame label="Merge sort splits in half and merges, quick sort partitions around a pivot">
      <Label x={80} y={10} text="merge sort" size={9} />
      <Box x={40} y={18} w={80} h={22} text="5 2 4 1" size={10} r={3} />
      <Box x={14} y={56} w={60} h={22} text="5 2" size={10} r={3} />
      <Box x={86} y={56} w={60} h={22} text="4 1" size={10} r={3} />
      <Box x={14} y={94} w={60} h={22} text="2 5" size={10} r={3} />
      <Box x={86} y={94} w={60} h={22} text="1 4" size={10} r={3} />
      <Box x={40} y={132} w={80} h={22} text="1 2 4 5" size={10} r={3} stroke={c} color={c} />
      <Arrow x1={66} y1={40} x2={48} y2={55} />
      <Arrow x1={94} y1={40} x2={112} y2={55} />
      <Arrow x1={44} y1={78} x2={44} y2={93} />
      <Arrow x1={116} y1={78} x2={116} y2={93} />
      <Arrow x1={48} y1={116} x2={66} y2={131} color={c} />
      <Arrow x1={112} y1={116} x2={94} y2={131} color={c} />
      <line x1={164} y1={8} x2={164} y2={172} stroke={LINE} strokeDasharray="4 3" />
      <Label x={244} y={10} text="quick sort" size={9} />
      <Box x={184} y={18} w={120} h={24} text="3 7 1 5 2" size={10} r={3} />
      <Label x={244} y={54} text="pivot = 5" color={c} size={9} />
      <Box x={178} y={86} w={56} h={24} text="3 1 2" size={10} r={3} />
      <Node x={254} y={98} text="5" stroke={c} color={c} />
      <Box x={274} y={86} w={36} h={24} text="7" size={10} r={3} />
      <Arrow x1={220} y1={42} x2={206} y2={85} />
      <Arrow x1={244} y1={62} x2={254} y2={84} color={c} />
      <Arrow x1={276} y1={42} x2={290} y2={85} />
      <Label x={206} y={124} text="smaller" size={9} />
      <Label x={292} y={124} text="bigger" size={9} />
      <Label x={244} y={150} text="then sort each side" size={9} />
    </Frame>
  );
}

export function TwoPointers({ c }: { c: string }) {
  const values = [1, 2, 4, 6, 8, 9, 11];
  return (
    <Frame label="Two pointers start at both ends of a sorted array and move inward to find a pair">
      <Label x={160} y={18} text="sorted, find a pair that sums to 10" size={9} />
      {values.map((v, i) => (
        <Box key={v} x={34 + i * 36} y={44} w={34} h={30} text={String(v)} r={3} stroke={i === 0 || i === 6 ? c : LINE} color={i === 0 || i === 6 ? c : INK} />
      ))}
      <Arrow x1={51} y1={110} x2={51} y2={80} color={c} />
      <Label x={51} y={122} text="L" color={c} size={11} />
      <Arrow x1={267} y1={110} x2={267} y2={80} color={c} />
      <Label x={267} y={122} text="R" color={c} size={11} />
      <Label x={160} y={100} text="1 + 11 = 12, too big: R moves left" size={9} />
      <Label x={160} y={148} text="too small: L++   too big: R--" color={c} size={10} />
      <Label x={160} y={166} text="one pass, O(n) instead of O(n²)" size={9} />
    </Frame>
  );
}

export function ClientServer({ c }: { c: string }) {
  return (
    <Frame label="A client sends an HTTP request to a server, which answers with JSON">
      <Box x={10} y={54} w={78} h={60} text="client" />
      <Box x={226} y={44} w={86} h={80} text="server" stroke={c} color={c} />
      <Arrow x1={88} y1={72} x2={224} y2={72} />
      <Label x={156} y={62} text="GET /users/42" size={10} />
      <Arrow x1={224} y1={100} x2={88} y2={100} color={c} />
      <Label x={156} y={114} text={'{"name": "Ada"}'} color={c} size={10} />
      <Label x={156} y={150} text="each request carries its own auth token" size={9} />
      <Label x={156} y={164} text="so any server can answer it" size={9} />
    </Frame>
  );
}

export function MessageQueue({ c }: { c: string }) {
  return (
    <Frame label="Producers put messages on a queue and consumers take them off when ready">
      <Label x={44} y={14} text="producers" size={9} />
      <Box x={10} y={30} w={68} h={26} text="orders" size={10} />
      <Box x={10} y={104} w={68} h={26} text="signups" size={10} />
      <rect x={108} y={62} width={108} height={36} rx={18} fill="none" stroke={c} strokeWidth={1.5} />
      {["m4", "m3", "m2", "m1"].map((m, i) => (
        <Box key={m} x={116 + i * 24} y={70} w={20} h={20} text={m} size={7} r={3} stroke={i === 3 ? c : LINE} />
      ))}
      <Label x={162} y={50} text="queue" color={c} size={9} />
      <Arrow x1={78} y1={43} x2={108} y2={70} />
      <Arrow x1={78} y1={117} x2={108} y2={90} />
      <Label x={276} y={14} text="consumers" size={9} />
      <Box x={244} y={30} w={68} h={26} text="worker 1" size={10} />
      <Box x={244} y={104} w={68} h={26} text="worker 2" size={10} />
      <Arrow x1={216} y1={72} x2={244} y2={46} color={c} />
      <Arrow x1={216} y1={88} x2={244} y2={114} color={c} />
      <Label x={162} y={160} text="nobody waits, spikes wait in line" size={9} />
    </Frame>
  );
}

export function RateLimit({ c }: { c: string }) {
  return (
    <Frame label="A token bucket refills at a steady rate; requests with a token pass, the rest get 429">
      <Label x={140} y={12} text="refill: 1 token a second" size={9} />
      <Arrow x1={140} y1={20} x2={140} y2={42} />
      <polygon points="100,46 180,46 170,124 110,124" fill="none" stroke={c} strokeWidth={1.5} />
      {[
        [126, 108],
        [146, 108],
        [136, 92],
      ].map(([x, y]) => (
        <Node key={`${x}${y}`} x={x} y={y} r={7} stroke={c} />
      ))}
      <Arrow x1={14} y1={84} x2={98} y2={84} />
      <Label x={54} y={72} text="requests" size={9} />
      <Arrow x1={182} y1={74} x2={236} y2={52} color={c} />
      <Box x={238} y={36} w={74} h={28} text="server" size={10} stroke={c} color={c} />
      <Arrow x1={182} y1={104} x2={236} y2={124} color={RED} dashed />
      <Box x={238} y={112} w={74} h={28} text="429" size={10} stroke={RED} color={RED} />
      <Label x={140} y={150} text="token left: pass" color={c} size={9} />
      <Label x={274} y={156} text="bucket empty" color={RED} size={9} />
    </Frame>
  );
}

export function Concurrency({ c }: { c: string }) {
  const turns = ["A", "B", "A", "B", "A", "B", "A"];
  return (
    <Frame label="Concurrency: one core takes turns between tasks. Parallelism: two cores run them at the same time">
      <Label x={20} y={16} text="concurrency: one core, taking turns" anchor="start" size={9} />
      {turns.map((t, i) => (
        <Box key={i} x={20 + i * 40} y={26} w={40} h={26} text={t} size={10} r={0} stroke={t === "A" ? c : LINE} color={t === "A" ? c : INK} />
      ))}
      <Label x={20} y={86} text="parallelism: two cores, same time" anchor="start" size={9} />
      <Box x={20} y={96} w={280} h={26} text="A" size={10} r={0} stroke={c} color={c} />
      <Box x={20} y={126} w={280} h={26} text="B" size={10} r={0} />
      <Arrow x1={20} y1={168} x2={300} y2={168} />
      <Label x={160} y={160} text="time" size={9} />
    </Frame>
  );
}

export function Scheduling({ c }: { c: string }) {
  return (
    <Frame label="Round robin: processes wait in a queue, each runs for a time slice, then goes to the back">
      <Label x={90} y={22} text="ready queue" size={9} />
      {["P2", "P3", "P4"].map((p, i) => (
        <Box key={p} x={20 + i * 50} y={36} w={44} h={30} text={p} size={10} />
      ))}
      <Arrow x1={164} y1={51} x2={202} y2={51} />
      <Box x={204} y={26} w={104} h={50} text="CPU: P1" stroke={c} color={c} />
      <polyline points="256,76 256,112 42,112" fill="none" stroke={c} strokeWidth={1.5} strokeDasharray="4 3" />
      <Arrow x1={42} y1={112} x2={42} y2={68} color={c} dashed />
      <Label x={150} y={126} text="time slice over: back of the line" color={c} size={9} />
      <Label x={160} y={158} text="context switch: save P1, load P2" size={9} />
    </Frame>
  );
}

export function Mutex({ c }: { c: string }) {
  return (
    <Frame label="A mutex lets one thread into the critical section while the other waits">
      <Box x={10} y={30} w={60} h={28} text="T1" stroke={c} color={c} />
      <Box x={10} y={112} w={60} h={28} text="T2" />
      <Arrow x1={70} y1={44} x2={148} y2={70} color={c} />
      <Arrow x1={70} y1={126} x2={120} y2={110} dashed />
      <Label x={98} y={140} text="waits" size={9} />
      <Box x={150} y={56} w={110} h={58} text="count += 1" stroke={c} />
      <Label x={205} y={44} text="locked by T1" color={c} size={9} />
      <Label x={205} y={128} text="critical section" size={9} />
      <Label x={160} y={164} text="one thread at a time, no lost updates" size={9} />
    </Frame>
  );
}

export function IpPort({ c }: { c: string }) {
  const apps = [
    ["web :443", true],
    ["ssh :22", false],
    ["postgres :5432", false],
  ] as const;
  return (
    <Frame label="An IP address finds the machine, a port finds the program on it">
      <rect x={128} y={10} width={184} height={160} rx={8} fill="none" stroke={LINE} strokeWidth={1.5} />
      <Label x={220} y={24} text="93.184.216.34" size={10} />
      {apps.map(([name, hit], i) => (
        <Box key={name} x={144} y={40 + i * 40} w={152} h={30} text={name} size={10} stroke={hit ? c : LINE} color={hit ? c : INK} />
      ))}
      <Arrow x1={10} y1={55} x2={142} y2={55} color={c} />
      <Label x={64} y={44} text="IP + port" color={c} size={10} />
      <Label x={64} y={92} text="IP: which machine" size={9} />
      <Label x={64} y={106} text="port: which program" color={c} size={9} />
    </Frame>
  );
}

export function Tls({ c }: { c: string }) {
  return (
    <Frame label="TLS handshake: hello, the server's certificate, agree on a key, then encrypted traffic">
      <Box x={8} y={16} w={70} h={148} text="browser" size={10} />
      <Box x={242} y={16} w={70} h={148} text="server" size={10} />
      <Arrow x1={78} y1={40} x2={242} y2={40} />
      <Label x={160} y={32} text="1. hello" size={9} />
      <Arrow x1={242} y1={72} x2={78} y2={72} color={c} />
      <Label x={160} y={64} text="2. certificate (CA signed)" color={c} size={9} />
      <Arrow x1={78} y1={104} x2={242} y2={104} />
      <Label x={160} y={96} text="3. agree on a secret key" size={9} />
      <line x1={78} y1={140} x2={242} y2={140} stroke={c} strokeWidth={3} />
      <Label x={160} y={128} text="4. encrypted traffic" color={c} size={9} />
    </Frame>
  );
}

export function WebSocket({ c }: { c: string }) {
  return (
    <Frame label="Polling asks the server repeatedly; a WebSocket keeps one connection open so the server can push">
      <Label x={160} y={10} text="polling: ask again and again" size={9} />
      <Box x={8} y={18} w={58} h={60} text="client" size={9} />
      <Box x={254} y={18} w={58} h={60} text="server" size={9} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Arrow x1={66} y1={28 + i * 18} x2={252} y2={28 + i * 18} dashed />
          <Arrow x1={252} y1={36 + i * 18} x2={66} y2={36 + i * 18} dashed />
        </g>
      ))}
      <Label x={160} y={96} text="websocket: one open line" color={c} size={9} />
      <Box x={8} y={106} w={58} h={44} text="client" size={9} />
      <Box x={254} y={106} w={58} h={44} text="server" size={9} stroke={c} color={c} />
      <line x1={66} y1={136} x2={254} y2={136} stroke={c} strokeWidth={3} />
      <Arrow x1={200} y1={122} x2={120} y2={122} color={c} />
      <Label x={160} y={168} text="the server pushes news instantly" size={9} />
    </Frame>
  );
}

export function Joins({ c }: { c: string }) {
  return (
    <Frame label="INNER JOIN keeps matching rows only; LEFT JOIN keeps every user and fills NULL">
      <Box x={10} y={12} w={76} h={20} text="users" size={9} />
      {["Ada", "Linus", "Grace"].map((n, i) => (
        <Box key={n} x={10} y={32 + i * 20} w={76} h={20} text={n} size={9} r={0} />
      ))}
      <Box x={10} y={104} w={76} h={20} text="orders" size={9} />
      {["Ada: book", "Linus: pen"].map((n, i) => (
        <Box key={n} x={10} y={124 + i * 20} w={76} h={20} text={n} size={9} r={0} />
      ))}
      <Arrow x1={90} y1={60} x2={140} y2={44} />
      <Arrow x1={90} y1={134} x2={140} y2={120} color={c} />
      <Label x={150} y={14} text="INNER JOIN" anchor="start" size={9} />
      <Box x={150} y={22} w={160} h={20} text="Ada | book" size={9} r={0} />
      <Box x={150} y={42} w={160} h={20} text="Linus | pen" size={9} r={0} />
      <Label x={150} y={84} text="LEFT JOIN users" anchor="start" color={c} size={9} />
      <Box x={150} y={92} w={160} h={20} text="Ada | book" size={9} r={0} />
      <Box x={150} y={112} w={160} h={20} text="Linus | pen" size={9} r={0} />
      <Box x={150} y={132} w={160} h={20} text="Grace | NULL" size={9} r={0} stroke={c} color={c} />
    </Frame>
  );
}

export function Normalization({ c }: { c: string }) {
  return (
    <Frame label="Before: the customer's city repeats and one copy goes stale. After: stored once and linked by id">
      <Label x={70} y={14} text="before: repeated" size={9} />
      <Box x={8} y={24} w={124} h={20} text="Ada London book" size={9} r={0} />
      <Box x={8} y={44} w={124} h={20} text="Ada London pen" size={9} r={0} />
      <Box x={8} y={64} w={124} h={20} text="Ada Londn lamp" size={9} r={0} stroke={RED} color={RED} />
      <Label x={70} y={98} text="one copy went stale" color={RED} size={9} />
      <Arrow x1={138} y1={54} x2={170} y2={54} />
      <Label x={244} y={14} text="after: stored once" size={9} />
      <Box x={176} y={24} w={136} h={22} text="1 | Ada | London" size={9} stroke={c} color={c} r={0} />
      {["book", "pen", "lamp"].map((t, i) => (
        <Box key={t} x={176} y={64 + i * 20} w={136} h={20} text={`${t} | customer 1`} size={9} r={0} />
      ))}
      <Label x={244} y={140} text="orders link by id" color={c} size={9} />
    </Frame>
  );
}

export function Sharding({ c }: { c: string }) {
  return (
    <Frame label="Replication copies the data to replicas; sharding splits rows across servers by a key">
      <Label x={80} y={12} text="replication: copies" size={9} />
      <Box x={48} y={22} w={64} h={26} text="primary" size={10} stroke={c} color={c} />
      <Box x={8} y={84} w={64} h={26} text="replica" size={10} />
      <Box x={88} y={84} w={64} h={26} text="replica" size={10} />
      <Arrow x1={70} y1={48} x2={42} y2={82} color={c} />
      <Arrow x1={90} y1={48} x2={118} y2={82} color={c} />
      <Label x={80} y={130} text="more reads, survives failure" size={8} />
      <line x1={164} y1={8} x2={164} y2={172} stroke={LINE} strokeDasharray="4 3" />
      <Label x={244} y={12} text="sharding: slices" size={9} />
      <Box x={208} y={22} w={72} h={26} text="router" size={10} stroke={c} color={c} />
      <Box x={176} y={84} w={66} h={26} text="users A-M" size={9} />
      <Box x={250} y={84} w={66} h={26} text="users N-Z" size={9} />
      <Arrow x1={232} y1={48} x2={210} y2={82} color={c} />
      <Arrow x1={256} y1={48} x2={282} y2={82} color={c} />
      <Label x={244} y={130} text="more writes, pick the key well" size={8} />
    </Frame>
  );
}

export function ClassObject({ c }: { c: string }) {
  const objects = ['rex: "Rex", 3', 'bella: "Bella", 5', 'max: "Max", 1'];
  return (
    <Frame label="One Dog class is the blueprint for many dog objects, each with its own values">
      <Box x={10} y={40} w={112} h={24} text="class Dog" size={10} stroke={c} color={c} />
      <Box x={10} y={64} w={112} h={22} text="name, age" size={9} />
      <Box x={10} y={86} w={112} h={22} text="bark()" size={9} />
      {objects.map((o, i) => (
        <g key={o}>
          <Arrow x1={122} y1={74} x2={186} y2={28 + i * 50} color={c} />
          <Box x={188} y={14 + i * 50} w={124} h={28} text={o} size={9} />
        </g>
      ))}
      <Label x={154} y={56} text="new" color={c} size={9} />
      <Label x={66} y={140} text="one blueprint" size={9} />
      <Label x={250} y={170} text="many objects" size={9} />
    </Frame>
  );
}

export function Interface({ c }: { c: string }) {
  return (
    <Frame label="Checkout depends on the PaymentMethod interface; CreditCard and PayPal implement it">
      <Box x={8} y={22} w={82} h={28} text="Checkout" size={10} />
      <Arrow x1={90} y1={36} x2={114} y2={36} color={c} />
      <rect x={116} y={14} width={150} height={44} rx={6} fill={PANEL} stroke={c} strokeWidth={1.5} strokeDasharray="5 3" />
      <Label x={191} y={29} text="interface PaymentMethod" color={c} size={9} />
      <Label x={191} y={45} text="pay(amount)" size={9} />
      <Box x={84} y={112} w={100} h={30} text="CreditCard" size={10} />
      <Box x={204} y={112} w={100} h={30} text="PayPal" size={10} />
      <Arrow x1={134} y1={110} x2={170} y2={60} dashed />
      <Arrow x1={254} y1={110} x2={214} y2={60} dashed />
      <Label x={191} y={88} text="implements" size={9} />
      <Label x={160} y={164} text="code against the contract, swap the class" size={9} />
    </Frame>
  );
}

export function Factory({ c }: { c: string }) {
  const products = ["Circle", "Square", "Triangle"];
  return (
    <Frame label="The caller asks a factory for a shape and gets back a Shape without naming the class">
      <Box x={8} y={66} w={66} h={30} text="caller" size={10} />
      <Arrow x1={74} y1={81} x2={112} y2={81} />
      <Label x={93} y={70} text="'circle'" size={8} />
      <Box x={114} y={58} w={92} h={46} text="ShapeFactory" size={10} stroke={c} color={c} />
      {products.map((p, i) => (
        <g key={p}>
          <Arrow x1={206} y1={81} x2={236} y2={33 + i * 48} color={i === 0 ? c : MUTED} />
          <Box x={238} y={20 + i * 48} w={76} h={26} text={p} size={10} stroke={i === 0 ? c : LINE} color={i === 0 ? c : INK} />
        </g>
      ))}
      <Label x={110} y={150} text="caller only sees Shape;" size={9} />
      <Label x={110} y={164} text="new types change one place" size={9} />
    </Frame>
  );
}
