# Data Structures Learning Path

A structured guide to learning data structures from beginner to advanced level.

## 🎯 Learning Approach

1. **Understand the concept** - Why does this structure exist?
2. **Implement from scratch** - Don't just use built-in structures
3. **Analyze complexity** - Understand time/space trade-offs
4. **Solve problems** - Apply to real coding challenges
5. **Compare alternatives** - When to use this vs that?

## 📚 Recommended Learning Order

### Level 1: Foundations (Week 1-2)

#### 1. Arrays & Dynamic Arrays
**Files:** `src/array/DynamicArray.js`

**Key Concepts:**
- Contiguous memory
- Random access O(1)
- Resizing strategy (amortized analysis)

**Practice Problems:**
- Two Sum
- Remove duplicates from sorted array
- Rotate array
- Maximum subarray (Kadane's algorithm)

**Common Pitfalls:**
- Forgetting index bounds
- Not handling edge cases (empty array)
- Confusing 0-indexed vs 1-indexed

---

#### 2. Linked Lists
**Files:** `src/linked-list/SinglyLinkedList.js`, `DoublyLinkedList.js`

**Key Concepts:**
- Nodes and pointers
- No random access (must traverse)
- Efficient insertion/deletion at known positions

**Practice Problems:**
- Reverse linked list
- Detect cycle (Floyd's algorithm)
- Merge two sorted lists
- Find middle element (fast/slow pointers)
- Remove Nth node from end

**Common Pitfalls:**
- Losing references (memory leaks in some languages)
- Not handling head/tail cases
- Infinite loops with incorrect pointer updates

**When to use:**
- ✓ Frequent insertions/deletions
- ✗ Need random access
- ✗ Memory overhead concerns (extra pointers)

---

#### 3. Stacks
**Files:** `src/stack/Stack.js`

**Key Concepts:**
- LIFO (Last In First Out)
- Push, Pop, Peek operations
- Can use array or linked list

**Practice Problems:**
- Valid parentheses
- Evaluate postfix expression
- Min stack (get minimum in O(1))
- Implement queue using stacks
- Daily temperatures

**Real-world uses:**
- Function call stack
- Undo/Redo functionality
- Browser back button
- Expression evaluation

---

#### 4. Queues
**Files:** `src/queue/Queue.js`, `PriorityQueue.js`

**Key Concepts:**
- FIFO (First In First Out)
- Enqueue, Dequeue operations
- Circular queue optimization
- Priority queue (uses heap)

**Practice Problems:**
- Implement stack using queues
- Design circular queue
- Sliding window maximum
- Task scheduler

**Real-world uses:**
- Task scheduling
- Breadth-first search
- CPU scheduling
- Printer queue

---

### Level 2: Trees (Week 3-4)

#### 5. Binary Trees
**Files:** `src/tree/BinaryTree.js`

**Key Concepts:**
- Tree terminology (root, leaf, height, depth)
- Traversals: inorder, preorder, postorder, level-order
- Recursive thinking

**Practice Problems:**
- Maximum depth of binary tree
- Invert binary tree
- Check if tree is balanced
- Level order traversal
- Lowest common ancestor

**Common Patterns:**
- Recursion for traversal
- Queue for level-order traversal
- DFS vs BFS

---

#### 6. Binary Search Trees (BST)
**Files:** `src/tree/BinarySearchTree.js`

**Key Concepts:**
- BST property: left < root < right
- O(log n) operations in balanced trees
- Inorder traversal gives sorted order
- Deletion cases: 0, 1, or 2 children

**Practice Problems:**
- Validate BST
- Kth smallest element
- Convert sorted array to BST
- BST iterator
- Delete node in BST

**Common Pitfalls:**
- Not maintaining BST property
- Handling edge cases in deletion
- Confusing BST with general binary tree

**When to use:**
- ✓ Need sorted data
- ✓ Frequent searches
- ✗ Data is already sorted (use array)
- ✗ Need guaranteed O(log n) (use AVL/Red-Black)

---

#### 7. Heaps
**Files:** `src/tree/Heap.js`

**Key Concepts:**
- Min heap / Max heap property
- Array-based representation
- Heapify operations
- Priority queue implementation

**Practice Problems:**
- Kth largest element
- Merge K sorted lists
- Find median from data stream
- Top K frequent elements

**Real-world uses:**
- Priority queues
- Heap sort
- Dijkstra's algorithm
- Event scheduling

---

#### 8. Tries
**Files:** `src/tree/Trie.js`

**Key Concepts:**
- Prefix tree structure
- Character-by-character storage
- Space-time tradeoff
- Autocomplete applications

**Practice Problems:**
- Implement trie (insert, search, startsWith)
- Word search II
- Longest word in dictionary
- Design add and search words data structure

**Real-world uses:**
- Autocomplete
- Spell checker
- IP routing
- Dictionary implementation

---

### Level 3: Graphs & Hashing (Week 5-6)

#### 9. Hash Tables
**Files:** `src/hash/HashMap.js`, `HashSet.js`

**Key Concepts:**
- Hash function design
- Collision resolution (chaining, open addressing)
- Load factor and resizing
- Average O(1) operations

**Practice Problems:**
- Two sum (using hash map)
- Group anagrams
- Longest consecutive sequence
- Subarray sum equals K

**Common Pitfalls:**
- Not handling collisions
- Poor hash function (many collisions)
- Not resizing (performance degradation)

---

#### 10. Graphs
**Files:** `src/graph/Graph.js`, `GraphTraversal.js`

**Key Concepts:**
- Vertices and edges
- Directed vs undirected
- Weighted vs unweighted
- Adjacency list vs matrix
- DFS and BFS

**Practice Problems:**
- Number of islands
- Clone graph
- Course schedule (topological sort)
- Word ladder
- Network delay time

**DFS vs BFS:**
- **DFS:** Stack (recursion), goes deep, finds paths
- **BFS:** Queue, goes wide, finds shortest path

**Real-world uses:**
- Social networks
- Maps and navigation
- Web crawling
- Dependency resolution

---

### Level 4: Advanced (Week 7-8)

#### 11. AVL Trees
**Files:** `src/tree/AVLTree.js`

**Key Concepts:**
- Self-balancing BST
- Balance factor
- Rotations (LL, RR, LR, RL)
- Guaranteed O(log n)

**When to learn:** After mastering BST

---

#### 12. Disjoint Set (Union-Find)
**Files:** `src/advanced/DisjointSet.js`

**Key Concepts:**
- Path compression
- Union by rank
- Near O(1) operations
- Detecting connected components

**Practice Problems:**
- Number of connected components
- Redundant connection
- Accounts merge
- Smallest string with swaps

**Real-world uses:**
- Kruskal's MST algorithm
- Network connectivity
- Image processing
- Social network clustering

---

#### 13. Segment Tree
**Files:** `src/advanced/SegmentTree.js`

**Key Concepts:**
- Range queries (sum, min, max)
- Lazy propagation
- Tree representation of ranges
- O(log n) query and update

**Practice Problems:**
- Range sum query (mutable)
- Range minimum query
- Count of range sum
- My calendar II

**When to use:**
- ✓ Frequent range queries
- ✓ Updates needed
- ✗ Static data (use prefix sum instead)

---

## 🎓 Study Tips

### 1. Implement Everything From Scratch
Don't just read - code! Type out every line yourself.

### 2. Understand WHY, Not Just HOW
- Why linked list over array here?
- Why is this O(log n) not O(n)?

### 3. Draw Pictures
Visualize data structures on paper or whiteboard.

### 4. Test Edge Cases
- Empty structure
- Single element
- Two elements (odd/even patterns)
- Large input

### 5. Time Yourself
Aim to implement from memory within time limits.

### 6. Compare with Others
Review different implementations on GitHub/LeetCode.

### 7. Teach Someone Else
Best way to solidify understanding.

## 📊 Progress Checklist

Track your progress:

```
Foundations:
[ ] Dynamic Array
[ ] Singly Linked List
[ ] Doubly Linked List
[ ] Stack
[ ] Queue & Deque
[ ] Priority Queue

Trees:
[ ] Binary Tree
[ ] Binary Search Tree
[ ] AVL Tree
[ ] Heap
[ ] Trie

Graphs & Hash:
[ ] Hash Map
[ ] Hash Set  
[ ] Graph (Adjacency List)
[ ] Graph (Adjacency Matrix)
[ ] DFS
[ ] BFS

Advanced:
[ ] Disjoint Set
[ ] Segment Tree
```

## 🔥 Practice Resources

### Coding Platforms
- **LeetCode** - Best for DS&A practice (sort by data structure tag)
- **HackerRank** - Good tutorials + problems
- **CodeForces** - Competitive programming
- **AlgoExpert** - Structured learning path (paid)

### Visual Tools
- **VisuAlgo** - Visualize algorithms and data structures
- **Algorithm Visualizer** - Interactive animations

### Books
- "Introduction to Algorithms" (CLRS) - Comprehensive reference
- "Grokking Algorithms" - Beginner-friendly with illustrations
- "The Algorithm Design Manual" - Practical approach

## ⏱️ Estimated Timeline

**Beginner:** 6-8 weeks (2-3 hours/day)
- Week 1-2: Arrays, Lists, Stacks, Queues
- Week 3-4: Trees (Binary Tree, BST, Heap)
- Week 5-6: Graphs, Hash Tables
- Week 7-8: Advanced + Review

**Intermediate (with programming background):** 4-6 weeks

**Quick Review (already learned before):** 2-3 weeks

## 💡 Remember

> "Understanding data structures is like learning to play chess. You need to know the moves (operations), understand when to use each piece (structure), and practice through games (problems)."

**Don't rush!** Deep understanding > Speed

Good luck with your learning journey! 🚀
