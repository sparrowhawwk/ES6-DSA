/**
 * Heap (Binary Heap)
 * 
 * A complete binary tree that satisfies the heap property:
 * - Min Heap: each parent is smaller than its children
 * - Max Heap: each parent is larger than its children
 * 
 * Implemented using an array for space efficiency.
 * 
 * Time Complexity:
 * - Insert: O(log n)
 * - Extract (min/max): O(log n)
 * - Peek: O(1)
 * - Build Heap: O(n)
 * - Heapify: O(log n)
 * 
 * Space Complexity: O(n)
 * 
 * Parent/Child relationships in array:
 * - Parent of i: Math.floor((i - 1) / 2)
 * - Left child of i: 2i + 1
 * - Right child of i: 2i + 2
 */

export class MinHeap {
    constructor() {
        this.heap = [];
    }

    /**
     * Get parent index
     * @private
     */
    _parent(index) {
        return Math.floor((index - 1) / 2);
    }

    /**
     * Get left child index
     * @private
     */
    _leftChild(index) {
        return 2 * index + 1;
    }

    /**
     * Get right child index
     * @private
     */
    _rightChild(index) {
        return 2 * index + 2;
    }

    /**
     * Swap two elements
     * @private
     */
    _swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    /**
     * Insert element into heap
     * Time: O(log n)
     */
    insert(value) {
        this.heap.push(value);
        this._bubbleUp(this.heap.length - 1);
    }

    /**
     * Bubble up element to maintain heap property
     * Time: O(log n)
     * @private
     */
    _bubbleUp(index) {
        while (index > 0) {
            const parentIndex = this._parent(index);

            if (this.heap[index] >= this.heap[parentIndex]) {
                break;
            }

            this._swap(index, parentIndex);
            index = parentIndex;
        }
    }

    /**
     * Extract minimum element
     * Time: O(log n)
     */
    extractMin() {
        if (this.isEmpty()) {
            throw new Error('Heap is empty');
        }

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this._bubbleDown(0);

        return min;
    }

    /**
     * Bubble down element to maintain heap property
     * Time: O(log n)
     * @private
     */
    _bubbleDown(index) {
        while (true) {
            let smallest = index;
            const left = this._leftChild(index);
            const right = this._rightChild(index);

            if (left < this.heap.length && this.heap[left] < this.heap[smallest]) {
                smallest = left;
            }

            if (right < this.heap.length && this.heap[right] < this.heap[smallest]) {
                smallest = right;
            }

            if (smallest === index) {
                break;
            }

            this._swap(index, smallest);
            index = smallest;
        }
    }

    /**
     * Peek at minimum element without removing
     * Time: O(1)
     */
    peek() {
        if (this.isEmpty()) {
            throw new Error('Heap is empty');
        }
        return this.heap[0];
    }

    /**
     * Remove specific element
     * Time: O(n) to find + O(log n) to remove
     */
    remove(value) {
        const index = this.heap.indexOf(value);

        if (index === -1) {
            return false;
        }

        if (index === this.heap.length - 1) {
            this.heap.pop();
            return true;
        }

        this.heap[index] = this.heap.pop();

        // May need to bubble up or down
        const parentIndex = this._parent(index);
        if (index > 0 && this.heap[index] < this.heap[parentIndex]) {
            this._bubbleUp(index);
        } else {
            this._bubbleDown(index);
        }

        return true;
    }

    /**
     * Check if heap contains value
     * Time: O(n)
     */
    contains(value) {
        return this.heap.includes(value);
    }

    /**
     * Get size of heap
     * Time: O(1)
     */
    size() {
        return this.heap.length;
    }

    /**
     * Check if heap is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.heap.length === 0;
    }

    /**
     * Clear the heap
     * Time: O(1)
     */
    clear() {
        this.heap = [];
    }

    /**
     * Convert to array (heap order, not sorted)
     * Time: O(n)
     */
    toArray() {
        return [...this.heap];
    }

    /**
     * Get elements in sorted order (empties heap)
     * Time: O(n log n)
     */
    toSortedArray() {
        const sorted = [];
        const tempHeap = [...this.heap];

        while (!this.isEmpty()) {
            sorted.push(this.extractMin());
        }

        this.heap = tempHeap;
        return sorted;
    }

    /**
     * Build heap from array
     * Time: O(n) - more efficient than n insertions
     */
    static heapify(arr) {
        const heap = new MinHeap();
        heap.heap = [...arr];

        // Start from last non-leaf node and bubble down
        for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
            heap._bubbleDown(i);
        }

        return heap;
    }

    /**
     * Heap sort (returns sorted array)
     * Time: O(n log n), Space: O(n)
     */
    static heapSort(arr) {
        const heap = MinHeap.heapify(arr);
        const sorted = [];

        while (!heap.isEmpty()) {
            sorted.push(heap.extractMin());
        }

        return sorted;
    }

    /**
     * String representation
     */
    toString() {
        return `MinHeap: [${this.heap.join(', ')}]`;
    }
}

/**
 * Max Heap
 * Same as MinHeap but parent is larger than children
 */
export class MaxHeap {
    constructor() {
        this.heap = [];
    }

    _parent(index) {
        return Math.floor((index - 1) / 2);
    }

    _leftChild(index) {
        return 2 * index + 1;
    }

    _rightChild(index) {
        return 2 * index + 2;
    }

    _swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    insert(value) {
        this.heap.push(value);
        this._bubbleUp(this.heap.length - 1);
    }

    _bubbleUp(index) {
        while (index > 0) {
            const parentIndex = this._parent(index);

            // Only difference: compare with > instead of <
            if (this.heap[index] <= this.heap[parentIndex]) {
                break;
            }

            this._swap(index, parentIndex);
            index = parentIndex;
        }
    }

    extractMax() {
        if (this.isEmpty()) {
            throw new Error('Heap is empty');
        }

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const max = this.heap[0];
        this.heap[0] = this.heap.pop();
        this._bubbleDown(0);

        return max;
    }

    _bubbleDown(index) {
        while (true) {
            let largest = index;
            const left = this._leftChild(index);
            const right = this._rightChild(index);

            // Find largest among parent and children
            if (left < this.heap.length && this.heap[left] > this.heap[largest]) {
                largest = left;
            }

            if (right < this.heap.length && this.heap[right] > this.heap[largest]) {
                largest = right;
            }

            if (largest === index) {
                break;
            }

            this._swap(index, largest);
            index = largest;
        }
    }

    peek() {
        if (this.isEmpty()) {
            throw new Error('Heap is empty');
        }
        return this.heap[0];
    }

    remove(value) {
        const index = this.heap.indexOf(value);

        if (index === -1) {
            return false;
        }

        if (index === this.heap.length - 1) {
            this.heap.pop();
            return true;
        }

        this.heap[index] = this.heap.pop();

        const parentIndex = this._parent(index);
        if (index > 0 && this.heap[index] > this.heap[parentIndex]) {
            this._bubbleUp(index);
        } else {
            this._bubbleDown(index);
        }

        return true;
    }

    contains(value) {
        return this.heap.includes(value);
    }

    size() {
        return this.heap.length;
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    clear() {
        this.heap = [];
    }

    toArray() {
        return [...this.heap];
    }

    toSortedArray() {
        const sorted = [];
        const tempHeap = [...this.heap];

        while (!this.isEmpty()) {
            sorted.push(this.extractMax());
        }

        this.heap = tempHeap;
        return sorted;
    }

    static heapify(arr) {
        const heap = new MaxHeap();
        heap.heap = [...arr];

        for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
            heap._bubbleDown(i);
        }

        return heap;
    }

    static heapSort(arr) {
        const heap = MaxHeap.heapify(arr);
        const sorted = [];

        while (!heap.isEmpty()) {
            sorted.push(heap.extractMax());
        }

        return sorted.reverse(); // Descending to ascending
    }

    toString() {
        return `MaxHeap: [${this.heap.join(', ')}]`;
    }
}

// Default export is MinHeap
export default MinHeap;
