/**
 * Graph Traversal Algorithms
 * 
 * Implementations of Depth-First Search (DFS) and Breadth-First Search (BFS)
 * for graph traversal and various graph algorithms.
 */

export class GraphTraversal {
    constructor(graph) {
        this.graph = graph;
    }

    /**
     * Depth-First Search (DFS) - Recursive
     * Time: O(V + E), Space: O(V)
     */
    dfs(startVertex, visited = new Set(), result = []) {
        if (!this.graph.adjacencyList.has(startVertex)) {
            return result;
        }

        visited.add(startVertex);
        result.push(startVertex);

        const neighbors = this.graph.getNeighbors(startVertex);

        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                this.dfs(neighbor, visited, result);
            }
        }

        return result;
    }

    /**
     * Depth-First Search (DFS) - Iterative
     * Time: O(V + E), Space: O(V)
     */
    dfsIterative(startVertex) {
        if (!this.graph.adjacencyList.has(startVertex)) {
            return [];
        }

        const visited = new Set();
        const stack = [startVertex];
        const result = [];

        while (stack.length > 0) {
            const vertex = stack.pop();

            if (!visited.has(vertex)) {
                visited.add(vertex);
                result.push(vertex);

                const neighbors = this.graph.getNeighbors(vertex);

                // Add neighbors in reverse to maintain left-to-right order
                for (let i = neighbors.length - 1; i >= 0; i--) {
                    if (!visited.has(neighbors[i])) {
                        stack.push(neighbors[i]);
                    }
                }
            }
        }

        return result;
    }

    /**
     * Breadth-First Search (BFS)
     * Time: O(V + E), Space: O(V)
     */
    bfs(startVertex) {
        if (!this.graph.adjacencyList.has(startVertex)) {
            return [];
        }

        const visited = new Set();
        const queue = [startVertex];
        const result = [];

        visited.add(startVertex);

        while (queue.length > 0) {
            const vertex = queue.shift();
            result.push(vertex);

            const neighbors = this.graph.getNeighbors(vertex);

            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }

        return result;
    }

    /**
     * Find path between two vertices using BFS
     * Time: O(V + E), Space: O(V)
     */
    findPath(start, end) {
        if (!this.graph.adjacencyList.has(start) || !this.graph.adjacencyList.has(end)) {
            return null;
        }

        const visited = new Set();
        const queue = [[start]]; // Queue of paths

        visited.add(start);

        while (queue.length > 0) {
            const path = queue.shift();
            const vertex = path[path.length - 1];

            if (vertex === end) {
                return path;
            }

            const neighbors = this.graph.getNeighbors(vertex);

            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push([...path, neighbor]);
                }
            }
        }

        return null; // No path found
    }

    /**
     * Find shortest path (unweighted graph) using BFS
     * Time: O(V + E), Space: O(V)
     */
    shortestPath(start, end) {
        return this.findPath(start, end);
    }

    /**
     * Check if graph has a cycle (for undirected graph)
     * Time: O(V + E), Space: O(V)
     */
    hasCycle() {
        const visited = new Set();

        for (const vertex of this.graph.getVertices()) {
            if (!visited.has(vertex)) {
                if (this._hasCycleUtil(vertex, visited, null)) {
                    return true;
                }
            }
        }

        return false;
    }

    /**
     * Helper for cycle detection (undirected)
     * @private
     */
    _hasCycleUtil(vertex, visited, parent) {
        visited.add(vertex);

        const neighbors = this.graph.getNeighbors(vertex);

        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                if (this._hasCycleUtil(neighbor, visited, vertex)) {
                    return true;
                }
            } else if (neighbor !== parent) {
                // Found a back edge (not to parent in undirected graph)
                return true;
            }
        }

        return false;
    }

    /**
     * Check if graph has a cycle (for directed graph)
     * Time: O(V + E), Space: O(V)
     */
    hasCycleDirected() {
        const visited = new Set();
        const recStack = new Set(); // Recursion stack to detect back edges

        for (const vertex of this.graph.getVertices()) {
            if (!visited.has(vertex)) {
                if (this._hasCycleDirectedUtil(vertex, visited, recStack)) {
                    return true;
                }
            }
        }

        return false;
    }

    /**
     * Helper for cycle detection (directed)
     * @private
     */
    _hasCycleDirectedUtil(vertex, visited, recStack) {
        visited.add(vertex);
        recStack.add(vertex);

        const neighbors = this.graph.getNeighbors(vertex);

        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                if (this._hasCycleDirectedUtil(neighbor, visited, recStack)) {
                    return true;
                }
            } else if (recStack.has(neighbor)) {
                // Found a back edge
                return true;
            }
        }

        recStack.delete(vertex);
        return false;
    }

    /**
     * Find all connected components (undirected graph)
     * Time: O(V + E), Space: O(V)
     */
    connectedComponents() {
        const visited = new Set();
        const components = [];

        for (const vertex of this.graph.getVertices()) {
            if (!visited.has(vertex)) {
                const component = [];
                this.dfs(vertex, visited, component);
                components.push(component);
            }
        }

        return components;
    }

    /**
     * Check if graph is connected (all vertices reachable from any vertex)
     * Time: O(V + E), Space: O(V)
     */
    isConnected() {
        const vertices = this.graph.getVertices();

        if (vertices.length === 0) {
            return true;
        }

        const reachable = this.dfs(vertices[0]);
        return reachable.length === vertices.length;
    }

    /**
     * Topological Sort (for directed acyclic graph)
     * Time: O(V + E), Space: O(V)
     */
    topologicalSort() {
        const visited = new Set();
        const stack = [];

        for (const vertex of this.graph.getVertices()) {
            if (!visited.has(vertex)) {
                this._topologicalSortUtil(vertex, visited, stack);
            }
        }

        return stack.reverse();
    }

    /**
     * Helper for topological sort
     * @private
     */
    _topologicalSortUtil(vertex, visited, stack) {
        visited.add(vertex);

        const neighbors = this.graph.getNeighbors(vertex);

        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                this._topologicalSortUtil(neighbor, visited, stack);
            }
        }

        stack.push(vertex);
    }

    /**
     * Check if vertex is reachable from another vertex
     * Time: O(V + E), Space: O(V)
     */
    isReachable(start, target) {
        const visited = new Set();
        const queue = [start];

        visited.add(start);

        while (queue.length > 0) {
            const vertex = queue.shift();

            if (vertex === target) {
                return true;
            }

            const neighbors = this.graph.getNeighbors(vertex);

            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }

        return false;
    }

    /**
     * Get all paths between two vertices
     * Time: O(V!) worst case, Space: O(V)
     */
    findAllPaths(start, end, path = [], allPaths = []) {
        path.push(start);

        if (start === end) {
            allPaths.push([...path]);
        } else {
            const neighbors = this.graph.getNeighbors(start);

            for (const neighbor of neighbors) {
                if (!path.includes(neighbor)) {
                    this.findAllPaths(neighbor, end, path, allPaths);
                }
            }
        }

        path.pop();
        return allPaths;
    }
}

// Convenience exports
export function dfs(graph, startVertex) {
    return new GraphTraversal(graph).dfs(startVertex);
}

export function bfs(graph, startVertex) {
    return new GraphTraversal(graph).bfs(startVertex);
}

export function findPath(graph, start, end) {
    return new GraphTraversal(graph).findPath(start, end);
}

export function hasCycle(graph) {
    const traversal = new GraphTraversal(graph);
    return graph.directed ? traversal.hasCycleDirected() : traversal.hasCycle();
}

export function connectedComponents(graph) {
    return new GraphTraversal(graph).connectedComponents();
}

export function topologicalSort(graph) {
    return new GraphTraversal(graph).topologicalSort();
}

export default GraphTraversal;
