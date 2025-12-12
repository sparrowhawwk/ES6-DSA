/**
 * Dynamic Array
 * 
 * A resizable array that automatically grows when capacity is reached.
 * Demonstrates amortized O(1) append operations through doubling strategy.
 * 
 * Time Complexity:
 * - Access: O(1)
 * - Search: O(n)
 * - Insertion (at end): O(1) amortized
 * - Insertion (at index): O(n)
 * - Deletion (from end): O(1)
 * - Deletion (at index): O(n)
 * 
 * Space Complexity: O(n)
 */

export default class DynamicArray {
    constructor(capacity = 2) {
        this.capacity = capacity;
        this.length = 0;
        this.data = new Array(capacity);
    }

    /**
     * Get element at index
     * Time: O(1)
     */
    get(index) {
        if (index < 0 || index >= this.length) {
            throw new Error('Index out of bounds');
        }
        return this.data[index];
    }

    /**
     * Set element at index
     * Time: O(1)
     */
    set(index, value) {
        if (index < 0 || index >= this.length) {
            throw new Error('Index out of bounds');
        }
        this.data[index] = value;
    }

    /**
     * Add element to the end
     * Time: O(1) amortized
     */
    push(value) {
        if (this.length === this.capacity) {
            this._resize();
        }
        this.data[this.length] = value;
        this.length++;
    }

    /**
     * Remove and return last element
     * Time: O(1)
     */
    pop() {
        if (this.length === 0) {
            throw new Error('Array is empty');
        }
        const value = this.data[this.length - 1];
        this.data[this.length - 1] = undefined;
        this.length--;

        // Optional: shrink array if using only 1/4 of capacity
        if (this.length > 0 && this.length === Math.floor(this.capacity / 4)) {
            this._shrink();
        }

        return value;
    }

    /**
     * Insert element at specific index
     * Time: O(n) - need to shift elements
     */
    insert(index, value) {
        if (index < 0 || index > this.length) {
            throw new Error('Index out of bounds');
        }

        if (this.length === this.capacity) {
            this._resize();
        }

        // Shift elements to the right
        for (let i = this.length; i > index; i--) {
            this.data[i] = this.data[i - 1];
        }

        this.data[index] = value;
        this.length++;
    }

    /**
     * Remove element at specific index
     * Time: O(n) - need to shift elements
     */
    remove(index) {
        if (index < 0 || index >= this.length) {
            throw new Error('Index out of bounds');
        }

        const value = this.data[index];

        // Shift elements to the left
        for (let i = index; i < this.length - 1; i++) {
            this.data[i] = this.data[i + 1];
        }

        this.data[this.length - 1] = undefined;
        this.length--;

        return value;
    }

    /**
     * Find index of first occurrence of value
     * Time: O(n)
     */
    indexOf(value) {
        for (let i = 0; i < this.length; i++) {
            if (this.data[i] === value) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Check if array contains value
     * Time: O(n)
     */
    contains(value) {
        return this.indexOf(value) !== -1;
    }

    /**
     * Get current size of array
     * Time: O(1)
     */
    size() {
        return this.length;
    }

    /**
     * Check if array is empty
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
        this.data = new Array(this.capacity);
        this.length = 0;
    }

    /**
     * Convert to regular JavaScript array
     * Time: O(n)
     */
    toArray() {
        const result = new Array(this.length);
        for (let i = 0; i < this.length; i++) {
            result[i] = this.data[i];
        }
        return result;
    }

    /**
     * Double the capacity when full
     * Time: O(n) - but amortized O(1) for push
     * @private
     */
    _resize() {
        this.capacity *= 2;
        const newData = new Array(this.capacity);
        for (let i = 0; i < this.length; i++) {
            newData[i] = this.data[i];
        }
        this.data = newData;
    }

    /**
     * Halve the capacity when using only 1/4
     * Time: O(n)
     * @private
     */
    _shrink() {
        this.capacity = Math.floor(this.capacity / 2);
        const newData = new Array(this.capacity);
        for (let i = 0; i < this.length; i++) {
            newData[i] = this.data[i];
        }
        this.data = newData;
    }

    /**
     * String representation
     */
    toString() {
        return `[${this.toArray().join(', ')}]`;
    }
}
