/**
 * Queue
 * 
 * A First-In-First-Out (FIFO) data structure.
 * Elements are added at the rear and removed from the front.
 * 
 * Time Complexity:
 * - Enqueue: O(1)
 * - Dequeue: O(1)
 * - Front: O(1)
 * - Search: O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Common uses: Task scheduling, breadth-first search, buffer management,
 *              printer queues, handling asynchronous requests
 */

export default class Queue {
    constructor() {
        this.items = [];
    }

    /**
     * Add element to the rear of the queue
     * Time: O(1)
     */
    enqueue(element) {
        this.items.push(element);
    }

    /**
     * Remove and return element from the front of the queue
     * Time: O(1) amortized (O(n) worst case due to array shift)
     */
    dequeue() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }
        return this.items.shift();
    }

    /**
     * Return front element without removing it
     * Time: O(1)
     */
    front() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }
        return this.items[0];
    }

    /**
     * Return rear element without removing it
     * Time: O(1)
     */
    rear() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }
        return this.items[this.items.length - 1];
    }

    /**
     * Check if queue is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.items.length === 0;
    }

    /**
     * Get number of elements in queue
     * Time: O(1)
     */
    size() {
        return this.items.length;
    }

    /**
     * Remove all elements from queue
     * Time: O(1)
     */
    clear() {
        this.items = [];
    }

    /**
     * Convert to array
     * Time: O(n)
     */
    toArray() {
        return [...this.items];
    }

    /**
     * String representation
     */
    toString() {
        return `[Front] ${this.items.join(' <- ')} [Rear]`;
    }
}

/**
 * Queue implemented using Linked List
 * True O(1) enqueue and dequeue operations
 */
export class LinkedQueue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.length = 0;
    }

    /**
     * Add element to the rear of the queue
     * Time: O(1)
     */
    enqueue(data) {
        const newNode = {
            data,
            next: null
        };

        if (this.isEmpty()) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }

        this.length++;
    }

    /**
     * Remove and return element from the front of the queue
     * Time: O(1)
     */
    dequeue() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }

        const data = this.front.data;
        this.front = this.front.next;

        if (this.front === null) {
            this.rear = null;
        }

        this.length--;
        return data;
    }

    /**
     * Return front element without removing it
     * Time: O(1)
     */
    getFront() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }
        return this.front.data;
    }

    /**
     * Return rear element without removing it
     * Time: O(1)
     */
    getRear() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }
        return this.rear.data;
    }

    /**
     * Check if queue is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.length === 0;
    }

    /**
     * Get number of elements in queue
     * Time: O(1)
     */
    size() {
        return this.length;
    }

    /**
     * Remove all elements from queue
     * Time: O(1)
     */
    clear() {
        this.front = null;
        this.rear = null;
        this.length = 0;
    }

    /**
     * Convert to array
     * Time: O(n)
     */
    toArray() {
        const result = [];
        let current = this.front;

        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }

        return result;
    }

    /**
     * String representation
     */
    toString() {
        return `[Front] ${this.toArray().join(' <- ')} [Rear]`;
    }
}

/**
 * Circular Queue (Ring Buffer)
 * Fixed-size queue with efficient space utilization
 */
export class CircularQueue {
    constructor(capacity) {
        this.items = new Array(capacity);
        this.capacity = capacity;
        this.frontIndex = 0;
        this.rearIndex = -1;
        this.length = 0;
    }

    /**
     * Add element to the rear of the queue
     * Time: O(1)
     */
    enqueue(element) {
        if (this.isFull()) {
            throw new Error('Queue is full');
        }

        this.rearIndex = (this.rearIndex + 1) % this.capacity;
        this.items[this.rearIndex] = element;
        this.length++;
    }

    /**
     * Remove and return element from the front of the queue
     * Time: O(1)
     */
    dequeue() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }

        const element = this.items[this.frontIndex];
        this.items[this.frontIndex] = undefined;
        this.frontIndex = (this.frontIndex + 1) % this.capacity;
        this.length--;

        return element;
    }

    /**
     * Return front element without removing it
     * Time: O(1)
     */
    front() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }
        return this.items[this.frontIndex];
    }

    /**
     * Return rear element without removing it
     * Time: O(1)
     */
    rear() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }
        return this.items[this.rearIndex];
    }

    /**
     * Check if queue is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.length === 0;
    }

    /**
     * Check if queue is full
     * Time: O(1)
     */
    isFull() {
        return this.length === this.capacity;
    }

    /**
     * Get number of elements in queue
     * Time: O(1)
     */
    size() {
        return this.length;
    }

    /**
     * Remove all elements from queue
     * Time: O(1)
     */
    clear() {
        this.items = new Array(this.capacity);
        this.frontIndex = 0;
        this.rearIndex = -1;
        this.length = 0;
    }

    /**
     * Convert to array
     * Time: O(n)
     */
    toArray() {
        const result = [];

        if (this.isEmpty()) {
            return result;
        }

        let index = this.frontIndex;
        for (let i = 0; i < this.length; i++) {
            result.push(this.items[index]);
            index = (index + 1) % this.capacity;
        }

        return result;
    }

    /**
     * String representation
     */
    toString() {
        return `[Front] ${this.toArray().join(' <- ')} [Rear]`;
    }
}

/**
 * Deque (Double-Ended Queue)
 * Elements can be added/removed from both ends
 */
export class Deque {
    constructor() {
        this.items = [];
    }

    /**
     * Add element to the front
     * Time: O(1) amortized
     */
    addFront(element) {
        this.items.unshift(element);
    }

    /**
     * Add element to the rear
     * Time: O(1)
     */
    addRear(element) {
        this.items.push(element);
    }

    /**
     * Remove element from the front
     * Time: O(1) amortized
     */
    removeFront() {
        if (this.isEmpty()) {
            throw new Error('Deque is empty');
        }
        return this.items.shift();
    }

    /**
     * Remove element from the rear
     * Time: O(1)
     */
    removeRear() {
        if (this.isEmpty()) {
            throw new Error('Deque is empty');
        }
        return this.items.pop();
    }

    /**
     * Get front element
     * Time: O(1)
     */
    peekFront() {
        if (this.isEmpty()) {
            throw new Error('Deque is empty');
        }
        return this.items[0];
    }

    /**
     * Get rear element
     * Time: O(1)
     */
    peekRear() {
        if (this.isEmpty()) {
            throw new Error('Deque is empty');
        }
        return this.items[this.items.length - 1];
    }

    /**
     * Check if deque is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.items.length === 0;
    }

    /**
     * Get number of elements
     * Time: O(1)
     */
    size() {
        return this.items.length;
    }

    /**
     * Clear all elements
     * Time: O(1)
     */
    clear() {
        this.items = [];
    }

    /**
     * Convert to array
     * Time: O(n)
     */
    toArray() {
        return [...this.items];
    }

    /**
     * String representation
     */
    toString() {
        return `[Front] ${this.items.join(' <-> ')} [Rear]`;
    }
}
