/**
 * Segment Tree
 * 
 * A binary tree data structure for storing intervals/segments.
 * Allows querying which segments contain a given point efficiently.
 * Useful for range queries and updates.
 * 
 * Time Complexity (n = array size):
 * - Build: O(n)
 * - Query (range): O(log n)
 * - Update (point): O(log n)
 * - Update (range): O(log n)
 * 
 * Space Complexity: O(n)
 * 
 * Common uses: Range sum/min/max queries, lazy propagation,
 *              computational geometry, interval scheduling
 */

export default class SegmentTree {
    constructor(arr, operation = 'sum') {
        this.n = arr.length;
        this.arr = [...arr];
        this.tree = new Array(4 * this.n);
        this.operation = operation;

        // Set operation function and identity value
        switch (operation) {
            case 'sum':
                this.combine = (a, b) => a + b;
                this.identity = 0;
                break;
            case 'min':
                this.combine = (a, b) => Math.min(a, b);
                this.identity = Infinity;
                break;
            case 'max':
                this.combine = (a, b) => Math.max(a, b);
                this.identity = -Infinity;
                break;
            case 'gcd':
                this.combine = (a, b) => this._gcd(a, b);
                this.identity = 0;
                break;
            default:
                throw new Error(`Unknown operation: ${operation}`);
        }

        if (this.n > 0) {
            this._build(0, 0, this.n - 1);
        }
    }

    /**
     * Build segment tree
     * Time: O(n)
     * @private
     */
    _build(node, start, end) {
        if (start === end) {
            // Leaf node
            this.tree[node] = this.arr[start];
            return;
        }

        const mid = Math.floor((start + end) / 2);
        const leftChild = 2 * node + 1;
        const rightChild = 2 * node + 2;

        this._build(leftChild, start, mid);
        this._build(rightChild, mid + 1, end);

        this.tree[node] = this.combine(this.tree[leftChild], this.tree[rightChild]);
    }

    /**
     * Query range [left, right]
     * Time: O(log n)
     */
    query(left, right) {
        if (left < 0 || right >= this.n || left > right) {
            throw new Error('Invalid range');
        }

        return this._query(0, 0, this.n - 1, left, right);
    }

    /**
     * Helper for range query
     * Time: O(log n)
     * @private
     */
    _query(node, start, end, left, right) {
        // No overlap
        if (right < start || left > end) {
            return this.identity;
        }

        // Complete overlap
        if (left <= start && end <= right) {
            return this.tree[node];
        }

        // Partial overlap
        const mid = Math.floor((start + end) / 2);
        const leftChild = 2 * node + 1;
        const rightChild = 2 * node + 2;

        const leftResult = this._query(leftChild, start, mid, left, right);
        const rightResult = this._query(rightChild, mid + 1, end, left, right);

        return this.combine(leftResult, rightResult);
    }

    /**
     * Update value at index
     * Time: O(log n)
     */
    update(index, value) {
        if (index < 0 || index >= this.n) {
            throw new Error('Index out of bounds');
        }

        this.arr[index] = value;
        this._update(0, 0, this.n - 1, index, value);
    }

    /**
     * Helper for point update
     * Time: O(log n)
     * @private
     */
    _update(node, start, end, index, value) {
        if (start === end) {
            // Leaf node
            this.tree[node] = value;
            return;
        }

        const mid = Math.floor((start + end) / 2);
        const leftChild = 2 * node + 1;
        const rightChild = 2 * node + 2;

        if (index <= mid) {
            this._update(leftChild, start, mid, index, value);
        } else {
            this._update(rightChild, mid + 1, end, index, value);
        }

        this.tree[node] = this.combine(this.tree[leftChild], this.tree[rightChild]);
    }

    /**
     * Get value at index
     * Time: O(1)
     */
    get(index) {
        if (index < 0 || index >= this.n) {
            throw new Error('Index out of bounds');
        }
        return this.arr[index];
    }

    /**
     * Get size of array
     * Time: O(1)
     */
    size() {
        return this.n;
    }

    /**
     * Convert to array
     * Time: O(n)
     */
    toArray() {
        return [...this.arr];
    }

    /**
     * GCD helper
     * @private
     */
    _gcd(a, b) {
        while (b !== 0) {
            const temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }

    /**
     * String representation
     */
    toString() {
        return `SegmentTree [${this.operation}]: [${this.arr.join(', ')}]`;
    }
}

/**
 * Segment Tree with Lazy Propagation
 * Efficient for range updates
 */
export class LazySegmentTree {
    constructor(arr) {
        this.n = arr.length;
        this.arr = [...arr];
        this.tree = new Array(4 * this.n).fill(0);
        this.lazy = new Array(4 * this.n).fill(0);

        if (this.n > 0) {
            this._build(0, 0, this.n - 1);
        }
    }

    /**
     * Build tree
     * @private
     */
    _build(node, start, end) {
        if (start === end) {
            this.tree[node] = this.arr[start];
            return;
        }

        const mid = Math.floor((start + end) / 2);
        this._build(2 * node + 1, start, mid);
        this._build(2 * node + 2, mid + 1, end);

        this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
    }

    /**
     * Push lazy updates down
     * @private
     */
    _push(node, start, end) {
        if (this.lazy[node] !== 0) {
            this.tree[node] += (end - start + 1) * this.lazy[node];

            if (start !== end) {
                this.lazy[2 * node + 1] += this.lazy[node];
                this.lazy[2 * node + 2] += this.lazy[node];
            }

            this.lazy[node] = 0;
        }
    }

    /**
     * Range update: add value to all elements in [left, right]
     * Time: O(log n)
     */
    updateRange(left, right, value) {
        if (left < 0 || right >= this.n || left > right) {
            throw new Error('Invalid range');
        }

        this._updateRange(0, 0, this.n - 1, left, right, value);
    }

    /**
     * Helper for range update
     * @private
     */
    _updateRange(node, start, end, left, right, value) {
        this._push(node, start, end);

        // No overlap
        if (right < start || left > end) {
            return;
        }

        // Complete overlap
        if (left <= start && end <= right) {
            this.lazy[node] += value;
            this._push(node, start, end);
            return;
        }

        // Partial overlap
        const mid = Math.floor((start + end) / 2);
        this._updateRange(2 * node + 1, start, mid, left, right, value);
        this._updateRange(2 * node + 2, mid + 1, end, left, right, value);

        this._push(2 * node + 1, start, mid);
        this._push(2 * node + 2, mid + 1, end);

        this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
    }

    /**
     * Range query
     * Time: O(log n)
     */
    query(left, right) {
        if (left < 0 || right >= this.n || left > right) {
            throw new Error('Invalid range');
        }

        return this._query(0, 0, this.n - 1, left, right);
    }

    /**
     * Helper for range query
     * @private
     */
    _query(node, start, end, left, right) {
        this._push(node, start, end);

        // No overlap
        if (right < start || left > end) {
            return 0;
        }

        // Complete overlap
        if (left <= start && end <= right) {
            return this.tree[node];
        }

        // Partial overlap
        const mid = Math.floor((start + end) / 2);
        const leftSum = this._query(2 * node + 1, start, mid, left, right);
        const rightSum = this._query(2 * node + 2, mid + 1, end, left, right);

        return leftSum + rightSum;
    }

    /**
     * String representation
     */
    toString() {
        const values = [];
        for (let i = 0; i < this.n; i++) {
            values.push(this.query(i, i));
        }
        return `LazySegmentTree: [${values.join(', ')}]`;
    }
}
