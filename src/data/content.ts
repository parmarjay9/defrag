// All learning content lives here as plain data.
// Adding a card = adding an object to this array (and an illustration if you want a new one).
//
// Two rules the app relies on (src/data/content.test.ts checks both):
//   1. Each topic's cards are in TEACHING ORDER, basics first. New cards are handed out in this
//      order, so difficulty never goes down inside a topic.
//   2. quiz.options[0] is the right answer. The app shuffles the order on screen.
// Because content is data and not hard-coded UI, it could later come from an API or a CMS.

import type { Card, Topic } from "../types";

export const TOPICS: Topic[] = [
  { id: "ds", name: "Data Structures", color: "#60a5fa" },
  { id: "algo", name: "Algorithms", color: "#facc15" },
  { id: "sys", name: "System Design", color: "#a78bfa" },
  { id: "os", name: "Operating Systems", color: "#f472b6" },
  { id: "net", name: "Networking", color: "#22d3ee" },
  { id: "db", name: "Databases", color: "#e879f9" },
  { id: "oop", name: "OOP & Design", color: "#e7c9a0" },
];

export const topicById = Object.fromEntries(TOPICS.map((t) => [t.id, t])) as Record<
  Topic["id"],
  Topic
>;

export const CARDS: Card[] = [
  // ---------- Data Structures ----------
  {
    id: "array-linked-list",
    topic: "ds",
    difficulty: 1,
    title: "Array vs Linked List",
    summary:
      "An array keeps items side by side in memory. A linked list scatters them and links each node to the next with a pointer.",
    points: [
      "Array: read any index in O(1), but inserting in the middle shifts everything: O(n)",
      "Linked list: insert or delete at a known node in O(1), but finding the i-th item is O(n)",
      "Arrays are cache friendly, which is why they usually win in practice",
    ],
    quiz: {
      question: "Which operation is faster on an array than on a linked list?",
      options: [
        "Reading the item at index i",
        "Inserting at the front",
        "Deleting a node you already hold",
        "Growing without copying",
      ],
    },
    illustration: "arrayList",
    videoQuery: "array vs linked list explained",
  },
  {
    id: "strings",
    topic: "ds",
    difficulty: 1,
    title: "Strings",
    summary:
      "A string is an array of characters. In Java, Python and JavaScript strings are immutable: every change builds a new string.",
    points: [
      "Reading a character by index is O(1), like any array",
      "Adding to a string in a loop copies it each time: O(n²) overall",
      "Build big strings with a StringBuilder (Java) or by joining a list (Python)",
    ],
    quiz: {
      question: "Why is s = s + c inside a loop slow in Java or Python?",
      options: [
        "Each + copies the whole string",
        "Strings are stored as linked lists",
        "The string gets locked on every change",
        "Characters are re-encoded each time",
      ],
    },
    illustration: "strings",
    videoQuery: "string immutability StringBuilder explained",
  },
  {
    id: "matrix",
    topic: "ds",
    difficulty: 1,
    title: "2D Arrays & Grids",
    summary:
      "A grid of rows and columns, like a spreadsheet, a game board or an image. grid[row][col] reads one cell.",
    points: [
      "Stored row by row in memory (row-major), so loop over rows first for speed",
      "A cell's neighbours: up, down, left, right (plus diagonals if allowed)",
      "Many puzzles are graphs in disguise: islands, mazes, flood fill",
    ],
    quiz: {
      question: "A grid has R rows and C columns. How many cells does a full scan visit?",
      options: [
        "R × C",
        "R + C",
        "R²",
        "log(R × C)",
      ],
    },
    illustration: "matrix",
    videoQuery: "2D array grid traversal explained",
  },
  {
    id: "stack-queue",
    topic: "ds",
    difficulty: 1,
    title: "Stack vs Queue",
    summary:
      "Two ways to line items up. A stack takes from the top (last in, first out). A queue takes from the front (first in, first out).",
    points: [
      "Stack: push and pop at one end, both O(1). Think undo, the back button, function calls",
      "Queue: add at the back, remove from the front, both O(1). Think print jobs, BFS",
      "A deque (double ended queue) can add and remove at both ends",
    ],
    quiz: {
      question: "Undo removes your most recent change first. Which structure fits?",
      options: [
        "Stack (last in, first out)",
        "Queue (first in, first out)",
        "Hash map",
        "Binary tree",
      ],
    },
    illustration: "stackQueue",
    videoQuery: "stack vs queue data structure explained",
  },
  {
    id: "hash-map",
    topic: "ds",
    difficulty: 1,
    title: "Hash Map",
    summary:
      "A hash function turns a key into an array index, so you can jump straight to the value instead of searching.",
    points: [
      "Get, put, delete: O(1) on average",
      "Collisions: two keys land in the same bucket. Fix with chaining (a list per bucket) or open addressing",
      "Worst case O(n) if everything collides. Resizing keeps buckets short",
    ],
    quiz: {
      question: "What is the average time to look up a key in a hash map?",
      options: [
        "O(1)",
        "O(log n)",
        "O(n)",
        "O(n log n)",
      ],
    },
    illustration: "hashMap",
    videoQuery: "hash table explained",
  },
  {
    id: "sets",
    topic: "ds",
    difficulty: 1,
    title: "Sets",
    summary:
      "A collection with no duplicates. A hash set answers 'is x in here?' in O(1) on average, much faster than scanning a list.",
    points: [
      "Add, remove and contains: O(1) on average with a hash set",
      "Removing duplicates from a list: put it in a set",
      "Set operations: union (either), intersection (both), difference",
    ],
    quiz: {
      question: "You check 'have I seen this id before?' millions of times. Best choice?",
      options: [
        "A hash set",
        "An unsorted list",
        "A stack",
        "A linked list",
      ],
    },
    illustration: "sets",
    videoQuery: "hash set data structure explained",
  },
  {
    id: "bst",
    topic: "ds",
    difficulty: 2,
    title: "Binary Search Tree",
    summary:
      "A binary tree where every node's left side holds smaller values and its right side larger ones, so each step down halves the search.",
    points: [
      "Search, insert, delete: O(log n) while the tree is balanced",
      "Insert sorted data and it degrades into a linked list: O(n)",
      "Self balancing trees (AVL, red-black) keep it O(log n). In-order traversal gives sorted output",
    ],
    quiz: {
      question: "In a binary search tree, where do values smaller than a node go?",
      options: [
        "Its left subtree",
        "Its right subtree",
        "Its parent",
        "Anywhere, order doesn't matter",
      ],
    },
    illustration: "bst",
    videoQuery: "binary search tree explained",
  },
  {
    id: "tree-traversal",
    topic: "ds",
    difficulty: 2,
    title: "Tree Traversals",
    summary:
      "Four ways to visit every node of a binary tree. Three go deep first (pre, in, post order); level order goes row by row.",
    points: [
      "Preorder: node, left, right. Handy for copying a tree",
      "Inorder: left, node, right. A BST comes out sorted",
      "Postorder: left, right, node. Level order uses a queue",
    ],
    quiz: {
      question: "Which traversal prints a binary search tree in sorted order?",
      options: [
        "Inorder",
        "Preorder",
        "Postorder",
        "Level order",
      ],
    },
    illustration: "traversal",
    videoQuery: "tree traversal preorder inorder postorder",
  },
  {
    id: "heap",
    topic: "ds",
    difficulty: 2,
    title: "Heap / Priority Queue",
    summary:
      "A complete binary tree where every parent is smaller than its children (min heap). The smallest item is always on top.",
    points: [
      "Peek min: O(1). Push and pop: O(log n)",
      "Stored in a plain array: children of i are at 2i+1 and 2i+2",
      "Use it for: top K items, Dijkstra, scheduling",
    ],
    quiz: {
      question: "What does a min heap give you in O(1)?",
      options: [
        "The smallest item",
        "Any item by index",
        "The median",
        "A fully sorted list",
      ],
    },
    illustration: "heap",
    videoQuery: "heap data structure priority queue explained",
  },
  {
    id: "graph",
    topic: "ds",
    difficulty: 2,
    title: "Graphs",
    summary:
      "Nodes connected by edges. Edges can have a direction (one way streets) and a weight (distance, cost).",
    points: [
      "Adjacency list: each node keeps a list of its neighbours. Best for sparse graphs",
      "Adjacency matrix: an n by n grid, O(1) edge check but O(n²) memory",
      "Models maps, social networks, dependencies, the web",
    ],
    quiz: {
      question: "Which representation saves the most memory for a sparse graph?",
      options: [
        "Adjacency list",
        "Adjacency matrix",
        "A grid of every pair",
        "One sorted array of nodes",
      ],
    },
    illustration: "graph",
    videoQuery: "graph data structure adjacency list vs matrix",
  },
  {
    id: "trie",
    topic: "ds",
    difficulty: 2,
    title: "Trie (Prefix Tree)",
    summary:
      "A tree where each edge is a letter. Words that share a prefix share the same path from the root.",
    points: [
      "Insert and search: O(L), where L is the word length",
      "A flag on a node marks where a full word ends",
      "Use it for: autocomplete, spell check, prefix search",
    ],
    quiz: {
      question: "Which problem is a trie built for?",
      options: [
        "Autocomplete by prefix",
        "Shortest path in a map",
        "Sorting numbers",
        "Counting duplicates in O(1)",
      ],
    },
    illustration: "trie",
    videoQuery: "trie data structure explained",
  },
  {
    id: "ring-buffer",
    topic: "ds",
    difficulty: 2,
    title: "Circular Buffer",
    summary:
      "A fixed size array whose end wraps around to the start. Perfect for queues that must never grow, like audio or logs.",
    points: [
      "Write at the tail, read at the head, and both wrap around with % size",
      "Enqueue and dequeue are O(1), and no memory is ever allocated",
      "When full, either reject new items or overwrite the oldest",
    ],
    quiz: {
      question: "How does a circular buffer move an index past the last slot?",
      options: [
        "index = (index + 1) % size",
        "It doubles the array",
        "It shifts every item left",
        "It allocates a new node",
      ],
    },
    illustration: "ringBuffer",
    videoQuery: "circular buffer ring buffer explained",
  },
  {
    id: "lru-cache",
    topic: "ds",
    difficulty: 3,
    title: "LRU Cache",
    summary:
      "A fixed size cache that throws out the Least Recently Used item when it is full. A classic interview design question.",
    points: [
      "Hash map from key to list node, so lookups are O(1)",
      "Doubly linked list ordered by use: newest at the head, evict from the tail",
      "Every get or put moves that node to the head, also O(1)",
    ],
    quiz: {
      question: "An O(1) LRU cache is usually built from which two structures?",
      options: [
        "Hash map + doubly linked list",
        "Array + binary search",
        "Heap + stack",
        "Two queues",
      ],
    },
    illustration: "lru",
    videoQuery: "LRU cache hash map doubly linked list",
  },
  {
    id: "union-find",
    topic: "ds",
    difficulty: 3,
    title: "Union-Find",
    summary:
      "Tracks which items belong to the same group. find(x) returns a group's leader; union(a, b) merges two groups.",
    points: [
      "Each item points to a parent; the root is the group's leader",
      "Path compression and union by rank make each operation nearly O(1)",
      "Used for Kruskal's minimum spanning tree and finding cycles",
    ],
    quiz: {
      question: "What does union-find answer quickly?",
      options: [
        "Are these two items in the same group?",
        "What is the shortest path between them?",
        "Which item is the largest?",
        "Is this list already sorted?",
      ],
    },
    illustration: "unionFind",
    videoQuery: "union find disjoint set explained",
  },
  {
    id: "bloom-filter",
    topic: "ds",
    difficulty: 3,
    title: "Bloom Filter",
    summary:
      "A small bit array that answers 'have I seen this?' with 'definitely not' or 'probably yes', using far less memory than a set.",
    points: [
      "Adding an item sets k bits, picked by k hash functions",
      "All k bits set: probably present. Any bit 0: definitely absent",
      "No false negatives, some false positives. Used in databases and caches",
    ],
    quiz: {
      question: "A Bloom filter says an item is NOT in the set. How sure is that?",
      options: [
        "Certain: no false negatives",
        "About 50 percent",
        "Only sure if the filter is empty",
        "It depends on the item's size",
      ],
    },
    illustration: "bloom",
    videoQuery: "bloom filter explained",
  },
  // ---------- Algorithms ----------
  {
    id: "big-o",
    topic: "algo",
    difficulty: 1,
    title: "Big-O Notation",
    summary:
      "Big-O describes how running time or memory grows as the input grows. It ignores constants and keeps the fastest growing term.",
    points: [
      "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)",
      "Nested loops over the same input are usually O(n²)",
      "Halving the problem each step gives O(log n)",
    ],
    quiz: {
      question: "Two nested loops over the same n items. What's the time complexity?",
      options: [
        "O(n²)",
        "O(n)",
        "O(log n)",
        "O(2n)",
      ],
    },
    illustration: "bigO",
    videoQuery: "big O notation explained",
  },
  {
    id: "space-complexity",
    topic: "algo",
    difficulty: 1,
    title: "Space Complexity",
    summary:
      "Big-O for memory: how much extra space an algorithm needs as the input grows, not counting the input itself.",
    points: [
      "O(1) space: a few variables, like summing an array",
      "O(n) space: a copy, a hash map of seen items, or deep recursion",
      "Often a trade: spend memory (a hash map) to save time",
    ],
    quiz: {
      question: "Reversing an array by swapping its ends inward uses how much extra space?",
      options: [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n²)",
      ],
    },
    illustration: "space",
    videoQuery: "space complexity big o explained",
  },
  {
    id: "recursion",
    topic: "algo",
    difficulty: 1,
    title: "Recursion",
    summary:
      "A function that solves a problem by calling itself on a smaller version of the same problem, until it hits a case simple enough to answer directly.",
    points: [
      "Every recursive function needs a base case, or it never stops",
      "Each call waits on the call stack until the one below it returns",
      "Too deep and you get a stack overflow. Loops or memoization can fix that",
    ],
    quiz: {
      question: "What stops a recursive function from calling itself forever?",
      options: [
        "A base case",
        "A loop counter",
        "The garbage collector",
        "A try/catch block",
      ],
    },
    illustration: "recursion",
    videoQuery: "recursion explained simply",
  },
  {
    id: "simple-sorts",
    topic: "algo",
    difficulty: 1,
    title: "Bubble, Selection & Insertion Sort",
    summary:
      "The three simple O(n²) sorts. Slow on big inputs, but easy to write and fine for tiny or nearly sorted ones.",
    points: [
      "Bubble: swap neighbours that are out of order, repeat until no swaps",
      "Selection: find the smallest remaining item, put it next in line",
      "Insertion: slot each item into a growing sorted part. O(n) if nearly sorted",
    ],
    quiz: {
      question: "Which sort is fastest on an array that is already almost sorted?",
      options: [
        "Insertion sort",
        "Selection sort",
        "Heap sort",
        "All are always O(n²)",
      ],
    },
    illustration: "simpleSorts",
    videoQuery: "bubble selection insertion sort explained",
  },
  {
    id: "binary-search",
    topic: "algo",
    difficulty: 1,
    title: "Binary Search",
    summary:
      "On a sorted array, check the middle. If the target is bigger, throw away the left half, otherwise the right. Repeat.",
    points: [
      "O(log n): a million items takes about 20 checks",
      "mid = lo + (hi - lo) / 2 avoids integer overflow",
      "Also works on any yes/no condition that flips once (\"search on the answer\")",
    ],
    quiz: {
      question: "What must be true before you can binary search an array?",
      options: [
        "It must be sorted",
        "Its values must be unique",
        "Its length must be a power of 2",
        "It must fit in the CPU cache",
      ],
    },
    illustration: "binarySearch",
    videoQuery: "binary search algorithm explained",
  },
  {
    id: "sorting",
    topic: "algo",
    difficulty: 2,
    title: "Merge Sort vs Quick Sort",
    summary:
      "Both split the array and sort the parts. Merge sort splits in half then merges; quick sort partitions around a pivot.",
    points: [
      "Merge sort: always O(n log n) and stable, but needs O(n) extra memory",
      "Quick sort: O(n log n) on average and in place, but O(n²) with bad pivots",
      "A random pivot makes quick sort's worst case very unlikely",
    ],
    quiz: {
      question: "Which sort is O(n log n) even in its worst case?",
      options: [
        "Merge sort",
        "Quick sort",
        "Bubble sort",
        "Insertion sort",
      ],
    },
    illustration: "sorting",
    videoQuery: "merge sort vs quick sort explained",
  },
  {
    id: "prefix-sums",
    topic: "algo",
    difficulty: 2,
    title: "Prefix Sums",
    summary:
      "Precompute running totals once, then the sum of any range is one subtraction instead of a loop.",
    points: [
      "prefix[i] = sum of the first i items. Building it is O(n)",
      "sum(l..r) = prefix[r + 1] - prefix[l], in O(1)",
      "Great for many range queries on an array that doesn't change",
    ],
    quiz: {
      question: "After building prefix sums, how long does one range-sum query take?",
      options: [
        "O(1)",
        "O(log n)",
        "O(n)",
        "O(n²)",
      ],
    },
    illustration: "prefixSums",
    videoQuery: "prefix sum technique explained",
  },
  {
    id: "two-pointers",
    topic: "algo",
    difficulty: 2,
    title: "Two Pointers & Sliding Window",
    summary:
      "Instead of checking every pair with nested loops, walk two indexes through the array. Turns many O(n²) problems into O(n).",
    points: [
      "Two pointers: start at both ends of a sorted array and move inward",
      "Sliding window: grow the right edge, shrink the left, to find the best subarray",
      "Spot it when a problem says sorted, contiguous, pair or substring",
    ],
    quiz: {
      question: "How do you find a pair with a given sum in a sorted array in O(n)?",
      options: [
        "A pointer at each end, moving in",
        "Check every pair with two loops",
        "Sort it again, then scan",
        "Binary search for every element",
      ],
    },
    illustration: "twoPointers",
    videoQuery: "two pointers sliding window technique",
  },
  {
    id: "greedy",
    topic: "algo",
    difficulty: 2,
    title: "Greedy Algorithms",
    summary:
      "Take the best-looking choice at each step and never look back. Fast and simple, but only correct for some problems.",
    points: [
      "Works: interval scheduling, Dijkstra, Huffman coding",
      "Fails: coins 1, 3, 4 to make 6. Greedy takes 4+1+1, best is 3+3",
      "Prove it works, or reach for dynamic programming",
    ],
    quiz: {
      question: "What is the main risk of a greedy algorithm?",
      options: [
        "It can miss the overall best answer",
        "It always takes exponential time",
        "It needs the input sorted twice",
        "It uses too much memory",
      ],
    },
    illustration: "greedy",
    videoQuery: "greedy algorithm explained",
  },
  {
    id: "bfs-dfs",
    topic: "algo",
    difficulty: 2,
    title: "BFS vs DFS",
    summary:
      "BFS explores level by level using a queue. DFS goes as deep as possible first using a stack (or recursion).",
    points: [
      "BFS finds the shortest path in an unweighted graph",
      "DFS is natural for cycles, topological sort, backtracking",
      "Both are O(V + E). Keep a visited set to avoid loops",
    ],
    quiz: {
      question: "Which traversal finds the shortest path in an unweighted graph?",
      options: [
        "BFS",
        "DFS",
        "In-order traversal",
        "Binary search",
      ],
    },
    illustration: "bfsDfs",
    videoQuery: "BFS vs DFS graph traversal explained",
  },
  {
    id: "backtracking",
    topic: "algo",
    difficulty: 2,
    title: "Backtracking",
    summary:
      "Build a solution one choice at a time; when a choice leads to a dead end, undo it and try the next one.",
    points: [
      "A depth first search over a tree of choices",
      "Prune: stop exploring a branch as soon as it can't work",
      "Classic uses: permutations, subsets, N-Queens, Sudoku",
    ],
    quiz: {
      question: "What does a backtracking algorithm do at a dead end?",
      options: [
        "Undo the last choice, try another",
        "Restart from the very beginning",
        "Keep going and fix it at the end",
        "Switch to breadth first search",
      ],
    },
    illustration: "backtracking",
    videoQuery: "backtracking algorithm explained",
  },
  {
    id: "dp",
    topic: "algo",
    difficulty: 3,
    title: "Dynamic Programming",
    summary:
      "If a problem breaks into smaller subproblems that repeat, solve each one once and store the answer.",
    points: [
      "Needs overlapping subproblems and optimal substructure",
      "Top down: recursion + memo. Bottom up: fill a table",
      "Naive Fibonacci is O(2ⁿ). With DP it is O(n)",
    ],
    quiz: {
      question: "How does dynamic programming speed up a recursive solution?",
      options: [
        "It reuses answers to subproblems",
        "It runs subproblems on more threads",
        "It sorts the input first",
        "It always takes the locally best choice",
      ],
    },
    illustration: "dp",
    videoQuery: "dynamic programming explained beginner",
  },
  {
    id: "dijkstra",
    topic: "algo",
    difficulty: 3,
    title: "Dijkstra's Shortest Path",
    summary:
      "Finds the shortest path from one node to every other node, in a graph whose edge weights are never negative.",
    points: [
      "Keep a min heap of (distance, node); always expand the closest next",
      "Relax edges: if going through u is shorter, update the neighbour",
      "O((V + E) log V). Negative weights break it: use Bellman-Ford",
    ],
    quiz: {
      question: "Which graphs can Dijkstra's algorithm NOT handle correctly?",
      options: [
        "Graphs with negative edge weights",
        "Graphs with cycles",
        "Directed graphs",
        "Graphs with over 1000 nodes",
      ],
    },
    illustration: "dijkstra",
    videoQuery: "dijkstra algorithm explained",
  },
  {
    id: "topo-sort",
    topic: "algo",
    difficulty: 3,
    title: "Topological Sort",
    summary:
      "Orders tasks so every task comes after the ones it depends on. Only possible when the dependencies have no cycle.",
    points: [
      "Works on a DAG: a directed graph with no cycles",
      "Kahn's algorithm: keep taking a node with no incoming edges",
      "Used by build tools, package managers and course planners",
    ],
    quiz: {
      question: "When is a topological order impossible?",
      options: [
        "When dependencies form a cycle",
        "When two tasks are independent",
        "When a task has three dependencies",
        "When there are more edges than nodes",
      ],
    },
    illustration: "topoSort",
    videoQuery: "topological sort explained",
  },
  // ---------- System Design ----------
  {
    id: "client-server",
    topic: "sys",
    difficulty: 1,
    title: "Client-Server & REST APIs",
    summary:
      "A client (browser, app) sends a request to a server, which does the work and sends back a response, usually JSON over HTTP.",
    points: [
      "REST: resources are URLs, actions are HTTP verbs: GET, POST, PUT, DELETE",
      "Stateless: every request carries what the server needs, like an auth token",
      "Stateless servers are easy to scale: any server can answer any request",
    ],
    quiz: {
      question: "What does it mean that a REST API is stateless?",
      options: [
        "Each request carries all it needs",
        "The server never stores any data",
        "Responses can never be cached",
        "Only GET requests are allowed",
      ],
    },
    illustration: "clientServer",
    videoQuery: "REST API explained client server",
  },
  {
    id: "latency-throughput",
    topic: "sys",
    difficulty: 1,
    title: "Latency vs Throughput",
    summary:
      "Latency is how long one request takes. Throughput is how many requests finish per second. One can improve without the other.",
    points: [
      "Latency: milliseconds per request. Users feel it",
      "Throughput: requests per second. Capacity planning cares about it",
      "Watch p99 latency (the slowest 1%), not just the average",
    ],
    quiz: {
      question: "A highway adds two lanes but cars drive the same speed. What improved?",
      options: [
        "Throughput",
        "Latency",
        "Both equally",
        "Neither",
      ],
    },
    illustration: "latency",
    videoQuery: "latency vs throughput explained",
  },
  {
    id: "scaling",
    topic: "sys",
    difficulty: 1,
    title: "Vertical vs Horizontal Scaling",
    summary:
      "Vertical scaling means a bigger machine. Horizontal scaling means more machines sharing the work.",
    points: [
      "Vertical: simple, no code changes, but there is a ceiling and one point of failure",
      "Horizontal: almost no ceiling and survives a machine dying, but needs a load balancer",
      "Horizontal works best when servers are stateless (sessions live in a shared store)",
    ],
    quiz: {
      question: "Adding more servers instead of buying a bigger one is called what?",
      options: [
        "Horizontal scaling",
        "Vertical scaling",
        "Sharding",
        "Caching",
      ],
    },
    illustration: "scaling",
    videoQuery: "vertical vs horizontal scaling explained",
  },
  {
    id: "load-balancer",
    topic: "sys",
    difficulty: 1,
    title: "Load Balancer",
    summary:
      "Sits in front of several servers and spreads incoming requests across them, so no single server gets overloaded.",
    points: [
      "Strategies: round robin, least connections, hashing by user",
      "Health checks stop traffic going to dead servers",
      "L4 routes by IP and port. L7 can route by URL or headers",
    ],
    quiz: {
      question: "One server behind a load balancer dies. What happens?",
      options: [
        "Health checks stop sending it traffic",
        "Every request fails",
        "The load balancer repairs it",
        "Users have to pick another server",
      ],
    },
    illustration: "loadBalancer",
    videoQuery: "load balancer explained system design",
  },
  {
    id: "cdn",
    topic: "sys",
    difficulty: 1,
    title: "CDN",
    summary:
      "A Content Delivery Network keeps copies of your static files on servers around the world, so users download from one nearby.",
    points: [
      "Lower latency: the bytes travel a shorter distance",
      "Takes load off your own (origin) server",
      "Best for images, video, CSS and JS. Cache headers say how long copies live",
    ],
    quiz: {
      question: "Why does a CDN make a site faster for users far away?",
      options: [
        "Files come from a server near them",
        "It compresses the database",
        "It runs the backend code faster",
        "It skips the DNS lookup",
      ],
    },
    illustration: "cdn",
    videoQuery: "CDN content delivery network explained",
  },
  {
    id: "caching",
    topic: "sys",
    difficulty: 2,
    title: "Caching (Cache Aside)",
    summary:
      "Keep hot data in fast memory (like Redis). The app checks the cache first and only hits the database on a miss.",
    points: [
      "Miss: read from DB, then store it in the cache",
      "TTL expires stale data. LRU evicts the least recently used",
      "Hard part: invalidation, keeping cache and DB in sync",
    ],
    quiz: {
      question: "With cache aside, what happens on a cache miss?",
      options: [
        "Read the DB, then fill the cache",
        "Return an error to the client",
        "Wait until the cache warms up",
        "Delete the row from the database",
      ],
    },
    illustration: "cache",
    videoQuery: "caching strategies system design cache aside",
  },
  {
    id: "monolith-microservices",
    topic: "sys",
    difficulty: 2,
    title: "Monolith vs Microservices",
    summary:
      "A monolith is one app deployed as one unit. Microservices split it into small services that deploy and scale on their own.",
    points: [
      "Monolith: simple to build, test and deploy. Most apps should start here",
      "Microservices: teams ship independently, hot parts scale separately",
      "Cost: network calls, harder debugging, data split across services",
    ],
    quiz: {
      question: "What is a real cost of moving to microservices?",
      options: [
        "Calls now cross a flaky network",
        "You can no longer use a database",
        "Every service must use one language",
        "Every deploy must happen at once",
      ],
    },
    illustration: "microservices",
    videoQuery: "monolith vs microservices explained",
  },
  {
    id: "api-gateway",
    topic: "sys",
    difficulty: 2,
    title: "API Gateway",
    summary:
      "One front door for many backend services. Clients call the gateway, and it routes each request to the right service.",
    points: [
      "Handles shared jobs once: auth, rate limiting, logging, TLS",
      "Clients don't need to know how many services exist",
      "Risk: it can become a bottleneck or a single point of failure",
    ],
    quiz: {
      question: "Why put an API gateway in front of microservices?",
      options: [
        "One entry point for routing and auth",
        "To give services one shared database",
        "To compile the services together",
        "To replace every service's code",
      ],
    },
    illustration: "gateway",
    videoQuery: "API gateway explained",
  },
  {
    id: "message-queue",
    topic: "sys",
    difficulty: 2,
    title: "Message Queues",
    summary:
      "A buffer between services: producers drop messages in, consumers take them out when they are ready. Nobody waits on anybody.",
    points: [
      "Decouples services: the sender doesn't care if the receiver is slow or down",
      "Absorbs traffic spikes; add more consumers to catch up",
      "Examples: RabbitMQ, Amazon SQS, Kafka (a log you can replay)",
    ],
    quiz: {
      question: "Why put a message queue between two services?",
      options: [
        "Senders don't wait, spikes queue up",
        "To make every call synchronous",
        "To replace the database",
        "To encrypt the traffic",
      ],
    },
    illustration: "messageQueue",
    videoQuery: "message queue explained system design",
  },
  {
    id: "rate-limiting",
    topic: "sys",
    difficulty: 2,
    title: "Rate Limiting",
    summary:
      "Caps how many requests a client can make in a time window, to protect a service from abuse and overload.",
    points: [
      "Token bucket: tokens refill at a steady rate and each request spends one",
      "A full bucket allows a short burst, but the average rate is enforced",
      "Over the limit, respond with 429 Too Many Requests",
    ],
    quiz: {
      question: "When does a token bucket rate limiter reject a request?",
      options: [
        "When the bucket has no tokens left",
        "When the bucket is full",
        "When the request body is large",
        "When the server's CPU is busy",
      ],
    },
    illustration: "rateLimit",
    videoQuery: "rate limiting token bucket system design",
  },
  {
    id: "idempotency",
    topic: "sys",
    difficulty: 2,
    title: "Idempotency",
    summary:
      "An operation is idempotent if doing it twice has the same effect as doing it once. That is what makes retries safe.",
    points: [
      "GET, PUT and DELETE are idempotent; POST usually isn't",
      "Payment APIs take an idempotency key so a retry isn't charged twice",
      "The server stores the key and returns the first result on repeats",
    ],
    quiz: {
      question: "A payment request times out and the client retries. What stops a double charge?",
      options: [
        "An idempotency key it remembers",
        "A faster network connection",
        "Retrying with PUT instead of POST",
        "A bigger database connection pool",
      ],
    },
    illustration: "idempotency",
    videoQuery: "idempotency API explained",
  },
  {
    id: "cap",
    topic: "sys",
    difficulty: 3,
    title: "CAP Theorem",
    summary:
      "When the network splits a distributed system (a partition), it must choose: stay consistent or stay available.",
    points: [
      "C: every read sees the latest write",
      "A: every request gets a response, maybe stale",
      "CP: refuse some requests. AP: answer, sync later",
    ],
    quiz: {
      question: "During a network partition, CAP says you must choose between what?",
      options: [
        "Consistency and availability",
        "Speed and cost",
        "Caching and sharding",
        "Reads and writes",
      ],
    },
    illustration: "cap",
    videoQuery: "CAP theorem explained",
  },
  {
    id: "consistent-hashing",
    topic: "sys",
    difficulty: 3,
    title: "Consistent Hashing",
    summary:
      "Places servers and keys on a ring. Each key belongs to the next server clockwise, so adding a server moves only a few keys.",
    points: [
      "With hash % N, changing N moves almost every key",
      "On the ring, a new server only takes keys from one neighbour",
      "Virtual nodes give each server many spots, spreading the load",
    ],
    quiz: {
      question: "Why use consistent hashing instead of hash(key) % N?",
      options: [
        "A new server moves only a few keys",
        "Lookups become O(1) instead of O(n)",
        "It encrypts the keys",
        "It never needs more than 3 servers",
      ],
    },
    illustration: "hashRing",
    videoQuery: "consistent hashing explained",
  },
  {
    id: "circuit-breaker",
    topic: "sys",
    difficulty: 3,
    title: "Circuit Breaker",
    summary:
      "Stops calling a service that keeps failing, so one broken dependency doesn't drag the whole system down with it.",
    points: [
      "Closed: calls go through. Too many failures and it opens",
      "Open: fail fast without calling, for a cool-down period",
      "Half-open: let a few test calls through; success closes it again",
    ],
    quiz: {
      question: "What does an open circuit breaker do with new calls?",
      options: [
        "Fails them fast without calling",
        "Queues them until it recovers",
        "Sends each one twice to be safe",
        "Routes them to the database",
      ],
    },
    illustration: "breaker",
    videoQuery: "circuit breaker pattern explained",
  },
  // ---------- Operating Systems ----------
  {
    id: "kernel-syscalls",
    topic: "os",
    difficulty: 1,
    title: "Kernel & System Calls",
    summary:
      "The kernel is the core of the OS and the only part that touches hardware. Programs run in user mode and ask it for help.",
    points: [
      "User mode can't reach hardware, so one buggy app can't crash the machine",
      "System calls: read a file, open a socket, start a process",
      "Each call switches into kernel mode and back, which costs time",
    ],
    quiz: {
      question: "How does a normal program read a file from disk?",
      options: [
        "It makes a system call to the kernel",
        "It talks to the disk directly",
        "It asks the CPU cache for it",
        "It jumps to the file's address",
      ],
    },
    illustration: "kernel",
    videoQuery: "kernel user mode system calls explained",
  },
  {
    id: "process-thread",
    topic: "os",
    difficulty: 1,
    title: "Process vs Thread",
    summary:
      "A process is a running program with its own memory. Threads are workers inside a process that share that memory.",
    points: [
      "Threads share heap and code, each has its own stack",
      "Threads are cheaper to create and switch between",
      "Shared memory means race conditions: use locks",
    ],
    quiz: {
      question: "What do threads in the same process share?",
      options: [
        "The heap and the code",
        "Nothing at all",
        "Their call stacks",
        "Their CPU registers",
      ],
    },
    illustration: "processThread",
    videoQuery: "process vs thread explained",
  },
  {
    id: "memory-hierarchy",
    topic: "os",
    difficulty: 1,
    title: "Memory Hierarchy",
    summary:
      "Storage gets bigger and cheaper but slower the further it is from the CPU: registers, cache, RAM, then disk.",
    points: [
      "Cache: about 1 ns. RAM: about 100 ns. SSD: about 100 µs",
      "Caches keep recently used data close, betting you'll need it again",
      "That's why arrays (side by side in memory) are so fast to loop over",
    ],
    quiz: {
      question: "Which of these is fastest to read from?",
      options: [
        "CPU cache",
        "RAM",
        "SSD",
        "Network storage",
      ],
    },
    illustration: "memHierarchy",
    videoQuery: "memory hierarchy cache RAM explained",
  },
  {
    id: "stack-heap-memory",
    topic: "os",
    difficulty: 1,
    title: "Stack vs Heap Memory",
    summary:
      "The stack holds function calls and their local variables. The heap holds data that has to outlive the function that created it.",
    points: [
      "Stack: very fast, freed automatically when the function returns, small and fixed size",
      "Heap: flexible size, freed by you or a garbage collector, slower to allocate",
      "Infinite recursion fills the stack (stack overflow). Forgetting to free fills the heap (leak)",
    ],
    quiz: {
      question: "An object must outlive the function that created it. Where does it live?",
      options: [
        "On the heap",
        "On the stack",
        "In a CPU register",
        "In the instruction cache",
      ],
    },
    illustration: "stackHeap",
    videoQuery: "stack vs heap memory explained",
  },
  {
    id: "concurrency",
    topic: "os",
    difficulty: 1,
    title: "Concurrency vs Parallelism",
    summary:
      "Concurrency is juggling many tasks by switching between them. Parallelism is running them at literally the same time on several cores.",
    points: [
      "One core can be concurrent (taking turns) but never parallel",
      "Parallelism needs multiple cores or machines",
      "JavaScript's event loop is concurrency without parallelism",
    ],
    quiz: {
      question: "One CPU core switching quickly between two tasks is called what?",
      options: [
        "Concurrency",
        "Parallelism",
        "Deadlock",
        "Paging",
      ],
    },
    illustration: "concurrency",
    videoQuery: "concurrency vs parallelism explained",
  },
  {
    id: "file-systems",
    topic: "os",
    difficulty: 1,
    title: "File Systems",
    summary:
      "The OS turns raw disk blocks into files and folders. A file's details (size, owner, where its blocks are) live apart from its data.",
    points: [
      "On Linux an inode holds those details; a folder maps names to inodes",
      "Opening a file gives a file descriptor, a small number to read with",
      "Writes wait in memory first; fsync forces them onto the disk",
    ],
    quiz: {
      question: "On Linux, what does a file descriptor refer to?",
      options: [
        "A file the process has open",
        "The file's size on disk",
        "The folder the file is in",
        "A backup copy of the file",
      ],
    },
    illustration: "fileSystem",
    videoQuery: "file system inode file descriptor explained",
  },
  {
    id: "interrupts",
    topic: "os",
    difficulty: 2,
    title: "Interrupts",
    summary:
      "A signal that makes the CPU pause, run a small handler, then carry on. A key press, a timer tick, a finished disk read.",
    points: [
      "Devices say 'I'm ready' instead of the CPU asking again and again",
      "The timer interrupt lets the scheduler take the CPU back",
      "The CPU saves its state, runs the handler, then resumes",
    ],
    quiz: {
      question: "Why are interrupts better than constantly polling a device?",
      options: [
        "The CPU is free for other work",
        "They make the device itself faster",
        "Polling can't read keyboard input",
        "Interrupts need no operating system",
      ],
    },
    illustration: "interrupt",
    videoQuery: "interrupts explained operating system",
  },
  {
    id: "cpu-scheduling",
    topic: "os",
    difficulty: 2,
    title: "CPU Scheduling",
    summary:
      "The OS scheduler decides which ready process runs on the CPU next, and for how long.",
    points: [
      "Round robin: each process gets a time slice, then goes to the back of the line",
      "Switching costs time: a context switch saves one process's registers and loads another's",
      "Other policies: shortest job first, priorities (watch out for starvation)",
    ],
    quiz: {
      question: "What does round robin scheduling give each process?",
      options: [
        "A fixed time slice, taking turns",
        "As much time as it wants",
        "Time based on its memory size",
        "One run, shortest job first",
      ],
    },
    illustration: "scheduling",
    videoQuery: "cpu scheduling round robin explained",
  },
  {
    id: "ipc",
    topic: "os",
    difficulty: 2,
    title: "Inter-Process Communication",
    summary:
      "Processes have separate memory, so they need the OS to pass data between them.",
    points: [
      "Pipes: a one way byte stream, like ls | grep",
      "Shared memory: the fastest, but needs locks to stay safe",
      "Sockets and message queues: these also work across machines",
    ],
    quiz: {
      question: "In ls | grep txt, how does the output of ls reach grep?",
      options: [
        "Through a pipe",
        "Through global variables",
        "Through a database",
        "Through the CPU cache",
      ],
    },
    illustration: "ipc",
    videoQuery: "inter process communication pipes shared memory",
  },
  {
    id: "mutex-semaphore",
    topic: "os",
    difficulty: 2,
    title: "Mutex vs Semaphore",
    summary:
      "Both stop threads from trampling shared data. A mutex lets one thread in at a time; a semaphore lets up to N in.",
    points: [
      "Race condition: two threads update shared data and the result depends on timing",
      "Mutex: lock, run the critical section, unlock. Only the owner unlocks it",
      "Semaphore: a counter, e.g. at most 5 database connections at once",
    ],
    quiz: {
      question: "What does a mutex guarantee?",
      options: [
        "Only one thread holds it at a time",
        "Threads always run in a fixed order",
        "Memory is freed automatically",
        "Deadlocks can never happen",
      ],
    },
    illustration: "mutex",
    videoQuery: "mutex vs semaphore explained",
  },
  {
    id: "deadlock",
    topic: "os",
    difficulty: 2,
    title: "Deadlock",
    summary:
      "Two or more threads wait on each other forever. Thread 1 holds lock A and wants B, Thread 2 holds B and wants A.",
    points: [
      "Needs all four: mutual exclusion, hold and wait, no preemption, circular wait",
      "Break any one to prevent it",
      "Easiest fix: always take locks in the same global order",
    ],
    quiz: {
      question: "Which rule prevents deadlock by breaking circular wait?",
      options: [
        "Always lock in the same order",
        "Use more threads",
        "Make every lock reentrant",
        "Give each thread a bigger stack",
      ],
    },
    illustration: "deadlock",
    videoQuery: "deadlock operating system four conditions",
  },
  {
    id: "garbage-collection",
    topic: "os",
    difficulty: 2,
    title: "Garbage Collection",
    summary:
      "The runtime finds memory nothing can reach anymore and frees it for you. Java, Python, JavaScript and Go all do this.",
    points: [
      "Mark and sweep: mark everything reachable from the roots, free the rest",
      "Generational: most objects die young, so check new ones more often",
      "Costs pauses and CPU time, and a leak is still possible",
    ],
    quiz: {
      question: "When can the garbage collector free an object?",
      options: [
        "When nothing reachable refers to it",
        "When the function that made it returns",
        "Right after it is read once",
        "Only when the program ends",
      ],
    },
    illustration: "gc",
    videoQuery: "garbage collection mark and sweep explained",
  },
  {
    id: "virtual-memory",
    topic: "os",
    difficulty: 3,
    title: "Virtual Memory & Paging",
    summary:
      "Each process sees its own private address space. The OS maps virtual pages to physical frames using a page table.",
    points: [
      "Memory is split into fixed size pages (often 4 KB)",
      "TLB caches recent translations so lookups are fast",
      "Page fault: page not in RAM, the OS loads it from disk",
    ],
    quiz: {
      question: "What happens on a page fault?",
      options: [
        "The OS loads the page from disk",
        "The program crashes right away",
        "The CPU skips the instruction",
        "The cache is wiped",
      ],
    },
    illustration: "paging",
    videoQuery: "virtual memory paging explained",
  },
  {
    id: "page-replacement",
    topic: "os",
    difficulty: 3,
    title: "Page Replacement",
    summary:
      "When RAM is full and a new page is needed, the OS must evict one. Picking well means fewer slow trips to disk.",
    points: [
      "FIFO: evict the oldest page. Simple, but can throw out busy pages",
      "LRU: evict the least recently used. Good, but costly to track exactly",
      "Clock: a cheap LRU stand-in, one 'used' bit per page",
    ],
    quiz: {
      question: "Which policy evicts the page that has gone unused the longest?",
      options: [
        "LRU",
        "FIFO",
        "Random",
        "Most recently used",
      ],
    },
    illustration: "pageReplace",
    videoQuery: "page replacement algorithms FIFO LRU",
  },
  // ---------- Networking ----------
  {
    id: "ip-ports",
    topic: "net",
    difficulty: 1,
    title: "IP Addresses & Ports",
    summary:
      "An IP address finds a machine on a network. A port finds which program on that machine gets the data.",
    points: [
      "IPv4 looks like 192.168.1.10. IPv6 is longer because IPv4 ran out",
      "Well known ports: 80 HTTP, 443 HTTPS, 22 SSH, 5432 Postgres",
      "IP plus port (a socket) is one end of a connection",
    ],
    quiz: {
      question: "An IP address finds the machine. What finds the right program on it?",
      options: [
        "The port number",
        "The MAC address",
        "The DNS record",
        "The subnet mask",
      ],
    },
    illustration: "ipPort",
    videoQuery: "IP address and ports explained",
  },
  {
    id: "osi-model",
    topic: "net",
    difficulty: 1,
    title: "Network Layers",
    summary:
      "Networking is split into layers, each built on the one below. Your data goes down the stack, over the wire, then back up.",
    points: [
      "Application (HTTP, DNS), Transport (TCP, UDP), Network (IP), Link (Wi-Fi)",
      "Each layer wraps the data in its own header",
      "The OSI model has 7 layers; the TCP/IP model used in practice has 4",
    ],
    quiz: {
      question: "Which layer does TCP belong to?",
      options: [
        "Transport",
        "Application",
        "Network",
        "Link",
      ],
    },
    illustration: "layers",
    videoQuery: "OSI model TCP IP layers explained",
  },
  {
    id: "dns",
    topic: "net",
    difficulty: 1,
    title: "DNS",
    summary:
      "DNS is the internet's phone book: it turns a name like example.com into the IP address computers actually connect to.",
    points: [
      "Lookup chain: resolver, then root server, then .com server, then the domain's own server",
      "Answers are cached for a time to live (TTL), so most lookups never leave your machine",
      "Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail)",
    ],
    quiz: {
      question: "What does DNS turn example.com into?",
      options: [
        "An IP address",
        "An HTML page",
        "An encryption key",
        "A port number",
      ],
    },
    illustration: "dns",
    videoQuery: "how DNS works explained",
  },
  {
    id: "tcp-udp",
    topic: "net",
    difficulty: 1,
    title: "TCP vs UDP",
    summary:
      "TCP is a reliable, ordered connection. UDP just fires packets with no guarantees, which makes it lighter and faster.",
    points: [
      "TCP opens with a 3-way handshake: SYN, SYN-ACK, ACK",
      "TCP retransmits lost packets and controls congestion",
      "UDP fits video calls, games, DNS lookups",
    ],
    quiz: {
      question: "Which suits a live video call better, and why?",
      options: [
        "UDP: a late frame is useless anyway",
        "TCP: it guarantees every frame",
        "TCP: it is always faster",
        "UDP: it encrypts by default",
      ],
    },
    illustration: "tcpHandshake",
    videoQuery: "TCP vs UDP explained",
  },
  {
    id: "http-methods",
    topic: "net",
    difficulty: 1,
    title: "HTTP Methods",
    summary:
      "The verb in an HTTP request says what to do with the resource at the URL.",
    points: [
      "GET reads, POST creates, PUT replaces, PATCH updates part, DELETE removes",
      "GET must not change anything, so it can be cached and retried",
      "PUT and DELETE are idempotent: repeating them has the same effect",
    ],
    quiz: {
      question: "Which method should change only some fields of an existing resource?",
      options: [
        "PATCH",
        "GET",
        "PUT",
        "POST",
      ],
    },
    illustration: "httpMethods",
    videoQuery: "HTTP methods GET POST PUT PATCH DELETE",
  },
  {
    id: "http-status",
    topic: "net",
    difficulty: 1,
    title: "HTTP Status Codes",
    summary: "The first digit tells you who is responsible for what happened.",
    points: [
      "200 OK, 201 Created, 204 No Content",
      "301/302 redirect. 304 Not Modified (use your cache)",
      "400 bad request, 401 not logged in, 403 not allowed, 404 not found, 500 server bug",
    ],
    quiz: {
      question: "A request needs login but has no valid credentials. Which status code?",
      options: [
        "401 Unauthorized",
        "404 Not Found",
        "500 Internal Server Error",
        "301 Moved Permanently",
      ],
    },
    illustration: "httpStatus",
    videoQuery: "HTTP status codes explained",
  },
  {
    id: "tcp-handshake",
    topic: "net",
    difficulty: 2,
    title: "TCP Three-Way Handshake",
    summary:
      "Before any data flows, TCP sets up a connection with three messages, so both sides agree on where counting starts.",
    points: [
      "Client: SYN. Server: SYN-ACK. Client: ACK. Then data",
      "Costs a full round trip before the first byte; reusing connections helps",
      "Closing uses a FIN from each side",
    ],
    quiz: {
      question: "What are the three messages of a TCP handshake, in order?",
      options: [
        "SYN, SYN-ACK, ACK",
        "ACK, SYN, FIN",
        "HELLO, CERT, DONE",
        "GET, 200, CLOSE",
      ],
    },
    illustration: "handshake",
    videoQuery: "TCP three way handshake explained",
  },
  {
    id: "https-tls",
    topic: "net",
    difficulty: 2,
    title: "HTTPS & TLS",
    summary:
      "HTTPS is HTTP inside a TLS tunnel: the traffic is encrypted and you know you are talking to the real server.",
    points: [
      "The server shows a certificate signed by a trusted certificate authority (CA)",
      "The handshake uses public key crypto to agree on a shared secret",
      "Then fast symmetric encryption protects every request",
    ],
    quiz: {
      question: "During the TLS handshake, how does the browser know the site is real?",
      options: [
        "A certificate signed by a trusted CA",
        "The site's IP address",
        "A password in the URL",
        "How fast the server answers",
      ],
    },
    illustration: "tls",
    videoQuery: "how HTTPS TLS handshake works",
  },
  {
    id: "url-journey",
    topic: "net",
    difficulty: 2,
    title: "What Happens When You Type a URL",
    summary:
      "The classic interview question. Name each hop and you have the answer.",
    points: [
      "DNS turns the domain into an IP address",
      "TCP connection, then TLS handshake for HTTPS",
      "HTTP request, server responds, browser parses and renders",
    ],
    quiz: {
      question: "You type a URL and press Enter. What is the first network step?",
      options: [
        "A DNS lookup for the IP address",
        "Running the page's JavaScript",
        "Rendering the HTML",
        "Downloading the images",
      ],
    },
    illustration: "urlJourney",
    videoQuery: "what happens when you type a URL in the browser",
  },
  {
    id: "cookies-sessions",
    topic: "net",
    difficulty: 2,
    title: "Cookies & Sessions",
    summary:
      "HTTP forgets you between requests. A cookie is a small value the browser sends back every time, so the server knows you.",
    points: [
      "Session: the server keeps your data and gives you a random id cookie",
      "Token (like a JWT): the signed data itself rides in the request",
      "Mark auth cookies HttpOnly and Secure",
    ],
    quiz: {
      question: "Why mark a session cookie HttpOnly?",
      options: [
        "Page JavaScript can't read it",
        "It makes the cookie never expire",
        "It works on every domain",
        "It is sent over HTTP, not HTTPS",
      ],
    },
    illustration: "cookies",
    videoQuery: "cookies vs sessions vs tokens explained",
  },
  {
    id: "cors",
    topic: "net",
    difficulty: 2,
    title: "CORS",
    summary:
      "Browsers stop a page from reading responses from another origin unless that server allows it. CORS headers are how it allows it.",
    points: [
      "Origin = scheme + host + port. app.com and api.app.com are different",
      "The server replies with Access-Control-Allow-Origin naming who may read",
      "Some requests send a preflight OPTIONS request first",
    ],
    quiz: {
      question: "Who enforces CORS?",
      options: [
        "The browser",
        "The server's database",
        "The DNS resolver",
        "The user's router",
      ],
    },
    illustration: "cors",
    videoQuery: "CORS explained",
  },
  {
    id: "websockets",
    topic: "net",
    difficulty: 2,
    title: "WebSockets vs Polling",
    summary:
      "Polling asks the server 'anything new?' again and again. A WebSocket keeps one connection open so either side can send at any time.",
    points: [
      "Polling wastes requests when nothing changed, and adds delay",
      "A WebSocket starts as HTTP, then upgrades to a two way connection",
      "Use it for chat, live scores, multiplayer games, shared editing",
    ],
    quiz: {
      question: "Why use a WebSocket instead of polling for a chat app?",
      options: [
        "The server can push new messages",
        "WebSockets don't need a server",
        "Polling can't send JSON",
        "WebSockets work offline",
      ],
    },
    illustration: "websocket",
    videoQuery: "websockets vs polling explained",
  },
  {
    id: "http-versions",
    topic: "net",
    difficulty: 3,
    title: "HTTP/1.1 vs HTTP/2 vs HTTP/3",
    summary:
      "Same requests and responses, delivered faster. Each version fixes the bottleneck of the one before.",
    points: [
      "HTTP/1.1: one request at a time per connection, so browsers open several",
      "HTTP/2: many requests share one connection (multiplexing)",
      "HTTP/3: runs on QUIC over UDP, so one lost packet can't stall every request",
    ],
    quiz: {
      question: "What does HTTP/3 change underneath HTTP?",
      options: [
        "It runs on QUIC over UDP, not TCP",
        "It drops encryption to save time",
        "It opens a connection per request",
        "It replaces DNS with raw IPs",
      ],
    },
    illustration: "httpVersions",
    videoQuery: "HTTP/1.1 vs HTTP/2 vs HTTP/3",
  },
  {
    id: "subnets-nat",
    topic: "net",
    difficulty: 3,
    title: "Subnets & NAT",
    summary:
      "A subnet is a block of IP addresses, written like 192.168.1.0/24. NAT lets many private devices share one public IP.",
    points: [
      "/24 means the first 24 bits name the network: 256 addresses",
      "Private ranges like 10.x and 192.168.x never appear on the internet",
      "Your router's NAT rewrites addresses and remembers who gets each reply",
    ],
    quiz: {
      question: "How many addresses are in a /24 subnet?",
      options: [
        "256",
        "24",
        "1024",
        "65,536",
      ],
    },
    illustration: "nat",
    videoQuery: "subnets CIDR and NAT explained",
  },
  // ---------- Databases ----------
  {
    id: "sql-nosql",
    topic: "db",
    difficulty: 1,
    title: "SQL vs NoSQL",
    summary:
      "SQL stores data in tables with a fixed schema and joins. NoSQL covers document, key value, column, and graph stores.",
    points: [
      "SQL: strong consistency, complex queries, relations",
      "NoSQL: flexible schema, usually easier to scale horizontally",
      "Pick by access pattern, not by hype",
    ],
    quiz: {
      question: "What is a typical reason to choose a document (NoSQL) database?",
      options: [
        "Flexible schema, easy to scale out",
        "Complex joins across many tables",
        "Strict transactions on every write",
        "It has no query language",
      ],
    },
    illustration: "sqlNosql",
    videoQuery: "SQL vs NoSQL explained",
  },
  {
    id: "sql-select",
    topic: "db",
    difficulty: 1,
    title: "SQL Basics: SELECT",
    summary:
      "SQL describes what data you want, not how to get it. The database works out the how.",
    points: [
      "SELECT name FROM users WHERE age > 18 ORDER BY name LIMIT 10",
      "WHERE filters rows, ORDER BY sorts, LIMIT caps how many come back",
      "INSERT, UPDATE, DELETE change data. Never UPDATE or DELETE without WHERE",
    ],
    quiz: {
      question: "Which clause keeps only the rows that match a condition?",
      options: [
        "WHERE",
        "ORDER BY",
        "LIMIT",
        "SELECT",
      ],
    },
    illustration: "sqlSelect",
    videoQuery: "SQL SELECT WHERE basics",
  },
  {
    id: "keys",
    topic: "db",
    difficulty: 1,
    title: "Primary & Foreign Keys",
    summary:
      "A primary key uniquely identifies each row in a table. A foreign key is a column that points at the primary key of another table.",
    points: [
      "Primary key: unique and never null, often an auto-increment id or a UUID",
      "Foreign key: links rows across tables, like orders.user_id pointing at users.id",
      "The database can refuse an order for a user that does not exist (referential integrity)",
    ],
    quiz: {
      question: "orders.user_id points at users.id. What is orders.user_id?",
      options: [
        "A foreign key",
        "A primary key",
        "An index",
        "A composite key",
      ],
    },
    illustration: "keys",
    videoQuery: "primary key foreign key explained",
  },
  {
    id: "joins",
    topic: "db",
    difficulty: 1,
    title: "SQL Joins",
    summary:
      "A join combines rows from two tables that share a value, like users and their orders.",
    points: [
      "INNER JOIN: only rows that match in both tables",
      "LEFT JOIN: every row from the left table, with NULL where nothing matches",
      "Join on indexed keys (like a foreign key) to keep it fast",
    ],
    quiz: {
      question: "You want every user, even users with no orders. Which join?",
      options: [
        "LEFT JOIN users with orders",
        "INNER JOIN",
        "CROSS JOIN",
        "No join, just WHERE",
      ],
    },
    illustration: "joins",
    videoQuery: "SQL joins explained inner left",
  },
  {
    id: "group-by",
    topic: "db",
    difficulty: 1,
    title: "GROUP BY & Aggregates",
    summary:
      "GROUP BY folds rows that share a value into one row per group; COUNT, SUM, AVG, MIN and MAX then sum up each group.",
    points: [
      "SELECT country, COUNT(*) FROM users GROUP BY country",
      "WHERE filters rows before grouping; HAVING filters groups after",
      "Every selected column must be grouped or aggregated",
    ],
    quiz: {
      question: "Which clause keeps only groups with more than 100 users?",
      options: [
        "HAVING",
        "WHERE",
        "ORDER BY",
        "LIMIT",
      ],
    },
    illustration: "groupBy",
    videoQuery: "SQL GROUP BY HAVING explained",
  },
  {
    id: "db-index",
    topic: "db",
    difficulty: 2,
    title: "Database Index",
    summary:
      "An index is a sorted lookup structure (usually a B-tree) that finds rows without scanning the whole table.",
    points: [
      "Lookup goes from O(n) scan to O(log n)",
      "Cost: extra storage and slower writes, every insert updates the index",
      "Index columns you filter, join, or sort on",
    ],
    quiz: {
      question: "What do you give up by adding an index?",
      options: [
        "Slower writes and extra storage",
        "Slower reads",
        "Data safety on a crash",
        "Duplicate values",
      ],
    },
    illustration: "bTree",
    videoQuery: "database indexing B-tree explained",
  },
  {
    id: "query-plan",
    topic: "db",
    difficulty: 2,
    title: "Query Plans & EXPLAIN",
    summary:
      "Before running a query the database picks a plan: which index to use, which table to read first. EXPLAIN shows you that plan.",
    points: [
      "A full table scan on a big table is the usual red flag",
      "An index scan means an index is doing the work",
      "Fix slow queries by reading the plan, not by guessing",
    ],
    quiz: {
      question: "A query is slow. What does EXPLAIN tell you?",
      options: [
        "How the database plans to run it",
        "Which user wrote the query",
        "How much disk space is free",
        "The query in plain English",
      ],
    },
    illustration: "queryPlan",
    videoQuery: "SQL EXPLAIN query plan explained",
  },
  {
    id: "acid",
    topic: "db",
    difficulty: 2,
    title: "ACID Transactions",
    summary:
      "The guarantees that make a bank transfer safe: money never disappears halfway through.",
    points: [
      "Atomicity: all or nothing. Consistency: rules always hold",
      "Isolation: concurrent transactions do not see each other's half done work",
      "Durability: once committed, it survives a crash",
    ],
    quiz: {
      question: "A transfer debits one account, then crashes before crediting the other. Which property undoes the debit?",
      options: [
        "Atomicity",
        "Consistency",
        "Isolation",
        "Durability",
      ],
    },
    illustration: "acid",
    videoQuery: "ACID properties database explained",
  },
  {
    id: "normalization",
    topic: "db",
    difficulty: 2,
    title: "Normalization",
    summary:
      "Organising tables so each fact is stored once. Change it in one place and nothing gets out of sync.",
    points: [
      "Duplicated data causes update anomalies: fix one copy, forget another",
      "Move repeated data into its own table and link it with a foreign key",
      "Denormalize on purpose for read speed, accepting the duplication",
    ],
    quiz: {
      question: "What problem does normalization mainly solve?",
      options: [
        "Duplicated data getting out of sync",
        "Slow calls to the database server",
        "Too few indexes on big tables",
        "Running out of disk space",
      ],
    },
    illustration: "normalization",
    videoQuery: "database normalization explained",
  },
  {
    id: "n-plus-one",
    topic: "db",
    difficulty: 2,
    title: "The N+1 Query Problem",
    summary:
      "Loading a list, then running one more query for each item: 1 query becomes N + 1. Common with ORMs, and slow.",
    points: [
      "Fetch 100 posts, then each post's author one by one: 101 queries",
      "Fix: a JOIN, or one IN (...) query for all authors (eager loading)",
      "Count queries per request to spot it",
    ],
    quiz: {
      question: "You load 50 orders, then each order's customer in a loop. How many queries?",
      options: [
        "51",
        "1",
        "2",
        "50",
      ],
    },
    illustration: "nPlusOne",
    videoQuery: "N+1 query problem explained",
  },
  {
    id: "nosql-types",
    topic: "db",
    difficulty: 2,
    title: "Types of NoSQL",
    summary:
      "NoSQL is four families, each shaped for a different kind of access.",
    points: [
      "Key-value (Redis): get and set by key, very fast. Document (MongoDB): JSON",
      "Wide column (Cassandra): huge write volumes across many servers",
      "Graph (Neo4j): relationships first, like friends of friends",
    ],
    quiz: {
      question: "Which NoSQL type fits 'find friends of my friends' best?",
      options: [
        "Graph database",
        "Key-value store",
        "Wide column store",
        "Document store",
      ],
    },
    illustration: "nosqlTypes",
    videoQuery: "types of NoSQL databases explained",
  },
  {
    id: "isolation-levels",
    topic: "db",
    difficulty: 3,
    title: "Transaction Isolation Levels",
    summary:
      "How much running transactions can see of each other's unfinished work. Stricter is safer but slower.",
    points: [
      "Read committed: never see uncommitted data (the Postgres default)",
      "Repeatable read: reading the same row twice gives the same answer",
      "Serializable: as if transactions ran one at a time. Safest, slowest",
    ],
    quiz: {
      question: "Which isolation level acts as if transactions ran one after another?",
      options: [
        "Serializable",
        "Read committed",
        "Read uncommitted",
        "Repeatable read",
      ],
    },
    illustration: "isolation",
    videoQuery: "transaction isolation levels explained",
  },
  {
    id: "mvcc",
    topic: "db",
    difficulty: 3,
    title: "MVCC",
    summary:
      "Multi-Version Concurrency Control: a write creates a new version of a row instead of overwriting it, so readers never wait for writers.",
    points: [
      "Each transaction reads a snapshot: what was committed when it began",
      "Old versions are cleaned up later (VACUUM in Postgres)",
      "Used by Postgres, MySQL's InnoDB and Oracle",
    ],
    quiz: {
      question: "With MVCC, what does a reader see while a row is being updated?",
      options: [
        "The last committed version",
        "Nothing: it waits for the update",
        "An error, so it must retry",
        "The half-written new value",
      ],
    },
    illustration: "mvcc",
    videoQuery: "MVCC multi version concurrency control explained",
  },
  {
    id: "sharding",
    topic: "db",
    difficulty: 3,
    title: "Sharding & Replication",
    summary:
      "Two ways to grow a database past one machine. Replication copies the data; sharding splits it.",
    points: [
      "Replication: a primary takes writes, replicas serve reads and take over on failure",
      "Sharding: each server holds a slice of the rows, chosen by a shard key like user_id",
      "A bad shard key creates hot spots and slow cross shard queries",
    ],
    quiz: {
      question: "Replication copies data to more servers. What does it mainly improve?",
      options: [
        "Read capacity and surviving failures",
        "Write speed for every single row",
        "Less storage needed per server",
        "Schema flexibility",
      ],
    },
    illustration: "sharding",
    videoQuery: "database sharding vs replication",
  },
  // ---------- OOP & Design ----------
  {
    id: "class-object",
    topic: "oop",
    difficulty: 1,
    title: "Classes vs Objects",
    summary:
      "A class is a blueprint describing data and behaviour. An object is one real thing built from that blueprint.",
    points: [
      "One class, many objects: Dog is the class, Rex and Bella are objects",
      "Each object has its own field values (state) but shares the methods",
      "The constructor runs when an object is created and sets it up",
    ],
    quiz: {
      question: "If Dog is a class, what is new Dog(\"Rex\")?",
      options: [
        "An object (an instance of Dog)",
        "A new subclass named Rex",
        "An interface Dog implements",
        "A static method on Dog",
      ],
    },
    illustration: "classObject",
    videoQuery: "classes and objects explained OOP",
  },
  {
    id: "oop-pillars",
    topic: "oop",
    difficulty: 1,
    title: "The Four Pillars of OOP",
    summary:
      "Encapsulation, abstraction, inheritance and polymorphism: the four ideas object oriented code is built on.",
    points: [
      "Encapsulation hides internal state behind methods. Abstraction shows only what matters",
      "Inheritance reuses a parent class. Polymorphism lets one call behave differently per type",
      "Example: shape.area() works on a Circle or a Square without knowing which",
    ],
    quiz: {
      question: "Private fields, changed only through public methods. Which pillar is that?",
      options: [
        "Encapsulation",
        "Inheritance",
        "Polymorphism",
        "Abstraction",
      ],
    },
    illustration: "oopPillars",
    videoQuery: "four pillars of object oriented programming",
  },
  {
    id: "inheritance",
    topic: "oop",
    difficulty: 1,
    title: "Inheritance",
    summary:
      "A class can extend another and reuse its fields and methods. Dog extends Animal: every Dog is an Animal.",
    points: [
      "The subclass gets everything and can add or override methods",
      "Models an 'is a' relationship. Use it only when that is really true",
      "Deep hierarchies get fragile; prefer composition to share behaviour",
    ],
    quiz: {
      question: "Dog extends Animal. Which statement is true?",
      options: [
        "Every Dog is an Animal",
        "Every Animal is a Dog",
        "Dog can't add new methods",
        "Animal can call Dog's methods",
      ],
    },
    illustration: "inheritance",
    videoQuery: "inheritance OOP explained",
  },
  {
    id: "polymorphism",
    topic: "oop",
    difficulty: 1,
    title: "Polymorphism",
    summary:
      "One call, many behaviours. shape.area() runs a different method for a Circle than for a Square, chosen at runtime.",
    points: [
      "Subclasses override a method; the object's real type picks which runs",
      "Callers use the general type (Shape) and never check the exact one",
      "A new shape needs no change to the code that loops over shapes",
    ],
    quiz: {
      question: "shapes holds a Circle and a Square. What does shape.area() run for each?",
      options: [
        "Each object's own area method",
        "Shape's area method for both",
        "Circle's method for both",
        "Nothing without a type check",
      ],
    },
    illustration: "polymorphism",
    videoQuery: "polymorphism OOP explained",
  },
  {
    id: "static-instance",
    topic: "oop",
    difficulty: 1,
    title: "Static vs Instance Members",
    summary:
      "Instance fields belong to each object. Static fields belong to the class itself and are shared by every object.",
    points: [
      "Instance: dog.name is different for every dog",
      "Static: Dog.count is one value shared by all dogs",
      "Static methods can't use this, because there is no object",
    ],
    quiz: {
      question: "Every Dog object must share one counter. Which kind of field?",
      options: [
        "A static field",
        "An instance field",
        "A local variable",
        "A constructor parameter",
      ],
    },
    illustration: "staticInstance",
    videoQuery: "static vs instance variables explained",
  },
  {
    id: "interfaces",
    topic: "oop",
    difficulty: 2,
    title: "Interfaces & Abstract Classes",
    summary:
      "Both describe what a type can do without fixing how. An interface is a pure contract; an abstract class can also share code and state.",
    points: [
      "A class can implement many interfaces but usually extends only one class",
      "Abstract class: some methods written, some left for subclasses to fill in",
      "Code against the interface (PaymentMethod), not the class (CreditCard)",
    ],
    quiz: {
      question: "What can an abstract class hold that an interface can't?",
      options: [
        "Instance fields (state)",
        "Method signatures",
        "Public methods",
        "A name",
      ],
    },
    illustration: "interface",
    videoQuery: "interface vs abstract class explained",
  },
  {
    id: "composition",
    topic: "oop",
    difficulty: 2,
    title: "Composition over Inheritance",
    summary:
      "Build behavior by combining small objects (has-a) instead of deep class trees (is-a).",
    points: [
      "Inheritance couples you tightly to the parent class",
      "Composition lets you swap parts at runtime",
      "Example: a Duck has a FlyBehavior instead of extending FlyingBird",
    ],
    quiz: {
      question: "A Duck HAS a FlyBehavior instead of extending FlyingBird. Why is that better?",
      options: [
        "You can swap behaviour at runtime",
        "Method calls run a lot faster",
        "Ducks no longer need a class",
        "It prevents all runtime bugs",
      ],
    },
    illustration: "composition",
    videoQuery: "composition over inheritance explained",
  },
  {
    id: "strategy",
    topic: "oop",
    difficulty: 2,
    title: "Strategy Pattern",
    summary:
      "Put each interchangeable algorithm behind one interface, then pick one at runtime instead of growing a big if/else.",
    points: [
      "Checkout takes a ShippingStrategy: Standard, Express or Pickup",
      "A new option is a new class, with no edits to the old ones",
      "In JavaScript or Python, a strategy is often just a function you pass in",
    ],
    quiz: {
      question: "What does the strategy pattern replace?",
      options: [
        "A growing if/else of algorithms",
        "The constructor of every class",
        "Every interface in the program",
        "The need for unit tests",
      ],
    },
    illustration: "strategy",
    videoQuery: "strategy design pattern explained",
  },
  {
    id: "observer",
    topic: "oop",
    difficulty: 2,
    title: "Observer Pattern",
    summary:
      "A subject keeps a list of subscribers and notifies all of them when something changes.",
    points: [
      "Subject does not need to know what the observers do",
      "Seen in: event listeners, pub/sub, React state updates",
      "Watch out: forgetting to unsubscribe causes memory leaks",
    ],
    quiz: {
      question: "What common bug comes with the observer pattern?",
      options: [
        "Leaks from never unsubscribing",
        "Stack overflow from recursion",
        "SQL injection in event payloads",
        "Overflowing the listener list",
      ],
    },
    illustration: "observer",
    videoQuery: "observer design pattern explained",
  },
  {
    id: "factory",
    topic: "oop",
    difficulty: 2,
    title: "Factory Pattern",
    summary:
      "A factory creates objects for you, so callers ask for what they need without naming the exact class.",
    points: [
      "createShape('circle') returns a Circle, but the caller only knows Shape",
      "Adding a new type changes the factory, not every caller",
      "Related: Singleton guarantees one shared instance, like an app config",
    ],
    quiz: {
      question: "What does a factory hide from the code that calls it?",
      options: [
        "Which concrete class gets created",
        "The method's name",
        "Whether an object is returned",
        "The garbage collector",
      ],
    },
    illustration: "factory",
    videoQuery: "factory design pattern explained",
  },
  {
    id: "singleton",
    topic: "oop",
    difficulty: 2,
    title: "Singleton Pattern",
    summary:
      "Guarantees a class has exactly one instance, with one global way to get it. Think app config or a logger.",
    points: [
      "A private constructor plus a static getInstance() that creates it once",
      "Watch thread safety: two threads could both create it",
      "Often called an anti-pattern: hidden global state, hard to test",
    ],
    quiz: {
      question: "Why is the singleton pattern often criticised?",
      options: [
        "It is hidden global state, hard to test",
        "It creates far too many objects",
        "It only works in Python",
        "It can't have any methods",
      ],
    },
    illustration: "singleton",
    videoQuery: "singleton design pattern explained",
  },
  {
    id: "adapter",
    topic: "oop",
    difficulty: 2,
    title: "Adapter Pattern",
    summary:
      "Wraps an object with the wrong interface so it fits the one your code expects, like a travel plug adapter.",
    points: [
      "Your code calls pay(); the new library has makePayment(). The adapter translates",
      "Swap third-party libraries without touching your own code",
      "Related: a facade puts a simple front on a complicated subsystem",
    ],
    quiz: {
      question: "A library's method names don't match your interface. Which pattern fits?",
      options: [
        "Adapter",
        "Singleton",
        "Observer",
        "Factory",
      ],
    },
    illustration: "adapter",
    videoQuery: "adapter design pattern explained",
  },
  {
    id: "mvc",
    topic: "oop",
    difficulty: 2,
    title: "MVC",
    summary:
      "Model-View-Controller splits an app into data and rules (model), what you see (view) and input handling (controller).",
    points: [
      "Model: data and business rules, knows nothing about the screen",
      "View: draws the model. Controller: turns clicks into model changes",
      "Each part can change and be tested alone. Rails and Django use it",
    ],
    quiz: {
      question: "In MVC, where does a rule like 'a cart total can't be negative' belong?",
      options: [
        "The model",
        "The view",
        "The controller",
        "The CSS",
      ],
    },
    illustration: "mvc",
    videoQuery: "MVC model view controller explained",
  },
  {
    id: "solid",
    topic: "oop",
    difficulty: 3,
    title: "SOLID Principles",
    summary: "Five rules that keep object oriented code easy to change.",
    points: [
      "Each letter is a habit, not a law. Know one example per letter",
      "Common follow up: show how D makes code easy to unit test",
      "Goal: change one thing without breaking ten others",
    ],
    quiz: {
      question: "\"Depend on abstractions, not concrete classes.\" Which SOLID letter?",
      options: [
        "D: Dependency Inversion",
        "S: Single Responsibility",
        "L: Liskov Substitution",
        "I: Interface Segregation",
      ],
    },
    illustration: "solid",
    videoQuery: "SOLID principles explained",
  },
  {
    id: "dependency-injection",
    topic: "oop",
    difficulty: 3,
    title: "Dependency Injection",
    summary:
      "Instead of a class creating what it needs, those things are handed in from outside, usually through the constructor.",
    points: [
      "new OrderService(db, mailer) instead of building them inside",
      "Tests pass in fakes, like an in-memory db, without real systems",
      "It is SOLID's D in practice. Spring and Angular automate it",
    ],
    quiz: {
      question: "What is the biggest win of dependency injection?",
      options: [
        "You can pass in fakes when testing",
        "Classes no longer need constructors",
        "The program uses less memory",
        "Objects are created faster",
      ],
    },
    illustration: "di",
    videoQuery: "dependency injection explained",
  },
];

export function youtubeLink(card: Card): string {
  return (
    card.videoUrl ??
    `https://www.youtube.com/results?search_query=${encodeURIComponent(card.videoQuery)}`
  );
}
