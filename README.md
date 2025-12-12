# Data Structures Learning Project 🚀

A comprehensive, hands-on learning project for mastering **Data Structures** using modern **ECMAScript** and **Bun.js** runtime. This project provides clean implementations, detailed explanations, practical examples, and tests for each data structure.

## 🎯 Learning Objectives

- Understand the internals of fundamental data structures
- Analyze time and space complexity
- Implement data structures from scratch
- Practice problem-solving with different structures
- Learn when to use which data structure

## 📚 Table of Contents

### Linear Data Structures
1. **[Dynamic Array](src/array/DynamicArray.js)** - Auto-resizing array implementation
2. **[Singly Linked List](src/linked-list/SinglyLinkedList.js)** - Basic linked list with forward pointers
3. **[Doubly Linked List](src/linked-list/DoublyLinkedList.js)** - Bidirectional linked list
4. **[Stack](src/stack/Stack.js)** - LIFO data structure
5. **[Queue](src/queue/Queue.js)** - FIFO data structure
6. **[Priority Queue](src/queue/PriorityQueue.js)** - Heap-based priority queue

### Tree Data Structures
7. **[Binary Tree](src/tree/BinaryTree.js)** - Basic binary tree with traversals
8. **[Binary Search Tree](src/tree/BinarySearchTree.js)** - Ordered binary tree
9. **[AVL Tree](src/tree/AVLTree.js)** - Self-balancing BST
10. **[Heap](src/tree/Heap.js)** - Min/Max heap implementation
11. **[Trie](src/tree/Trie.js)** - Prefix tree for strings

### Graph Data Structures
12. **[Graph](src/graph/Graph.js)** - Adjacency list/matrix representation
13. **[Graph Traversal](src/graph/GraphTraversal.js)** - DFS and BFS algorithms

### Hash-Based Structures
14. **[Hash Map](src/hash/HashMap.js)** - Custom hash table with collision handling
15. **[Hash Set](src/hash/HashSet.js)** - Set implementation using hash table

### Advanced Structures
16. **[Disjoint Set](src/advanced/DisjointSet.js)** - Union-Find data structure
17. **[Segment Tree](src/advanced/SegmentTree.js)** - Range query data structure

## 🚀 Quick Start

### Prerequisites
- [Bun.js](https://bun.sh/) installed on your system

### Installation
```bash
# Clone or navigate to this directory
cd "Data Structure"

# Install dependencies (if any)
bun install
```

### Running Tests
```bash
# Run all tests
bun test

# Run specific test file
bun test tests/LinkedList.test.js

# Watch mode for continuous testing
bun test --watch
```

### Using the Data Structures
```javascript
// Example: Using a Stack
import Stack from './src/stack/Stack.js';

const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.pop()); // 30
console.log(stack.peek()); // 20
```

### Available Examples

The project includes extensive examples demonstrating practical applications:

#### [basic-usage.js](examples/basic-usage.js)
Introduction to all data structures with simple use cases

#### [graph-algorithms.js](examples/graph-algorithms.js)
- Find all paths between nodes
- Connected components (friend groups)
- Cycle detection (course prerequisites)
- Topological sort (task scheduling)
- Shortest path
- Weighted graphs

#### [heap-problems.js](examples/heap-problems.js)
- Find top K elements
- K closest points
- Merge K sorted arrays
- Running median from stream
- Task scheduler with priority

#### [trie-applications.js](examples/trie-applications.js)
- Autocomplete system
- Spell checker
- Word break problem
- Phone directory
- IP routing

#### [real-world-scenarios.js](examples/real-world-scenarios.js)
- Browser history
- LRU cache
- Task queue system
- Shopping cart
- Undo/Redo manager
- Event logger

#### [algorithms.js](examples/algorithms.js)
- Two Sum
- Valid anagram
- Linked list cycle detection
- Group anagrams
- Sliding window maximum
- Longest consecutive sequence

**Run any example:**
```bash
bun run examples/graph-algorithms.js
bun run examples/heap-problems.js
bun run examples/algorithms.js
```

## 📖 Recommended Learning Path

### Beginner (Start Here)
1. **Arrays** → Understanding dynamic resizing and amortized analysis
2. **Linked Lists** → Master pointer manipulation
3. **Stacks & Queues** → Learn LIFO and FIFO patterns
4. **Hash Maps** → Understand hashing and collision resolution

### Intermediate
5. **Binary Trees** → Tree traversals and recursion
6. **Binary Search Trees** → Ordered data and search optimization
7. **Heaps** → Priority-based operations
8. **Graphs** → DFS and BFS traversal

### Advanced
9. **AVL Trees** → Self-balancing techniques
10. **Tries** → String algorithms and prefix matching
11. **Disjoint Sets** → Union-Find with optimizations
12. **Segment Trees** → Range queries and updates

## 📊 Complexity Quick Reference

| Data Structure | Access | Search | Insertion | Deletion | Space |
|---------------|---------|---------|-----------|----------|-------|
| Array | O(1) | O(n) | O(n) | O(n) | O(n) |
| Linked List | O(n) | O(n) | O(1)* | O(1)* | O(n) |
| Stack | O(n) | O(n) | O(1) | O(1) | O(n) |
| Queue | O(n) | O(n) | O(1) | O(1) | O(n) |
| Hash Map | - | O(1)† | O(1)† | O(1)† | O(n) |
| BST | O(log n)‡ | O(log n)‡ | O(log n)‡ | O(log n)‡ | O(n) |
| AVL Tree | O(log n) | O(log n) | O(log n) | O(log n) | O(n) |
| Heap | - | O(n) | O(log n) | O(log n) | O(n) |
| Trie | - | O(m) | O(m) | O(m) | O(n×m) |
| Graph (Adj List) | - | O(V+E) | O(1) | O(V+E) | O(V+E) |

*\* When you have a reference to the node*  
*† Average case, O(n) worst case*  
*‡ Balanced tree, O(n) worst case*  
*m = string length, V = vertices, E = edges*

## 📁 Project Structure

```
Data Structure/
├── src/
│   ├── array/
│   │   └── DynamicArray.js
│   ├── linked-list/
│   │   ├── SinglyLinkedList.js
│   │   └── DoublyLinkedList.js
│   ├── stack/
│   │   └── Stack.js
│   ├── queue/
│   │   ├── Queue.js
│   │   └── PriorityQueue.js
│   ├── tree/
│   │   ├── BinaryTree.js
│   │   ├── BinarySearchTree.js
│   │   ├── AVLTree.js
│   │   ├── Heap.js
│   │   └── Trie.js
│   ├── graph/
│   │   ├── Graph.js
│   │   └── GraphTraversal.js
│   ├── hash/
│   │   ├── HashMap.js
│   │   └── HashSet.js
│   └── advanced/
│       ├── DisjointSet.js
│       └── SegmentTree.js
├── tests/
│   └── [corresponding test files]
├── examples/
│   └── [usage examples]
├── docs/
│   ├── COMPLEXITY.md
│   └── LEARNING_PATH.md
└── README.md
```

## 🎓 Learning Resources

- **[Complexity Analysis Guide](docs/COMPLEXITY.md)** - Deep dive into Big-O notation
- **[Detailed Learning Path](docs/LEARNING_PATH.md)** - Step-by-step guide with practice problems

## 💡 Tips for Learning

1. **Implement before you peek** - Try coding each structure yourself first
2. **Visualize** - Draw diagrams to understand pointer movements
3. **Test edge cases** - Empty structures, single elements, large datasets
4. **Compare complexities** - Understand trade-offs between different approaches
5. **Solve problems** - Apply each structure to real coding challenges

## 🤝 Contributing

This is a personal learning project, but feel free to:
- Add more data structures
- Improve implementations
- Add more test cases
- Enhance documentation

## 📝 License

MIT License - Feel free to use this for your own learning!

---

**Happy Learning! 🎉** Start with the recommended path and work your way through each data structure. Don't rush - understanding the fundamentals deeply is more valuable than speed.
