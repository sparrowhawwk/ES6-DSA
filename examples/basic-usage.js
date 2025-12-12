/**
 * Example Usage of Data Structures
 * 
 * This file demonstrates practical usage of various data structures
 */

// Import data structures
import Stack, { isBalanced, evaluatePostfix } from '../src/stack/Stack.js';
import Queue from '../src/queue/Queue.js';
import PriorityQueue from '../src/queue/PriorityQueue.js';
import BinarySearchTree from '../src/tree/BinarySearchTree.js';
import Trie from '../src/tree/Trie.js';
import Graph from '../src/graph/Graph.js';
import { dfs, bfs } from '../src/graph/GraphTraversal.js';
import HashMap from '../src/hash/HashMap.js';
import HashSet from '../src/hash/HashSet.js';

console.log('=== Data Structures Examples ===\n');

// ==================== Stack Example ====================
console.log('1. Stack - Balanced Parentheses Check');
console.log('--------------------------------------');
const expressions = [
    '()',
    '(())',
    '({[]})',
    '({[})',
    '((())'
];

expressions.forEach(expr => {
    console.log(`"${expr}" is ${isBalanced(expr) ? 'balanced ✓' : 'unbalanced ✗'}`);
});

console.log('\n2. Stack - Postfix Expression Evaluation');
console.log('---------------------------------------');
const postfix = '5 3 + 8 2 - *';
console.log(`Expression: ${postfix}`);
console.log(`Result: ${evaluatePostfix(postfix)}`);
console.log(`Explanation: (5 + 3) * (8 - 2) = 8 * 6 = 48\n`);

// ==================== Priority Queue Example ====================
console.log('3. Priority Queue - Task Scheduler');
console.log('----------------------------------');
const taskQueue = new PriorityQueue();

taskQueue.insert('Low priority task', 10);
taskQueue.insert('High priority task', 1);
taskQueue.insert('Medium priority task', 5);
taskQueue.insert('Critical task', 0);

console.log('Tasks in order of execution:');
while (!taskQueue.isEmpty()) {
    const task = taskQueue.dequeue();
    console.log(`- ${task}`);
}
console.log();

// ==================== Binary Search Tree Example ====================
console.log('4. Binary Search Tree - Leaderboard');
console.log('-----------------------------------');
const leaderboard = new BinarySearchTree();

// Insert scores
[85, 92, 78, 95, 88, 73, 90].forEach(score => leaderboard.insert(score));

console.log('Sorted scores (inorder):', leaderboard.inorder());
console.log('Top score:', leaderboard.findMax());
console.log('Lowest score:', leaderboard.findMin());
console.log('Is 88 on leaderboard?', leaderboard.search(88));
console.log();

// ==================== Trie Example ====================
console.log('5. Trie - Autocomplete System');
console.log('-----------------------------');
const dictionary = new Trie();

// Add words
const words = ['apple', 'app', 'application', 'apply', 'banana', 'band', 'bandana'];
words.forEach(word => dictionary.insert(word));

console.log('All words:', dictionary.getAllWords());
console.log('Words starting with "app":', dictionary.getWordsWithPrefix('app'));
console.log('Words starting with "ban":', dictionary.getWordsWithPrefix('ban'));
console.log('Autocomplete "ap":', dictionary.autocomplete('ap', 3));
console.log();

// ==================== Graph Example ====================
console.log('6. Graph - Social Network');
console.log('-------------------------');
const socialNetwork = new Graph();

// Add friendships
socialNetwork.addEdge('Alice', 'Bob');
socialNetwork.addEdge('Alice', 'Charlie');
socialNetwork.addEdge('Bob', 'David');
socialNetwork.addEdge('Charlie', 'Eve');
socialNetwork.addEdge('David', 'Eve');

console.log('DFS from Alice:', dfs(socialNetwork, 'Alice'));
console.log('BFS from Alice:', bfs(socialNetwork, 'Alice'));
console.log("Alice's friends:", socialNetwork.getNeighbors('Alice'));
console.log();

// ==================== HashMap Example ====================
console.log('7. HashMap - Word Frequency Counter');
console.log('----------------------------------');
const text = 'the quick brown fox jumps over the lazy dog the fox';
const words2 = text.split(' ');
const frequency = new HashMap();

words2.forEach(word => {
    const count = frequency.get(word) || 0;
    frequency.set(word, count + 1);
});

console.log('Word frequencies:');
for (const [word, count] of frequency) {
    console.log(`  "${word}": ${count}`);
}
console.log();

// ==================== HashSet Example ====================
console.log('8. HashSet - Remove Duplicates');
console.log('------------------------------');
const numbers = [1, 2, 3, 2, 4, 1, 5, 3, 6];
const uniqueNumbers = HashSet.fromArray(numbers);

console.log('Original:', numbers);
console.log('Unique:', uniqueNumbers.toArray());
console.log();

// Set operations
console.log('9. HashSet - Set Operations');
console.log('---------------------------');
const setA = HashSet.fromArray([1, 2, 3, 4, 5]);
const setB = HashSet.fromArray([4, 5, 6, 7, 8]);

console.log('Set A:', setA.toArray());
console.log('Set B:', setB.toArray());
console.log('Union:', setA.union(setB).toArray());
console.log('Intersection:', setA.intersection(setB).toArray());
console.log('Difference (A - B):', setA.difference(setB).toArray());
console.log('Symmetric Difference:', setA.symmetricDifference(setB).toArray());
console.log();

console.log('=== Examples Complete! ===');
