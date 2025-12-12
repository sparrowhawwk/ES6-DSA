/**
 * Node class for Doubly Linked List
 */
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

/**
 * Doubly Linked List
 * 
 * A linear data structure where each element has pointers to both next and previous elements.
 * Allows bidirectional traversal and more efficient operations than singly linked lists.
 * 
 * Time Complexity:
 * - Access: O(n)
 * - Search: O(n)
 * - Insertion (at head/tail): O(1)
 * - Insertion (at index): O(n)
 * - Deletion (at head/tail): O(1)
 * - Deletion (at index): O(n)
 * 
 * Space Complexity: O(n) - extra space for prev pointers
 */

export default class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    /**
     * Add element to the end of the list
     * Time: O(1)
     */
    append(data) {
        const newNode = new Node(data);

        if (this.isEmpty()) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
        }

        this.length++;
    }

    /**
     * Add element to the beginning of the list
     * Time: O(1)
     */
    prepend(data) {
        const newNode = new Node(data);

        if (this.isEmpty()) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }

        this.length++;
    }

    /**
     * Insert element at specific index
     * Time: O(n)
     */
    insertAt(index, data) {
        if (index < 0 || index > this.length) {
            throw new Error('Index out of bounds');
        }

        if (index === 0) {
            this.prepend(data);
            return;
        }

        if (index === this.length) {
            this.append(data);
            return;
        }

        const newNode = new Node(data);
        let current;

        // Optimize: traverse from head or tail depending on index
        if (index < this.length / 2) {
            current = this.head;
            for (let i = 0; i < index; i++) {
                current = current.next;
            }
        } else {
            current = this.tail;
            for (let i = this.length - 1; i > index; i--) {
                current = current.prev;
            }
        }

        newNode.prev = current.prev;
        newNode.next = current;
        current.prev.next = newNode;
        current.prev = newNode;

        this.length++;
    }

    /**
     * Remove element from the beginning
     * Time: O(1)
     */
    removeFirst() {
        if (this.isEmpty()) {
            throw new Error('List is empty');
        }

        const data = this.head.data;

        if (this.length === 1) {
            this.head = null;
            this.tail = null;
        } else {
            this.head = this.head.next;
            this.head.prev = null;
        }

        this.length--;
        return data;
    }

    /**
     * Remove element from the end
     * Time: O(1) - advantage of doubly linked list!
     */
    removeLast() {
        if (this.isEmpty()) {
            throw new Error('List is empty');
        }

        const data = this.tail.data;

        if (this.length === 1) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }

        this.length--;
        return data;
    }

    /**
     * Remove element at specific index
     * Time: O(n)
     */
    removeAt(index) {
        if (index < 0 || index >= this.length) {
            throw new Error('Index out of bounds');
        }

        if (index === 0) {
            return this.removeFirst();
        }

        if (index === this.length - 1) {
            return this.removeLast();
        }

        let current;

        // Optimize: traverse from head or tail depending on index
        if (index < this.length / 2) {
            current = this.head;
            for (let i = 0; i < index; i++) {
                current = current.next;
            }
        } else {
            current = this.tail;
            for (let i = this.length - 1; i > index; i--) {
                current = current.prev;
            }
        }

        const data = current.data;
        current.prev.next = current.next;
        current.next.prev = current.prev;

        this.length--;
        return data;
    }

    /**
     * Remove first occurrence of value
     * Time: O(n)
     */
    remove(value) {
        if (this.isEmpty()) {
            return false;
        }

        let current = this.head;

        while (current !== null) {
            if (current.data === value) {
                if (current === this.head) {
                    this.removeFirst();
                } else if (current === this.tail) {
                    this.removeLast();
                } else {
                    current.prev.next = current.next;
                    current.next.prev = current.prev;
                    this.length--;
                }
                return true;
            }
            current = current.next;
        }

        return false;
    }

    /**
     * Get element at specific index
     * Time: O(n)
     */
    get(index) {
        if (index < 0 || index >= this.length) {
            throw new Error('Index out of bounds');
        }

        let current;

        // Optimize: traverse from head or tail depending on index
        if (index < this.length / 2) {
            current = this.head;
            for (let i = 0; i < index; i++) {
                current = current.next;
            }
        } else {
            current = this.tail;
            for (let i = this.length - 1; i > index; i--) {
                current = current.prev;
            }
        }

        return current.data;
    }

    /**
     * Find first node containing value
     * Time: O(n)
     */
    find(value) {
        let current = this.head;
        let index = 0;

        while (current !== null) {
            if (current.data === value) {
                return { data: current.data, index };
            }
            current = current.next;
            index++;
        }

        return null;
    }

    /**
     * Check if list contains value
     * Time: O(n)
     */
    contains(value) {
        return this.find(value) !== null;
    }

    /**
     * Reverse the linked list in place
     * Time: O(n), Space: O(1)
     */
    reverse() {
        if (this.length <= 1) {
            return;
        }

        let current = this.head;
        let temp = null;

        // Swap next and prev for all nodes
        while (current !== null) {
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            current = current.prev; // Move to next (which was prev before swap)
        }

        // Swap head and tail
        temp = this.head;
        this.head = this.tail;
        this.tail = temp;
    }

    /**
     * Get the size of the list
     * Time: O(1)
     */
    size() {
        return this.length;
    }

    /**
     * Check if list is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.length === 0;
    }

    /**
     * Clear all elements
     * Time: O(1)
     */
    clear() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    /**
     * Convert to array (forward direction)
     * Time: O(n)
     */
    toArray() {
        const result = [];
        let current = this.head;

        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }

        return result;
    }

    /**
     * Convert to array (backward direction)
     * Time: O(n)
     */
    toArrayReverse() {
        const result = [];
        let current = this.tail;

        while (current !== null) {
            result.push(current.data);
            current = current.prev;
        }

        return result;
    }

    /**
     * String representation
     */
    toString() {
        return this.toArray().join(' <-> ');
    }

    /**
     * Forward iterator
     */
    *[Symbol.iterator]() {
        let current = this.head;
        while (current !== null) {
            yield current.data;
            current = current.next;
        }
    }

    /**
     * Backward iterator
     */
    *reverseIterator() {
        let current = this.tail;
        while (current !== null) {
            yield current.data;
            current = current.prev;
        }
    }
}

// Export Node class for testing purposes
export { Node };
