import { test, expect, describe } from 'bun:test';
import Graph from '../src/graph/Graph.js';
import { dfs, bfs, findPath, hasCycle } from '../src/graph/GraphTraversal.js';

describe('Graph', () => {
    test('should create empty graph', () => {
        const graph = new Graph();
        expect(graph.isEmpty()).toBe(true);
    });

    test('should add vertices and edges', () => {
        const graph = new Graph();
        graph.addVertex('A');
        graph.addVertex('B');
        graph.addEdge('A', 'B');

        expect(graph.vertexCount()).toBe(2);
        expect(graph.hasEdge('A', 'B')).toBe(true);
        expect(graph.hasEdge('B', 'A')).toBe(true); // Undirected
    });

    test('should handle directed graph', () => {
        const graph = new Graph(true);
        graph.addVertex('A');
        graph.addVertex('B');
        graph.addEdge('A', 'B');

        expect(graph.hasEdge('A', 'B')).toBe(true);
        expect(graph.hasEdge('B', 'A')).toBe(false); // Directed
    });

    test('should get neighbors', () => {
        const graph = new Graph();
        graph.addEdge('A', 'B');
        graph.addEdge('A', 'C');

        const neighbors = graph.getNeighbors('A');
        expect(neighbors).toContain('B');
        expect(neighbors).toContain('C');
    });

    test('should perform DFS', () => {
        const graph = new Graph();
        graph.addEdge('A', 'B');
        graph.addEdge('A', 'C');
        graph.addEdge('B', 'D');
        graph.addEdge('C', 'E');

        const result = dfs(graph, 'A');
        expect(result).toContain('A');
        expect(result).toContain('B');
        expect(result).toContain('C');
        expect(result.length).toBe(5);
    });

    test('should perform BFS', () => {
        const graph = new Graph();
        graph.addEdge('A', 'B');
        graph.addEdge('A', 'C');
        graph.addEdge('B', 'D');
        graph.addEdge('C', 'E');

        const result = bfs(graph, 'A');
        expect(result[0]).toBe('A');
        expect(result.length).toBe(5);
    });

    test('should find path', () => {
        const graph = new Graph();
        graph.addEdge('A', 'B');
        graph.addEdge('B', 'C');
        graph.addEdge('C', 'D');

        const path = findPath(graph, 'A', 'D');
        expect(path).toBeTruthy();
        expect(path[0]).toBe('A');
        expect(path[path.length - 1]).toBe('D');
    });

    test('should detect cycle', () => {
        const graph = new Graph();
        graph.addEdge('A', 'B');
        graph.addEdge('B', 'C');
        graph.addEdge('C', 'A'); // Creates cycle

        expect(hasCycle(graph)).toBe(true);
    });
});
