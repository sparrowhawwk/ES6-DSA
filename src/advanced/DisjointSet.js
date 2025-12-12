/**
 * Disjoint Set (Union-Find)
 * 
 * A data structure that keeps track of a partitioning of a set into disjoint subsets.
 * Uses union by rank and path compression for near-constant time operations.
 * 
 * Time Complexity (with optimizations):
 * - Find: O(α(n)) ≈ O(1) where α is inverse Ackermann function
 * - Union: O(α(n)) ≈ O(1)
 * - Connected: O(α(n)) ≈ O(1)
 * 
 * Space Complexity: O(n)
 * 
 * Common uses: Kruskal's MST algorithm, cycle detection, connected components,
 *              image processing, dynamic connectivity problems
 */

export default class DisjointSet {
    constructor(size) {
        this.parent = new Array(size);
        this.rank = new Array(size);
        this.size = new Array(size);
        this.numSets = size;

        // Initialize each element as its own set
        for (let i = 0; i < size; i++) {
            this.parent[i] = i;
            this.rank[i] = 0;
            this.size[i] = 1;
        }
    }

    /**
     * Find the root/representative of the set containing x
     * Uses path compression for optimization
     * Time: O(α(n)) ≈ O(1)
     */
    find(x) {
        if (x < 0 || x >= this.parent.length) {
            throw new Error('Element out of bounds');
        }

        // Path compression: make every node point directly to root
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }

        return this.parent[x];
    }

    /**
     * Union two sets containing x and y
     * Uses union by rank for optimization
     * Time: O(α(n)) ≈ O(1)
     */
    union(x, y) {
        const rootX = this.find(x);
        const rootY = this.find(y);

        // Already in same set
        if (rootX === rootY) {
            return false;
        }

        // Union by rank: attach smaller rank tree under larger rank tree
        if (this.rank[rootX] < this.rank[rootY]) {
            this.parent[rootX] = rootY;
            this.size[rootY] += this.size[rootX];
        } else if (this.rank[rootX] > this.rank[rootY]) {
            this.parent[rootY] = rootX;
            this.size[rootX] += this.size[rootY];
        } else {
            // Same rank: choose one as root and increment its rank
            this.parent[rootY] = rootX;
            this.rank[rootX]++;
            this.size[rootX] += this.size[rootY];
        }

        this.numSets--;
        return true;
    }

    /**
     * Check if x and y are in the same set
     * Time: O(α(n)) ≈ O(1)
     */
    connected(x, y) {
        return this.find(x) === this.find(y);
    }

    /**
     * Get size of set containing x
     * Time: O(α(n)) ≈ O(1)
     */
    getSetSize(x) {
        return this.size[this.find(x)];
    }

    /**
     * Get number of disjoint sets
     * Time: O(1)
     */
    getNumSets() {
        return this.numSets;
    }

    /**
     * Get all elements in the set containing x
     * Time: O(n)
     */
    getSetMembers(x) {
        const root = this.find(x);
        const members = [];

        for (let i = 0; i < this.parent.length; i++) {
            if (this.find(i) === root) {
                members.push(i);
            }
        }

        return members;
    }

    /**
     * Get all sets as an array of arrays
     * Time: O(n)
     */
    getAllSets() {
        const sets = new Map();

        for (let i = 0; i < this.parent.length; i++) {
            const root = this.find(i);

            if (!sets.has(root)) {
                sets.set(root, []);
            }

            sets.get(root).push(i);
        }

        return Array.from(sets.values());
    }

    /**
     * Reset the disjoint set to initial state
     * Time: O(n)
     */
    reset() {
        for (let i = 0; i < this.parent.length; i++) {
            this.parent[i] = i;
            this.rank[i] = 0;
            this.size[i] = 1;
        }
        this.numSets = this.parent.length;
    }

    /**
     * String representation
     */
    toString() {
        const sets = this.getAllSets();
        return `DisjointSet with ${this.numSets} sets:\n` +
            sets.map(set => `{ ${set.join(', ')} }`).join('\n');
    }
}

/**
 * Disjoint Set with generic elements (not just integers)
 */
export class DisjointSetMap {
    constructor() {
        this.parent = new Map();
        this.rank = new Map();
        this.size = new Map();
        this.numSets = 0;
    }

    /**
     * Add element to disjoint set
     * Time: O(1)
     */
    makeSet(x) {
        if (this.parent.has(x)) {
            return false;
        }

        this.parent.set(x, x);
        this.rank.set(x, 0);
        this.size.set(x, 1);
        this.numSets++;
        return true;
    }

    /**
     * Find root of element
     * Time: O(α(n))
     */
    find(x) {
        if (!this.parent.has(x)) {
            this.makeSet(x);
        }

        if (this.parent.get(x) !== x) {
            this.parent.set(x, this.find(this.parent.get(x)));
        }

        return this.parent.get(x);
    }

    /**
     * Union two sets
     * Time: O(α(n))
     */
    union(x, y) {
        // Ensure both elements exist
        if (!this.parent.has(x)) this.makeSet(x);
        if (!this.parent.has(y)) this.makeSet(y);

        const rootX = this.find(x);
        const rootY = this.find(y);

        if (rootX === rootY) {
            return false;
        }

        if (this.rank.get(rootX) < this.rank.get(rootY)) {
            this.parent.set(rootX, rootY);
            this.size.set(rootY, this.size.get(rootY) + this.size.get(rootX));
        } else if (this.rank.get(rootX) > this.rank.get(rootY)) {
            this.parent.set(rootY, rootX);
            this.size.set(rootX, this.size.get(rootX) + this.size.get(rootY));
        } else {
            this.parent.set(rootY, rootX);
            this.rank.set(rootX, this.rank.get(rootX) + 1);
            this.size.set(rootX, this.size.get(rootX) + this.size.get(rootY));
        }

        this.numSets--;
        return true;
    }

    /**
     * Check if connected
     * Time: O(α(n))
     */
    connected(x, y) {
        return this.find(x) === this.find(y);
    }

    /**
     * Get set size
     * Time: O(α(n))
     */
    getSetSize(x) {
        return this.size.get(this.find(x));
    }

    /**
     * Get number of sets
     * Time: O(1)
     */
    getNumSets() {
        return this.numSets;
    }

    /**
     * Get all sets
     * Time: O(n)
     */
    getAllSets() {
        const sets = new Map();

        for (const element of this.parent.keys()) {
            const root = this.find(element);

            if (!sets.has(root)) {
                sets.set(root, []);
            }

            sets.get(root).push(element);
        }

        return Array.from(sets.values());
    }

    /**
     * String representation
     */
    toString() {
        const sets = this.getAllSets();
        return `DisjointSetMap with ${this.numSets} sets:\n` +
            sets.map(set => `{ ${set.join(', ')} }`).join('\n');
    }
}
