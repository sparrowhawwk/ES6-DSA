/**
 * Priority Queue (Min Heap based)
 * 
 * A queue where elements are dequeued based on priority rather than insertion order.
 * Implemented using a binary min-heap for efficient operations.
 * 
 * Time Complexity:
 * - Insert: O(log n)
 * - Extract Min: O(log n)
 * - Peek Min: O(1)
 * - Delete: O(log n)
 * - Build Heap: O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Common uses: Dijkstra's algorithm, A* search, task scheduling, event simulation
 */

export default class PriorityQueue {
    constructor(compareFn = null) {
        this.heap = [];
        // Default: Min heap (smaller values have higher priority)
        // For max heap: (a, b) => b.priority - a.priority
        this.compare = compareFn || ((a, b) => a.priority - b.priority);
    }

    /**
     * Insert element with priority
     * Time: O(log n)
     */
    insert(element, priority) {
        const node = { element, priority };
        this.heap.push(node);
        this._bubbleUp(this.heap.length - 1);
    }

    /**
     * Shorthand for insert
     */
    enqueue(element, priority) {
        this.insert(element, priority);
    }

    /**
     * Remove and return element with highest priority (lowest value in min-heap)
     * Time: O(log n)
     */
    extractMin() {
        if (this.isEmpty()) {
            throw new Error('Priority queue is empty');
        }

        if (this.heap.length === 1) {
            return this.heap.pop().element;
        }

        const min = this.heap[0].element;
        this.heap[0] = this.heap.pop();
        this._bubbleDown(0);

        return min;
    }

    /**
     * Shorthand for extractMin
     */
    dequeue() {
        return this.extractMin();
    }

    /**
     * Get element with highest priority without removing
     * Time: O(1)
     */
    peek() {
        if (this.isEmpty()) {
            throw new Error('Priority queue is empty');
        }
        return this.heap[0].element;
    }

    /**
     * Get priority of top element
     * Time: O(1)
     */
    peekPriority() {
        if (this.isEmpty()) {
            throw new Error('Priority queue is empty');
        }
        return this.heap[0].priority;
    }

    /**
     * Remove specific element from the queue
     * Time: O(n) for search + O(log n) for removal = O(n)
     */
    remove(element) {
        const index = this.heap.findIndex(node => node.element === element);

        if (index === -1) {
            return false;
        }

        if (index === this.heap.length - 1) {
            this.heap.pop();
            return true;
        }

        this.heap[index] = this.heap.pop();

        // May need to bubble up or down
        const parentIndex = Math.floor((index - 1) / 2);
        if (index > 0 && this.compare(this.heap[index], this.heap[parentIndex]) < 0) {
            this._bubbleUp(index);
        } else {
            this._bubbleDown(index);
        }

        return true;
    }

    /**
     * Update priority of an element
     * Time: O(n) for search + O(log n) for reheapify = O(n)
     */
    updatePriority(element, newPriority) {
        const index = this.heap.findIndex(node => node.element === element);

        if (index === -1) {
            return false;
        }

        const oldPriority = this.heap[index].priority;
        this.heap[index].priority = newPriority;

        if (newPriority < oldPriority) {
            this._bubbleUp(index);
        } else if (newPriority > oldPriority) {
            this._bubbleDown(index);
        }

        return true;
    }

    /**
     * Check if queue contains element
     * Time: O(n)
     */
    contains(element) {
        return this.heap.some(node => node.element === element);
    }

    /**
     * Check if queue is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.heap.length === 0;
    }

    /**
     * Get size of queue
     * Time: O(1)
     */
    size() {
        return this.heap.length;
    }

    /**
     * Clear all elements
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
        return this.heap.map(node => ({
            element: node.element,
            priority: node.priority
        }));
    }

    /**
     * Get elements in priority order (sorted)
     * Time: O(n log n)
     */
    toSortedArray() {
        const copy = new PriorityQueue(this.compare);
        copy.heap = [...this.heap];

        const result = [];
        while (!copy.isEmpty()) {
            result.push(copy.extractMin());
        }

        return result;
    }

    /**
     * Bubble up element to maintain heap property
     * Time: O(log n)
     * @private
     */
    _bubbleUp(index) {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);

            if (this.compare(this.heap[index], this.heap[parentIndex]) >= 0) {
                break;
            }

            // Swap with parent
            [this.heap[index], this.heap[parentIndex]] =
                [this.heap[parentIndex], this.heap[index]];

            index = parentIndex;
        }
    }

    /**
     * Bubble down element to maintain heap property
     * Time: O(log n)
     * @private
     */
    _bubbleDown(index) {
        while (true) {
            let smallest = index;
            const leftChild = 2 * index + 1;
            const rightChild = 2 * index + 2;

            if (leftChild < this.heap.length &&
                this.compare(this.heap[leftChild], this.heap[smallest]) < 0) {
                smallest = leftChild;
            }

            if (rightChild < this.heap.length &&
                this.compare(this.heap[rightChild], this.heap[smallest]) < 0) {
                smallest = rightChild;
            }

            if (smallest === index) {
                break;
            }

            // Swap with smallest child
            [this.heap[index], this.heap[smallest]] =
                [this.heap[smallest], this.heap[index]];

            index = smallest;
        }
    }

    /**
     * String representation
     */
    toString() {
        return this.toArray()
            .map(node => `${node.element}(${node.priority})`)
            .join(', ');
    }
}

/**
 * Max Priority Queue
 * Higher values have higher priority
 */
export class MaxPriorityQueue extends PriorityQueue {
    constructor() {
        // Reverse comparison for max heap
        super((a, b) => b.priority - a.priority);
    }

    /**
     * Extract maximum element
     */
    extractMax() {
        return this.extractMin(); // Works because comparison is reversed
    }
}
