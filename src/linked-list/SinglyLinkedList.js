/**
 * Node class for Singly Linked List
 */
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

/**
 * Singly Linked List
 * 
 * A linear data structure where each element points to the next element.
 * Efficient insertions/deletions when you have a reference to the node.
 * 
 * Time Complexity:
 * - Access: O(n)
 * - Search: O(n)
 * - Insertion (at head): O(1)
 * - Insertion (at tail): O(1) with tail pointer
 * - Insertion (at index): O(n)
 * - Deletion (at head): O(1)
 * - Deletion (at tail): O(n)
 * - Deletion (at index): O(n)
 * 
 * Space Complexity: O(n)
 */

export default class SinglyLinkedList {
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
        let current = this.head;

        // Navigate to node before insertion point
        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        newNode.next = current.next;
        current.next = newNode;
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
        this.head = this.head.next;
        this.length--;

        if (this.isEmpty()) {
            this.tail = null;
        }

        return data;
    }

    /**
     * Remove element from the end
     * Time: O(n) - need to traverse to second-to-last node
     */
    removeLast() {
        if (this.isEmpty()) {
            throw new Error('List is empty');
        }

        if (this.length === 1) {
            const data = this.head.data;
            this.head = null;
            this.tail = null;
            this.length = 0;
            return data;
        }

        let current = this.head;
        while (current.next !== this.tail) {
            current = current.next;
        }

        const data = this.tail.data;
        current.next = null;
        this.tail = current;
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

        let current = this.head;

        // Navigate to node before removal point
        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        const data = current.next.data;
        current.next = current.next.next;

        if (index === this.length - 1) {
            this.tail = current;
        }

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

        if (this.head.data === value) {
            this.removeFirst();
            return true;
        }

        let current = this.head;

        while (current.next !== null) {
            if (current.next.data === value) {
                if (current.next === this.tail) {
                    this.tail = current;
                }
                current.next = current.next.next;
                this.length--;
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

        let current = this.head;
        for (let i = 0; i < index; i++) {
            current = current.next;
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

        let prev = null;
        let current = this.head;
        this.tail = this.head;

        while (current !== null) {
            const next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }

        this.head = prev;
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
     * Convert to array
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
     * String representation
     */
    toString() {
        return this.toArray().join(' -> ');
    }

    /**
     * Iterate through the list
     */
    *[Symbol.iterator]() {
        let current = this.head;
        while (current !== null) {
            yield current.data;
            current = current.next;
        }
    }
}

// Export Node class for testing purposes
export { Node };
