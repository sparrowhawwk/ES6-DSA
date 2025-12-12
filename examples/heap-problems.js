/**
 * Heap and Priority Queue Examples
 * Real-world applications of heaps
 */

import { MinHeap, MaxHeap } from '../src/tree/Heap.js';
import PriorityQueue, { MaxPriorityQueue } from '../src/queue/PriorityQueue.js';

console.log('=== Heap & Priority Queue Examples ===\n');

// ==================== Example 1: Top K Elements ====================
console.log('1. Find Top K Scores (Using Max Heap)');
console.log('--------------------------------------');

function findTopKScores(scores, k) {
    const heap = MaxHeap.heapify(scores);
    const topK = [];

    for (let i = 0; i < k && !heap.isEmpty(); i++) {
        topK.push(heap.extractMax());
    }

    return topK;
}

const scores = [85, 92, 78, 95, 88, 73, 90, 87, 91];
const top3 = findTopKScores(scores, 3);

console.log('All scores:', scores);
console.log('Top 3 scores:', top3);
console.log();

// ==================== Example 2: K Closest Points ====================
console.log('2. Find K Closest Points to Origin');
console.log('-----------------------------------');

function kClosestPoints(points, k) {
    const pq = new PriorityQueue();

    // Add points with distance as priority
    points.forEach(point => {
        const dist = Math.sqrt(point[0] ** 2 + point[1] ** 2);
        pq.insert(point, dist);
    });

    const closest = [];
    for (let i = 0; i < k; i++) {
        closest.push(pq.dequeue());
    }

    return closest;
}

const points = [[1, 3], [3, 4], [2, -1], [-2, 2], [5, 3]];
const k = 3;
const closest = kClosestPoints(points, k);

console.log('Points:', points.map(p => `(${p[0]}, ${p[1]})`).join(', '));
console.log(`${k} closest to origin:`, closest.map(p => `(${p[0]}, ${p[1]})`).join(', '));
console.log();

// ==================== Example 3: Merge K Sorted Lists ====================
console.log('3. Merge K Sorted Arrays');
console.log('------------------------');

function mergeKSortedArrays(arrays) {
    const pq = new PriorityQueue();
    const result = [];

    // Initialize: add first element from each array
    arrays.forEach((arr, arrayIdx) => {
        if (arr.length > 0) {
            pq.insert({ value: arr[0], arrayIdx, elementIdx: 0 }, arr[0]);
        }
    });

    // Extract min and add next element from same array
    while (!pq.isEmpty()) {
        const { value, arrayIdx, elementIdx } = pq.dequeue();
        result.push(value);

        const nextIdx = elementIdx + 1;
        if (nextIdx < arrays[arrayIdx].length) {
            const nextVal = arrays[arrayIdx][nextIdx];
            pq.insert({ value: nextVal, arrayIdx, elementIdx: nextIdx }, nextVal);
        }
    }

    return result;
}

const arrays = [
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9]
];

console.log('Input arrays:');
arrays.forEach((arr, i) => console.log(`  Array ${i + 1}: [${arr.join(', ')}]`));
console.log('Merged:', mergeKSortedArrays(arrays));
console.log();

// ==================== Example 4: Running Median ====================
console.log('4. Find Running Median from Stream');
console.log('----------------------------------');

class MedianFinder {
    constructor() {
        this.maxHeap = new MaxHeap(); // Lower half
        this.minHeap = new MinHeap(); // Upper half
    }

    addNum(num) {
        // Add to max heap (lower half)
        this.maxHeap.insert(num);

        // Balance: move largest from lower to upper
        if (!this.minHeap.isEmpty() && this.maxHeap.peek() > this.minHeap.peek()) {
            this.minHeap.insert(this.maxHeap.extractMax());
        }

        // Ensure heaps are balanced (size difference ≤ 1)
        if (this.maxHeap.size() > this.minHeap.size() + 1) {
            this.minHeap.insert(this.maxHeap.extractMax());
        } else if (this.minHeap.size() > this.maxHeap.size()) {
            this.maxHeap.insert(this.minHeap.extractMin());
        }
    }

    findMedian() {
        if (this.maxHeap.size() > this.minHeap.size()) {
            return this.maxHeap.peek();
        }
        return (this.maxHeap.peek() + this.minHeap.peek()) / 2;
    }
}

const medianFinder = new MedianFinder();
const stream = [5, 15, 1, 3, 8, 7, 9, 10, 20];

console.log('Number stream:');
stream.forEach(num => {
    medianFinder.addNum(num);
    console.log(`  Add ${num} → median: ${medianFinder.findMedian()}`);
});
console.log();

// ==================== Example 5: Task Scheduler with Cooldown ====================
console.log('5. CPU Task Scheduler (with cooldown)');
console.log('-------------------------------------');

function scheduleTasks(tasks, cooldown) {
    const freq = new Map();
    tasks.forEach(task => freq.set(task, (freq.get(task) || 0) + 1));

    const pq = new MaxPriorityQueue();
    freq.forEach((count, task) => pq.insert(task, count));

    const schedule = [];
    const waiting = [];
    let time = 0;

    while (!pq.isEmpty() || waiting.length > 0) {
        // Add tasks whose cooldown has expired
        const ready = waiting.filter(w => w.readyTime <= time);
        ready.forEach(w => {
            pq.insert(w.task, w.count);
            waiting.splice(waiting.indexOf(w), 1);
        });

        if (!pq.isEmpty()) {
            const task = pq.extractMax();
            const count = pq.heap.length > 0 ?
                freq.get(task) - (freq.get(task) - pq.heap[0].priority) : 1;

            schedule.push(task);

            if (count > 1) {
                waiting.push({ task, count: count - 1, readyTime: time + cooldown + 1 });
            }
            freq.set(task, count - 1);
        } else {
            schedule.push('idle');
        }

        time++;
    }

    return schedule;
}

// Simplified version
function simpleTaskScheduler(tasks, priority) {
    const pq = new PriorityQueue();

    tasks.forEach((task, i) => {
        pq.insert(task, priority[i]);
    });

    const order = [];
    while (!pq.isEmpty()) {
        order.push(pq.dequeue());
    }

    return order;
}

const tasks = ['Email', 'Code Review', 'Meeting', 'Documentation', 'Bug Fix'];
const priority = [3, 1, 2, 4, 0]; // Lower = higher priority

console.log('Tasks with priorities (0=highest):');
tasks.forEach((task, i) => {
    console.log(`  ${task}: priority ${priority[i]}`);
});
console.log('\nExecution order:', simpleTaskScheduler(tasks, priority).join(' → '));
console.log();

// ==================== Example 6: Kth Largest Element ====================
console.log('6. Find Kth Largest Element');
console.log('---------------------------');

function findKthLargest(nums, k) {
    const minHeap = new MinHeap();

    // Keep only k largest elements in heap
    for (const num of nums) {
        minHeap.insert(num);
        if (minHeap.size() > k) {
            minHeap.extractMin();
        }
    }

    return minHeap.peek(); // Root is kth largest
}

const numbers = [3, 2, 1, 5, 6, 4];
const k2 = 2;

console.log('Numbers:', numbers);
console.log(`${k2}nd largest element:`, findKthLargest(numbers, k2));
console.log();

// ==================== Example 7: Heap Sort ====================
console.log('7. Heap Sort');
console.log('------------');

const unsorted = [12, 11, 13, 5, 6, 7];
console.log('Unsorted:', unsorted);
console.log('Sorted (ascending):', MinHeap.heapSort(unsorted));
console.log('Sorted (descending):', MaxHeap.heapSort(unsorted));
console.log();

console.log('=== Heap Examples Complete! ===');
