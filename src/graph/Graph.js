/**
 * Graph
 * 
 * A data structure consisting of vertices (nodes) and edges (connections).
 * Supports both directed and undirected graphs, weighted and unweighted.
 * 
 * Implementation uses Adjacency List by default for space efficiency.
 * 
 * Time Complexity (V = vertices, E = edges):
 * - Add Vertex: O(1)
 * - Add Edge: O(1)
 * - Remove Vertex: O(V + E)
 * - Remove Edge: O(E)
 * - Has Edge: O(V) worst case
 * - Get Neighbors: O(1)
 * 
 * Space Complexity: O(V + E)
 */

export default class Graph {
    constructor(directed = false) {
        this.adjacencyList = new Map(); // vertex -> [{vertex, weight}]
        this.directed = directed;
    }

    /**
     * Add a vertex to the graph
     * Time: O(1)
     */
    addVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
            return true;
        }
        return false;
    }

    /**
     * Add an edge between two vertices
     * Time: O(1)
     */
    addEdge(vertex1, vertex2, weight = 1) {
        // Ensure both vertices exist
        this.addVertex(vertex1);
        this.addVertex(vertex2);

        // Add edge from vertex1 to vertex2
        this.adjacencyList.get(vertex1).push({ vertex: vertex2, weight });

        // If undirected, add reverse edge
        if (!this.directed) {
            this.adjacencyList.get(vertex2).push({ vertex: vertex1, weight });
        }
    }

    /**
     * Remove an edge between two vertices
     * Time: O(E) where E is edges from vertex
     */
    removeEdge(vertex1, vertex2) {
        if (!this.adjacencyList.has(vertex1) || !this.adjacencyList.has(vertex2)) {
            return false;
        }

        // Remove edge from vertex1 to vertex2
        const edges1 = this.adjacencyList.get(vertex1);
        const index1 = edges1.findIndex(edge => edge.vertex === vertex2);
        if (index1 !== -1) {
            edges1.splice(index1, 1);
        }

        // If undirected, remove reverse edge
        if (!this.directed) {
            const edges2 = this.adjacencyList.get(vertex2);
            const index2 = edges2.findIndex(edge => edge.vertex === vertex1);
            if (index2 !== -1) {
                edges2.splice(index2, 1);
            }
        }

        return index1 !== -1;
    }

    /**
     * Remove a vertex and all its edges
     * Time: O(V + E)
     */
    removeVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            return false;
        }

        // Remove all edges pointing to this vertex
        for (const [v, edges] of this.adjacencyList) {
            const index = edges.findIndex(edge => edge.vertex === vertex);
            if (index !== -1) {
                edges.splice(index, 1);
            }
        }

        // Remove the vertex itself
        this.adjacencyList.delete(vertex);
        return true;
    }

    /**
     * Check if an edge exists
     * Time: O(E) where E is edges from vertex
     */
    hasEdge(vertex1, vertex2) {
        if (!this.adjacencyList.has(vertex1)) {
            return false;
        }

        return this.adjacencyList.get(vertex1)
            .some(edge => edge.vertex === vertex2);
    }

    /**
     * Get neighbors of a vertex
     * Time: O(1)
     */
    getNeighbors(vertex) {
        return this.adjacencyList.get(vertex)?.map(edge => edge.vertex) || [];
    }

    /**
     * Get edges from a vertex (with weights)
     * Time: O(1)
     */
    getEdges(vertex) {
        return this.adjacencyList.get(vertex) || [];
    }

    /**
     * Get weight of edge
     * Time: O(E)
     */
    getEdgeWeight(vertex1, vertex2) {
        if (!this.adjacencyList.has(vertex1)) {
            return null;
        }

        const edge = this.adjacencyList.get(vertex1)
            .find(e => e.vertex === vertex2);

        return edge ? edge.weight : null;
    }

    /**
     * Get all vertices
     * Time: O(1)
     */
    getVertices() {
        return Array.from(this.adjacencyList.keys());
    }

    /**
     * Get number of vertices
     * Time: O(1)
     */
    vertexCount() {
        return this.adjacencyList.size;
    }

    /**
     * Get number of edges
     * Time: O(V)
     */
    edgeCount() {
        let count = 0;
        for (const edges of this.adjacencyList.values()) {
            count += edges.length;
        }
        return this.directed ? count : count / 2;
    }

    /**
     * Get degree of vertex (number of edges)
     * Time: O(1)
     */
    degree(vertex) {
        return this.adjacencyList.get(vertex)?.length || 0;
    }

    /**
     * Check if graph is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.adjacencyList.size === 0;
    }

    /**
     * Clear the graph
     * Time: O(1)
     */
    clear() {
        this.adjacencyList.clear();
    }

    /**
     * Clone the graph
     * Time: O(V + E)
     */
    clone() {
        const newGraph = new Graph(this.directed);

        for (const [vertex, edges] of this.adjacencyList) {
            newGraph.adjacencyList.set(vertex, [...edges]);
        }

        return newGraph;
    }

    /**
     * String representation
     */
    toString() {
        let result = `${this.directed ? 'Directed' : 'Undirected'} Graph:\n`;

        for (const [vertex, edges] of this.adjacencyList) {
            const edgeStrs = edges.map(e =>
                e.weight === 1 ? e.vertex : `${e.vertex}(${e.weight})`
            );
            result += `${vertex} -> ${edgeStrs.join(', ') || 'none'}\n`;
        }

        return result;
    }
}

/**
 * Adjacency Matrix implementation
 * Better for dense graphs or when edge lookup is very frequent
 * Space: O(V^2)
 */
export class GraphMatrix {
    constructor(directed = false) {
        this.vertices = [];
        this.matrix = [];
        this.directed = directed;
    }

    addVertex(vertex) {
        if (this.vertices.includes(vertex)) {
            return false;
        }

        const index = this.vertices.length;
        this.vertices.push(vertex);

        // Add new row
        this.matrix.push(new Array(index + 1).fill(0));

        // Add new column to existing rows
        for (let i = 0; i < index; i++) {
            this.matrix[i].push(0);
        }

        return true;
    }

    addEdge(vertex1, vertex2, weight = 1) {
        const index1 = this.vertices.indexOf(vertex1);
        const index2 = this.vertices.indexOf(vertex2);

        if (index1 === -1 || index2 === -1) {
            return false;
        }

        this.matrix[index1][index2] = weight;

        if (!this.directed) {
            this.matrix[index2][index1] = weight;
        }

        return true;
    }

    removeEdge(vertex1, vertex2) {
        const index1 = this.vertices.indexOf(vertex1);
        const index2 = this.vertices.indexOf(vertex2);

        if (index1 === -1 || index2 === -1) {
            return false;
        }

        this.matrix[index1][index2] = 0;

        if (!this.directed) {
            this.matrix[index2][index1] = 0;
        }

        return true;
    }

    hasEdge(vertex1, vertex2) {
        const index1 = this.vertices.indexOf(vertex1);
        const index2 = this.vertices.indexOf(vertex2);

        if (index1 === -1 || index2 === -1) {
            return false;
        }

        return this.matrix[index1][index2] !== 0;
    }

    getNeighbors(vertex) {
        const index = this.vertices.indexOf(vertex);

        if (index === -1) {
            return [];
        }

        const neighbors = [];
        for (let i = 0; i < this.vertices.length; i++) {
            if (this.matrix[index][i] !== 0) {
                neighbors.push(this.vertices[i]);
            }
        }

        return neighbors;
    }

    getVertices() {
        return [...this.vertices];
    }

    vertexCount() {
        return this.vertices.length;
    }

    toString() {
        let result = `${this.directed ? 'Directed' : 'Undirected'} Graph (Matrix):\n`;
        result += '    ' + this.vertices.join('  ') + '\n';

        for (let i = 0; i < this.vertices.length; i++) {
            result += `${this.vertices[i]}   `;
            result += this.matrix[i].join('  ') + '\n';
        }

        return result;
    }
}
