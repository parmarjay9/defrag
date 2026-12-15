// All learning content lives here as plain data.
// Adding a card = adding an object to this array (and an illustration if you want a new one).
// Because content is data and not hard-coded UI, it could later come from an API or a CMS.

import type { Card, Topic } from "../types";

export const TOPICS: Topic[] = [
  { id: "ds", name: "Data Structures", color: "#7cf0c5" },
  { id: "algo", name: "Algorithms", color: "#ffb86b" },
  { id: "sys", name: "System Design", color: "#9db4ff" },
  { id: "os", name: "Operating Systems", color: "#f78fb3" },
  { id: "net", name: "Networking", color: "#c3a6ff" },
  { id: "db", name: "Databases", color: "#6fd3ff" },
  { id: "oop", name: "OOP & Design", color: "#ffd36b" },
];

export const topicById = Object.fromEntries(TOPICS.map((t) => [t.id, t])) as Record<
  Topic["id"],
  Topic
>;

export const CARDS: Card[] = [
  // ---------- Data Structures ----------
  {
    id: "hash-map",
    topic: "ds",
    title: "Hash Map",
    summary:
      "A hash function turns a key into an array index, so you can jump straight to the value instead of searching.",
    points: [
      "Get, put, delete: O(1) on average",
      "Collisions: two keys land in the same bucket. Fix with chaining (a list per bucket) or open addressing",
      "Worst case O(n) if everything collides. Resizing keeps buckets short",
    ],
    illustration: "hashMap",
    videoQuery: "hash table explained",
  },
  {
    id: "heap",
    topic: "ds",
    title: "Heap / Priority Queue",
    summary:
      "A complete binary tree where every parent is smaller than its children (min heap). The smallest item is always on top.",
    points: [
      "Peek min: O(1). Push and pop: O(log n)",
      "Stored in a plain array: children of i are at 2i+1 and 2i+2",
      "Use it for: top K items, Dijkstra, scheduling",
    ],
    illustration: "heap",
    videoQuery: "heap data structure priority queue explained",
  },
  {
    id: "trie",
    topic: "ds",
    title: "Trie (Prefix Tree)",
    summary:
      "A tree where each edge is a letter. Words that share a prefix share the same path from the root.",
    points: [
      "Insert and search: O(L), where L is the word length",
      "A flag on a node marks where a full word ends",
      "Use it for: autocomplete, spell check, prefix search",
    ],
    illustration: "trie",
    videoQuery: "trie data structure explained",
  },

  // ---------- Algorithms ----------
  {
    id: "big-o",
    topic: "algo",
    title: "Big-O Notation",
    summary:
      "Big-O describes how running time or memory grows as the input grows. It ignores constants and keeps the fastest growing term.",
    points: [
      "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)",
      "Nested loops over the same input are usually O(n²)",
      "Halving the problem each step gives O(log n)",
    ],
    illustration: "bigO",
    videoQuery: "big O notation explained",
  },
  {
    id: "binary-search",
    topic: "algo",
    title: "Binary Search",
    summary:
      "On a sorted array, check the middle. If the target is bigger, throw away the left half, otherwise the right. Repeat.",
    points: [
      "O(log n): a million items takes about 20 checks",
      "mid = lo + (hi - lo) / 2 avoids integer overflow",
      "Also works on any yes/no condition that flips once (\"search on the answer\")",
    ],
    illustration: "binarySearch",
    videoQuery: "binary search algorithm explained",
  },
  {
    id: "bfs-dfs",
    topic: "algo",
    title: "BFS vs DFS",
    summary:
      "BFS explores level by level using a queue. DFS goes as deep as possible first using a stack (or recursion).",
    points: [
      "BFS finds the shortest path in an unweighted graph",
      "DFS is natural for cycles, topological sort, backtracking",
      "Both are O(V + E). Keep a visited set to avoid loops",
    ],
    illustration: "bfsDfs",
    videoQuery: "BFS vs DFS graph traversal explained",
  },
  {
    id: "dp",
    topic: "algo",
    title: "Dynamic Programming",
    summary:
      "If a problem breaks into smaller subproblems that repeat, solve each one once and store the answer.",
    points: [
      "Needs overlapping subproblems and optimal substructure",
      "Top down: recursion + memo. Bottom up: fill a table",
      "Naive Fibonacci is O(2ⁿ). With DP it is O(n)",
    ],
    illustration: "dp",
    videoQuery: "dynamic programming explained beginner",
  },

  // ---------- System Design ----------
  {
    id: "load-balancer",
    topic: "sys",
    title: "Load Balancer",
    summary:
      "Sits in front of several servers and spreads incoming requests across them, so no single server gets overloaded.",
    points: [
      "Strategies: round robin, least connections, hashing by user",
      "Health checks stop traffic going to dead servers",
      "L4 routes by IP and port. L7 can route by URL or headers",
    ],
    illustration: "loadBalancer",
    videoQuery: "load balancer explained system design",
  },
  {
    id: "caching",
    topic: "sys",
    title: "Caching (Cache Aside)",
    summary:
      "Keep hot data in fast memory (like Redis). The app checks the cache first and only hits the database on a miss.",
    points: [
      "Miss: read from DB, then store it in the cache",
      "TTL expires stale data. LRU evicts the least recently used",
      "Hard part: invalidation, keeping cache and DB in sync",
    ],
    illustration: "cache",
    videoQuery: "caching strategies system design cache aside",
  },
  {
    id: "cap",
    topic: "sys",
    title: "CAP Theorem",
    summary:
      "When the network splits a distributed system (a partition), it must choose: stay consistent or stay available.",
    points: [
      "C: every read sees the latest write",
      "A: every request gets a response, maybe stale",
      "CP: refuse some requests. AP: answer, sync later",
    ],
    illustration: "cap",
    videoQuery: "CAP theorem explained",
  },

  // ---------- Operating Systems ----------
  {
    id: "process-thread",
    topic: "os",
    title: "Process vs Thread",
    summary:
      "A process is a running program with its own memory. Threads are workers inside a process that share that memory.",
    points: [
      "Threads share heap and code, each has its own stack",
      "Threads are cheaper to create and switch between",
      "Shared memory means race conditions: use locks",
    ],
    illustration: "processThread",
    videoQuery: "process vs thread explained",
  },
  {
    id: "deadlock",
    topic: "os",
    title: "Deadlock",
    summary:
      "Two or more threads wait on each other forever. Thread 1 holds lock A and wants B, Thread 2 holds B and wants A.",
    points: [
      "Needs all four: mutual exclusion, hold and wait, no preemption, circular wait",
      "Break any one to prevent it",
      "Easiest fix: always take locks in the same global order",
    ],
    illustration: "deadlock",
    videoQuery: "deadlock operating system four conditions",
  },
  {
    id: "virtual-memory",
    topic: "os",
    title: "Virtual Memory & Paging",
    summary:
      "Each process sees its own private address space. The OS maps virtual pages to physical frames using a page table.",
    points: [
      "Memory is split into fixed size pages (often 4 KB)",
      "TLB caches recent translations so lookups are fast",
      "Page fault: page not in RAM, the OS loads it from disk",
    ],
    illustration: "paging",
    videoQuery: "virtual memory paging explained",
  },

  // ---------- Networking ----------
  {
    id: "tcp-udp",
    topic: "net",
    title: "TCP vs UDP",
    summary:
      "TCP is a reliable, ordered connection. UDP just fires packets with no guarantees, which makes it lighter and faster.",
    points: [
      "TCP opens with a 3-way handshake: SYN, SYN-ACK, ACK",
      "TCP retransmits lost packets and controls congestion",
      "UDP fits video calls, games, DNS lookups",
    ],
    illustration: "tcpHandshake",
    videoQuery: "TCP vs UDP explained",
  },
  {
    id: "url-journey",
    topic: "net",
    title: "What Happens When You Type a URL",
    summary:
      "The classic interview question. Name each hop and you have the answer.",
    points: [
      "DNS turns the domain into an IP address",
      "TCP connection, then TLS handshake for HTTPS",
      "HTTP request, server responds, browser parses and renders",
    ],
    illustration: "urlJourney",
    videoQuery: "what happens when you type a URL in the browser",
  },
  {
    id: "http-status",
    topic: "net",
    title: "HTTP Status Codes",
    summary: "The first digit tells you who is responsible for what happened.",
    points: [
      "200 OK, 201 Created, 204 No Content",
      "301/302 redirect. 304 Not Modified (use your cache)",
      "400 bad request, 401 not logged in, 403 not allowed, 404 not found, 500 server bug",
    ],
    illustration: "httpStatus",
    videoQuery: "HTTP status codes explained",
  },

  // ---------- Databases ----------
  {
    id: "db-index",
    topic: "db",
    title: "Database Index",
    summary:
      "An index is a sorted lookup structure (usually a B-tree) that finds rows without scanning the whole table.",
    points: [
      "Lookup goes from O(n) scan to O(log n)",
      "Cost: extra storage and slower writes, every insert updates the index",
      "Index columns you filter, join, or sort on",
    ],
    illustration: "bTree",
    videoQuery: "database indexing B-tree explained",
  },
  {
    id: "acid",
    topic: "db",
    title: "ACID Transactions",
    summary:
      "The guarantees that make a bank transfer safe: money never disappears halfway through.",
    points: [
      "Atomicity: all or nothing. Consistency: rules always hold",
      "Isolation: concurrent transactions do not see each other's half done work",
      "Durability: once committed, it survives a crash",
    ],
    illustration: "acid",
    videoQuery: "ACID properties database explained",
  },
  {
    id: "sql-nosql",
    topic: "db",
    title: "SQL vs NoSQL",
    summary:
      "SQL stores data in tables with a fixed schema and joins. NoSQL covers document, key value, column, and graph stores.",
    points: [
      "SQL: strong consistency, complex queries, relations",
      "NoSQL: flexible schema, usually easier to scale horizontally",
      "Pick by access pattern, not by hype",
    ],
    illustration: "sqlNosql",
    videoQuery: "SQL vs NoSQL explained",
  },

  // ---------- OOP & Design ----------
  {
    id: "solid",
    topic: "oop",
    title: "SOLID Principles",
    summary: "Five rules that keep object oriented code easy to change.",
    points: [
      "Each letter is a habit, not a law. Know one example per letter",
      "Common follow up: show how D makes code easy to unit test",
      "Goal: change one thing without breaking ten others",
    ],
    illustration: "solid",
    videoQuery: "SOLID principles explained",
  },
  {
    id: "observer",
    topic: "oop",
    title: "Observer Pattern",
    summary:
      "A subject keeps a list of subscribers and notifies all of them when something changes.",
    points: [
      "Subject does not need to know what the observers do",
      "Seen in: event listeners, pub/sub, React state updates",
      "Watch out: forgetting to unsubscribe causes memory leaks",
    ],
    illustration: "observer",
    videoQuery: "observer design pattern explained",
  },
  {
    id: "composition",
    topic: "oop",
    title: "Composition over Inheritance",
    summary:
      "Build behavior by combining small objects (has-a) instead of deep class trees (is-a).",
    points: [
      "Inheritance couples you tightly to the parent class",
      "Composition lets you swap parts at runtime",
      "Example: a Duck has a FlyBehavior instead of extending FlyingBird",
    ],
    illustration: "composition",
    videoQuery: "composition over inheritance explained",
  },
];

export function youtubeLink(card: Card): string {
  return (
    card.videoUrl ??
    `https://www.youtube.com/results?search_query=${encodeURIComponent(card.videoQuery)}`
  );
}
