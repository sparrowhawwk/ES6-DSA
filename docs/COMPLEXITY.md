# Time and Space Complexity Analysis

## Understanding Big-O Notation

Big-O notation describes the upper bound of time or space complexity as input size grows.

### Common Time Complexities (from fastest to slowest)

| Notation | Name | Example |
|----------|------|---------|
| O(1) | Constant | Array access, hash table lookup |
| O(log n) | Logarithmic | Binary search, balanced tree operations |
| O(n) | Linear | Linear search, array traversal |
| O(n log n) | Linearithmic | Merge sort, heap sort |
| O(n²) | Quadratic | Bubble sort, nested loops |
| O(2ⁿ) | Exponential | Recursive fibonacci (naive) |
| O(n!) | Factorial | Permutations |

### Growth Comparison

For n = 1000:
- O(1) = 1 operation
- O(log n) ≈ 10 operations
- O(n) = 1,000 operations
- O(n log n) ≈ 10,000 operations
- O(n²) = 1,000,000 operations
- O(2ⁿ) = more operations than atoms in universe!

## Data Structure Complexities

### Arrays & Lists

| Operation | Dynamic Array | Singly Linked List | Doubly Linked List |
|-----------|--------------|-------------------|-------------------|
| Access | O(1) | O(n) | O(n) |
| Search | O(n) | O(n) | O(n) |
| Insert (head) | O(n) | O(1) | O(1) |
| Insert (tail) | O(1) amortized | O(1) | O(1) |
| Insert (middle) | O(n) | O(n) | O(n) |
| Delete (head) | O(n) | O(1) | O(1) |
| Delete (tail) | O(1) | O(n) | O(1) ⭐ |
| Delete (middle) | O(n) | O(n) | O(n) |
| Space | O(n) | O(n) | O(n) extra for prev pointers |

### Stack & Queue

| Operation | Stack | Queue | Deque |
|-----------|-------|-------|-------|
| Push/Enqueue | O(1) | O(1) | O(1) |
| Pop/Dequeue | O(1) | O(1) | O(1) |
| Peek | O(1) | O(1) | O(1) |
| Space | O(n) | O(n) | O(n) |

### Trees

#### Binary Search Tree (Balanced vs Unbalanced)

| Operation | Balanced BST | Unbalanced BST (worst) |
|-----------|-------------|----------------------|
| Search | O(log n) ⭐ | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Min/Max | O(log n) | O(n) |
| Space | O(n) | O(n) |

#### Other Trees

| Data Structure | Insert | Delete | Search | Space |
|---------------|--------|--------|--------|-------|
| AVL Tree | O(log n) | O(log n) | O(log n) | O(n) |
| Heap | O(log n) | O(log n) | O(n) | O(n) |
| Trie | O(m) | O(m) | O(m) | O(ALPHABET × m × n) |

*m = word length, n = number of words*

### Hash Tables

| Operation | Average | Worst Case |
|-----------|---------|-----------|
| Insert | O(1) ⭐ | O(n) |
| Delete | O(1) ⭐ | O(n) |
| Search | O(1) ⭐ | O(n) |
| Space | O(n) | O(n) |

**Note:** Worst case occurs when all keys collide (same hash)

### Graphs

| Algorithm | Time | Space |
|-----------|------|-------|
| DFS | O(V + E) | O(V) |
| BFS | O(V + E) | O(V) |
| Adj List - Add Vertex | O(1) | - |
| Adj List - Add Edge | O(1) | - |
| Adj List - Remove Vertex | O(V + E) | - |
| Adj Matrix - Add Edge | O(1) | - |
| Adj Matrix - Check Edge | O(1) ⭐ | - |
| Space (Adj List) | - | O(V + E) |
| Space (Adj Matrix) | - | O(V²) |

*V = vertices, E = edges*

### Advanced Structures

| Data Structure | Find | Union | Space |
|---------------|------|-------|-------|
| Disjoint Set | O(α(n)) ≈ O(1) | O(α(n)) ≈ O(1) | O(n) |

*α(n) = inverse Ackermann function (grows extremely slowly)*

| Data Structure | Build | Query | Update | Space |
|---------------|-------|-------|--------|-------|
| Segment Tree | O(n) | O(log n) | O(log n) | O(n) |

## When to Use What?

### Need Fast Random Access?
→ **Dynamic Array** (O(1) access)

### Frequent Insertions/Deletions at Ends?
→ **Linked List** or **Deque** (O(1) operations)

### Need LIFO (Last In First Out)?
→ **Stack** (function calls, undo/redo, backtracking)

### Need FIFO (First In First Out)?
→ **Queue** (task scheduling, BFS)

### Need Priority-Based Processing?
→ **Priority Queue / Heap** (Dijkstra's, task scheduling)

### Need Fast Lookups by Key?
→ **Hash Map** (O(1) average case)

### Need Sorted Data?
→ **BST or AVL Tree** (O(log n) operations, sorted traversal)

### Need Prefix/Autocomplete?
→ **Trie** (word searches, IP routing)

### Need Graph Representation?
→ **Adjacency List** (sparse graphs)  
→ **Adjacency Matrix** (dense graphs, fast edge checks)

### Need Range Queries?
→ **Segment Tree** (sum/min/max over range)

### Need Set Operations/Disjoint Sets?
→ **Disjoint Set** (connected components, cycle detection)

## Amortized Analysis

Some operations have different **worst-case** vs **amortized** complexity:

### Dynamic Array Insertion
- **Worst case:** O(n) when resizing
- **Amortized:** O(1) - resizing happens rarely

**How?** Resizing doubles capacity, so n insertions cause log(n) resizes:
- Total cost = n + (2 + 4 + 8 + ... + n) = n + (2n - 2) = 3n - 2 = O(n)
- Cost per insertion = O(n) / n = O(1) amortized

## Space-Time Tradeoffs

Often you can trade space for time or vice versa:

| Problem | Time-Optimized | Space-Optimized |
|---------|---------------|----------------|
| Check duplicates | Hash Set: O(n) time, O(n) space | Sorting: O(n log n) time, O(1) space |
| Fibonacci | Memoization: O(n) time, O(n) space | Iteration: O(n) time, O(1) space |
| Graph storage | Adj Matrix: O(1) edge check, O(V²) space | Adj List: O(E) edge check, O(V+E) space |

## Practice Tips

1. **Always ask about constraints:** n < 100? Use O(n²). n < 10⁶? Need O(n) or O(n log n).

2. **Identify the bottleneck:** Focus optimization on the slowest operation.

3. **Consider real-world usage:** Theoretical O(log n) might be slower than O(n) for small n.

4. **Don't over-optimize:** O(n) is often good enough. Profile before optimizing!
