/**
 * Advanced Graph Algorithms Examples
 * Demonstrates practical graph problems and solutions
 */

import Graph from '../src/graph/Graph.js';
import GraphTraversal from '../src/graph/GraphTraversal.js';

console.log('=== Advanced Graph Examples ===\n');

// ==================== Example 1: Find All Paths ====================
console.log('1. Find All Paths Between Two Cities');
console.log('-------------------------------------');

const cityMap = new Graph();
cityMap.addEdge('NYC', 'Boston');
cityMap.addEdge('NYC', 'Philadelphia');
cityMap.addEdge('Boston', 'Portland');
cityMap.addEdge('Philadelphia', 'Washington DC');
cityMap.addEdge('Washington DC', 'Richmond');
cityMap.addEdge('Boston', 'Washington DC');

const traversal = new GraphTraversal(cityMap);
const allPaths = traversal.findAllPaths('NYC', 'Richmond');

console.log('All routes from NYC to Richmond:');
allPaths.forEach((path, i) => {
    console.log(`  Route ${i + 1}: ${path.join(' → ')}`);
});
console.log();

// ==================== Example 2: Connected Components ====================
console.log('2. Find Friend Groups (Connected Components)');
console.log('---------------------------------------------');

const socialNetwork = new Graph();
// Group 1
socialNetwork.addEdge('Alice', 'Bob');
socialNetwork.addEdge('Bob', 'Charlie');

// Group 2
socialNetwork.addEdge('David', 'Eve');
socialNetwork.addEdge('Eve', 'Frank');

// Group 3 (isolated)
socialNetwork.addVertex('Zara');

const components = new GraphTraversal(socialNetwork).connectedComponents();
console.log(`Found ${components.length} friend groups:`);
components.forEach((group, i) => {
    console.log(`  Group ${i + 1}: ${group.join(', ')}`);
});
console.log();

// ==================== Example 3: Cycle Detection ====================
console.log('3. Course Prerequisites - Detect Circular Dependencies');
console.log('-------------------------------------------------------');

function canFinishCourses(numCourses, prerequisites) {
    const graph = new Graph(true); // Directed

    // Add all courses
    for (let i = 0; i < numCourses; i++) {
        graph.addVertex(i);
    }

    // Add prerequisites
    for (const [course, prereq] of prerequisites) {
        graph.addEdge(prereq, course);
    }

    // If there's a cycle, can't finish all courses
    const traversal = new GraphTraversal(graph);
    return !traversal.hasCycleDirected();
}

const courses1 = [[1, 0], [2, 1], [3, 2]]; // 0→1→2→3 (linear, no cycle)
const courses2 = [[1, 0], [0, 1]]; // 0→1→0 (cycle!)

console.log('Prerequisites: [[1,0], [2,1], [3,2]]');
console.log(`Can finish all courses? ${canFinishCourses(4, courses1) ? 'Yes ✓' : 'No ✗'}`);
console.log('\nPrerequisites: [[1,0], [0,1]]');
console.log(`Can finish all courses? ${canFinishCourses(2, courses2) ? 'Yes ✓' : 'No ✗'}`);
console.log();

// ==================== Example 4: Topological Sort ====================
console.log('4. Task Scheduling with Dependencies');
console.log('------------------------------------');

const taskGraph = new Graph(true); // Directed
taskGraph.addEdge('Buy ingredients', 'Prepare dough');
taskGraph.addEdge('Prepare dough', 'Add toppings');
taskGraph.addEdge('Add toppings', 'Bake pizza');
taskGraph.addEdge('Bake pizza', 'Serve');
taskGraph.addEdge('Buy ingredients', 'Preheat oven');
taskGraph.addEdge('Preheat oven', 'Bake pizza');

const taskOrder = new GraphTraversal(taskGraph).topologicalSort();
console.log('Task execution order:');
taskOrder.forEach((task, i) => {
    console.log(`  ${i + 1}. ${task}`);
});
console.log();

// ==================== Example 5: Shortest Path (BFS) ====================
console.log('5. Shortest Path in Social Network');
console.log('----------------------------------');

const network = new Graph();
network.addEdge('Alice', 'Bob');
network.addEdge('Alice', 'Charlie');
network.addEdge('Bob', 'David');
network.addEdge('Charlie', 'Eve');
network.addEdge('David', 'Frank');
network.addEdge('Eve', 'Frank');

const path = new GraphTraversal(network).findPath('Alice', 'Frank');
console.log(`Shortest connection from Alice to Frank:`);
console.log(`  ${path.join(' → ')}`);
console.log(`  Degrees of separation: ${path.length - 1}`);
console.log();

// ==================== Example 6: Weighted Graph - Minimum Spanning Tree Prep ====================
console.log('6. Weighted Graph - Network Cost');
console.log('--------------------------------');

const network2 = new Graph(false);
network2.addEdge('A', 'B', 4);
network2.addEdge('A', 'C', 2);
network2.addEdge('B', 'C', 1);
network2.addEdge('B', 'D', 5);
network2.addEdge('C', 'D', 8);
network2.addEdge('C', 'E', 10);
network2.addEdge('D', 'E', 2);

console.log('Network edges with costs:');
for (const vertex of network2.getVertices()) {
    const edges = network2.getEdges(vertex);
    edges.forEach(edge => {
        if (vertex < edge.vertex) { // Avoid duplicate edges in undirected graph
            console.log(`  ${vertex} ↔ ${edge.vertex}: cost ${edge.weight}`);
        }
    });
}
console.log();

// ==================== Example 7: Graph Connectivity Check ====================
console.log('7. Check if Network is Fully Connected');
console.log('--------------------------------------');

const connectedGraph = new Graph();
connectedGraph.addEdge('A', 'B');
connectedGraph.addEdge('B', 'C');
connectedGraph.addEdge('C', 'D');

const disconnectedGraph = new Graph();
disconnectedGraph.addEdge('A', 'B');
disconnectedGraph.addEdge('C', 'D'); // Separate component

console.log('Graph 1: A-B-C-D (linear)');
console.log(`Is connected? ${new GraphTraversal(connectedGraph).isConnected() ? 'Yes ✓' : 'No ✗'}`);

console.log('\nGraph 2: A-B and C-D (separate)');
console.log(`Is connected? ${new GraphTraversal(disconnectedGraph).isConnected() ? 'Yes ✓' : 'No ✗'}`);
console.log();

console.log('=== Advanced Graph Examples Complete! ===');
