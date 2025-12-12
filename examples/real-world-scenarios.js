/**
 * Real-World Scenarios
 * Practical applications combining multiple data structures
 */

import Stack from '../src/stack/Stack.js';
import Queue from '../src/queue/Queue.js';
import HashMap from '../src/hash/HashMap.js';
import HashSet from '../src/hash/HashSet.js';
import SinglyLinkedList from '../src/linked-list/SinglyLinkedList.js';

console.log('=== Real-World Scenario Examples ===\n');

// ==================== Example 1: Browser History ====================
console.log('1. Browser History Implementation');
console.log('---------------------------------');

class BrowserHistory {
    constructor() {
        this.backStack = new Stack();
        this.forwardStack = new Stack();
        this.currentPage = null;
    }

    visit(url) {
        if (this.currentPage) {
            this.backStack.push(this.currentPage);
        }
        this.currentPage = url;
        this.forwardStack.clear(); // Clear forward history
        return `Visited: ${url}`;
    }

    back() {
        if (this.backStack.isEmpty()) {
            return 'No previous page';
        }
        this.forwardStack.push(this.currentPage);
        this.currentPage = this.backStack.pop();
        return `Back to: ${this.currentPage}`;
    }

    forward() {
        if (this.forwardStack.isEmpty()) {
            return 'No forward page';
        }
        this.backStack.push(this.currentPage);
        this.currentPage = this.forwardStack.pop();
        return `Forward to: ${this.currentPage}`;
    }

    current() {
        return this.currentPage || 'No page loaded';
    }
}

const browser = new BrowserHistory();
console.log(browser.visit('google.com'));
console.log(browser.visit('github.com'));
console.log(browser.visit('stackoverflow.com'));
console.log(browser.back());
console.log(browser.back());
console.log(browser.forward());
console.log('Current:', browser.current());
console.log();

// ==================== Example 2: LRU Cache ====================
console.log('2. LRU Cache (Least Recently Used)');
console.log('-----------------------------------');

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new HashMap();
        this.order = new SinglyLinkedList(); // Track access order
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }

        // Move to front (most recently used)
        this._moveToFront(key);
        return this.cache.get(key);
    }

    put(key, value) {
        if (this.cache.has(key)) {
            this.cache.set(key, value);
            this._moveToFront(key);
        } else {
            if (this.cache.getSize() >= this.capacity) {
                // Remove least recently used (tail)
                const lru = this.order.removeLast();
                this.cache.delete(lru);
            }
            this.cache.set(key, value);
            this.order.prepend(key);
        }
    }

    _moveToFront(key) {
        this.order.remove(key);
        this.order.prepend(key);
    }

    display() {
        return `[${this.order.toArray().map(k => `${k}:${this.cache.get(k)}`).join(', ')}]`;
    }
}

const cache = new LRUCache(3);
console.log('Capacity: 3');
cache.put('a', 1); console.log('put(a,1):', cache.display());
cache.put('b', 2); console.log('put(b,2):', cache.display());
cache.put('c', 3); console.log('put(c,3):', cache.display());
cache.put('d', 4); console.log('put(d,4):', cache.display(), '// a evicted');
console.log('get(b):', cache.get('b'), '→', cache.display(), '// b moved to front');
cache.put('e', 5); console.log('put(e,5):', cache.display(), '// c evicted');
console.log();

// ==================== Example 3: Task Queue System ====================
console.log('3. Task Queue System with Priority');
console.log('----------------------------------');

class TaskQueue {
    constructor() {
        this.tasks = new Queue();
        this.processing = new HashSet();
        this.completed = new HashSet();
    }

    addTask(taskId) {
        this.tasks.enqueue(taskId);
        return `Task ${taskId} queued`;
    }

    processNext() {
        if (this.tasks.isEmpty()) {
            return 'No tasks to process';
        }

        const task = this.tasks.dequeue();
        this.processing.add(task);
        return `Processing task ${task}`;
    }

    completeTask(taskId) {
        if (!this.processing.has(taskId)) {
            return `Task ${taskId} not in processing`;
        }

        this.processing.delete(taskId);
        this.completed.add(taskId);
        return `Task ${taskId} completed`;
    }

    status() {
        return {
            queued: this.tasks.size(),
            processing: this.processing.size(),
            completed: this.completed.size()
        };
    }
}

const taskQueue = new TaskQueue();
console.log(taskQueue.addTask('T1'));
console.log(taskQueue.addTask('T2'));
console.log(taskQueue.addTask('T3'));
console.log('Status:', taskQueue.status());
console.log(taskQueue.processNext());
console.log(taskQueue.processNext());
console.log('Status:', taskQueue.status());
console.log(taskQueue.completeTask('T1'));
console.log('Status:', taskQueue.status());
console.log();

// ==================== Example 4: Shopping Cart ====================
console.log('4. Shopping Cart System');
console.log('----------------------');

class ShoppingCart {
    constructor() {
        this.items = new HashMap(); // productId -> quantity
        this.prices = new HashMap(); // productId -> price
    }

    addItem(productId, name, price, quantity = 1) {
        this.prices.set(productId, { name, price });

        const currentQty = this.items.get(productId) || 0;
        this.items.set(productId, currentQty + quantity);

        return `Added ${quantity}x ${name} to cart`;
    }

    removeItem(productId, quantity = null) {
        if (!this.items.has(productId)) {
            return 'Item not in cart';
        }

        const currentQty = this.items.get(productId);

        if (quantity === null || quantity >= currentQty) {
            this.items.delete(productId);
            return 'Item removed from cart';
        } else {
            this.items.set(productId, currentQty - quantity);
            return `Reduced quantity by ${quantity}`;
        }
    }

    getTotal() {
        let total = 0;

        for (const [productId, quantity] of this.items) {
            const { price } = this.prices.get(productId);
            total += price * quantity;
        }

        return total;
    }

    checkout() {
        const items = [];

        for (const [productId, quantity] of this.items) {
            const { name, price } = this.prices.get(productId);
            items.push({ name, quantity, subtotal: price * quantity });
        }

        return {
            items,
            total: this.getTotal()
        };
    }
}

const cart = new ShoppingCart();
console.log(cart.addItem('P1', 'Laptop', 999.99, 1));
console.log(cart.addItem('P2', 'Mouse', 29.99, 2));
console.log(cart.addItem('P3', 'Keyboard', 79.99, 1));
console.log('\nCart contents:');
const receipt = cart.checkout();
receipt.items.forEach(item => {
    console.log(`  ${item.quantity}x ${item.name}: $${item.subtotal.toFixed(2)}`);
});
console.log(`Total: $${receipt.total.toFixed(2)}`);
console.log();

// ==================== Example 5: Undo/Redo System ====================
console.log('5. Undo/Redo System');
console.log('-------------------');

class UndoRedoManager {
    constructor() {
        this.undoStack = new Stack();
        this.redoStack = new Stack();
        this.currentState = '';
    }

    execute(action, state) {
        this.undoStack.push({ action, prevState: this.currentState });
        this.currentState = state;
        this.redoStack.clear();
        return `Executed: ${action} → "${state}"`;
    }

    undo() {
        if (this.undoStack.isEmpty()) {
            return 'Nothing to undo';
        }

        const { action, prevState } = this.undoStack.pop();
        this.redoStack.push({ action, nextState: this.currentState });
        this.currentState = prevState;

        return `Undid: ${action} → "${this.currentState}"`;
    }

    redo() {
        if (this.redoStack.isEmpty()) {
            return 'Nothing to redo';
        }

        const { action, nextState } = this.redoStack.pop();
        this.undoStack.push({ action, prevState: this.currentState });
        this.currentState = nextState;

        return `Redid: ${action} → "${this.currentState}"`;
    }
}

const editor = new UndoRedoManager();
console.log(editor.execute('Type "Hello"', 'Hello'));
console.log(editor.execute('Type " World"', 'Hello World'));
console.log(editor.execute('Type "!"', 'Hello World!'));
console.log(editor.undo());
console.log(editor.undo());
console.log(editor.redo());
console.log('Current state:', `"${editor.currentState}"`);
console.log();

// ==================== Example 6: Event Log ====================
console.log('6. Event Log with Filtering');
console.log('---------------------------');

class EventLogger {
    constructor() {
        this.events = new SinglyLinkedList();
        this.eventsByType = new HashMap();
    }

    log(type, message) {
        const timestamp = new Date().toISOString();
        const event = { type, message, timestamp };

        this.events.append(event);

        if (!this.eventsByType.has(type)) {
            this.eventsByType.set(type, []);
        }
        this.eventsByType.get(type).push(event);

        return `[${type}] ${message}`;
    }

    getEventsByType(type) {
        return this.eventsByType.get(type) || [];
    }

    getAllEvents() {
        return this.events.toArray();
    }
}

const logger = new EventLogger();
logger.log('INFO', 'Application started');
logger.log('ERROR', 'Connection failed');
logger.log('INFO', 'Retrying connection');
logger.log('WARN', 'High memory usage');
logger.log('INFO', 'Connection established');

console.log('All events:');
logger.getAllEvents().forEach(e => {
    console.log(`  [${e.type}] ${e.message}`);
});

console.log('\nERROR events only:');
logger.getEventsByType('ERROR').forEach(e => {
    console.log(`  ${e.message}`);
});
console.log();

console.log('=== Real-World Examples Complete! ===');
