/**
 * Hash Set
 * 
 * A collection of unique values using a hash table.
 * Built on top of HashMap for efficient operations.
 * 
 * Time Complexity (average case):
 * - Add: O(1)
 * - Has: O(1)
 * - Delete: O(1)
 * 
 * Time Complexity (worst case):
 * - All operations: O(n)
 * 
 * Space Complexity: O(n)
 */

import HashMap from './HashMap.js';

export default class HashSet {
    constructor(initialCapacity = 16) {
        this.map = new HashMap(initialCapacity);
    }

    /**
     * Add value to set
     * Time: O(1) average
     */
    add(value) {
        this.map.set(value, true);
        return this;
    }

    /**
     * Check if set contains value
     * Time: O(1) average
     */
    has(value) {
        return this.map.has(value);
    }

    /**
     * Remove value from set
     * Time: O(1) average
     */
    delete(value) {
        return this.map.delete(value);
    }

    /**
     * Get all values
     * Time: O(n)
     */
    values() {
        return this.map.keys();
    }

    /**
     * Get size of set
     * Time: O(1)
     */
    size() {
        return this.map.getSize();
    }

    /**
     * Check if set is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.map.isEmpty();
    }

    /**
     * Clear all values
     * Time: O(1)
     */
    clear() {
        this.map.clear();
    }

    /**
     * Union with another set (returns new set)
     * Time: O(n + m)
     */
    union(otherSet) {
        const result = new HashSet();

        for (const value of this) {
            result.add(value);
        }

        for (const value of otherSet) {
            result.add(value);
        }

        return result;
    }

    /**
     * Intersection with another set (returns new set)
     * Time: O(min(n, m))
     */
    intersection(otherSet) {
        const result = new HashSet();

        // Iterate over smaller set for efficiency
        const [smaller, larger] = this.size() < otherSet.size()
            ? [this, otherSet]
            : [otherSet, this];

        for (const value of smaller) {
            if (larger.has(value)) {
                result.add(value);
            }
        }

        return result;
    }

    /**
     * Difference with another set (values in this but not in other)
     * Time: O(n)
     */
    difference(otherSet) {
        const result = new HashSet();

        for (const value of this) {
            if (!otherSet.has(value)) {
                result.add(value);
            }
        }

        return result;
    }

    /**
     * Symmetric difference (values in either set but not both)
     * Time: O(n + m)
     */
    symmetricDifference(otherSet) {
        const result = new HashSet();

        for (const value of this) {
            if (!otherSet.has(value)) {
                result.add(value);
            }
        }

        for (const value of otherSet) {
            if (!this.has(value)) {
                result.add(value);
            }
        }

        return result;
    }

    /**
     * Check if this is a subset of another set
     * Time: O(n)
     */
    isSubsetOf(otherSet) {
        if (this.size() > otherSet.size()) {
            return false;
        }

        for (const value of this) {
            if (!otherSet.has(value)) {
                return false;
            }
        }

        return true;
    }

    /**
     * Check if this is a superset of another set
     * Time: O(m)
     */
    isSupersetOf(otherSet) {
        return otherSet.isSubsetOf(this);
    }

    /**
     * Check if sets are disjoint (no common elements)
     * Time: O(min(n, m))
     */
    isDisjointFrom(otherSet) {
        const [smaller, larger] = this.size() < otherSet.size()
            ? [this, otherSet]
            : [otherSet, this];

        for (const value of smaller) {
            if (larger.has(value)) {
                return false;
            }
        }

        return true;
    }

    /**
     * Check if sets are equal
     * Time: O(n)
     */
    equals(otherSet) {
        if (this.size() !== otherSet.size()) {
            return false;
        }

        for (const value of this) {
            if (!otherSet.has(value)) {
                return false;
            }
        }

        return true;
    }

    /**
     * Convert to array
     * Time: O(n)
     */
    toArray() {
        return this.values();
    }

    /**
     * Iterate over values
     */
    forEach(callback) {
        for (const value of this) {
            callback(value, value, this);
        }
    }

    /**
     * Map values to new set
     * Time: O(n)
     */
    map(callback) {
        const result = new HashSet();

        for (const value of this) {
            result.add(callback(value));
        }

        return result;
    }

    /**
     * Filter values
     * Time: O(n)
     */
    filter(callback) {
        const result = new HashSet();

        for (const value of this) {
            if (callback(value)) {
                result.add(value);
            }
        }

        return result;
    }

    /**
     * Check if any value satisfies condition
     * Time: O(n)
     */
    some(callback) {
        for (const value of this) {
            if (callback(value)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Check if all values satisfy condition
     * Time: O(n)
     */
    every(callback) {
        for (const value of this) {
            if (!callback(value)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Clone the set
     * Time: O(n)
     */
    clone() {
        const newSet = new HashSet();

        for (const value of this) {
            newSet.add(value);
        }

        return newSet;
    }

    /**
     * Iterator support
     */
    *[Symbol.iterator]() {
        for (const value of this.map.keys()) {
            yield value;
        }
    }

    /**
     * String representation
     */
    toString() {
        return `HashSet { ${this.toArray().join(', ')} }`;
    }

    /**
     * Create from array
     * Time: O(n)
     */
    static fromArray(arr) {
        const set = new HashSet();

        for (const value of arr) {
            set.add(value);
        }

        return set;
    }

    /**
     * Create from iterable
     * Time: O(n)
     */
    static from(iterable) {
        const set = new HashSet();

        for (const value of iterable) {
            set.add(value);
        }

        return set;
    }
}
