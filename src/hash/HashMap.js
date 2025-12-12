/**
 * Hash Map
 * 
 * A data structure that maps keys to values using a hash function.
 * Handles collisions using chaining (linked lists).
 * 
 * Time Complexity (average case):
 * - Get: O(1)
 * - Set: O(1)
 * - Delete: O(1)
 * - Has: O(1)
 * 
 * Time Complexity (worst case - all collisions):
 * - All operations: O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Load factor: n / capacity
 * Resizes when load factor exceeds threshold (default 0.75)
 */

export default class HashMap {
    constructor(initialCapacity = 16, loadFactorThreshold = 0.75) {
        this.capacity = initialCapacity;
        this.loadFactorThreshold = loadFactorThreshold;
        this.size = 0;
        this.buckets = new Array(this.capacity);
    }

    /**
     * Hash function - converts key to array index
     * Time: O(k) where k is key length
     * @private
     */
    _hash(key) {
        let hash = 0;
        const str = String(key);

        for (let i = 0; i < str.length; i++) {
            hash = (hash << 5) - hash + str.charCodeAt(i);
            hash = hash & hash; // Convert to 32-bit integer
        }

        return Math.abs(hash) % this.capacity;
    }

    /**
     * Set key-value pair
     * Time: O(1) average, O(n) worst case
     */
    set(key, value) {
        const index = this._hash(key);

        if (!this.buckets[index]) {
            this.buckets[index] = [];
        }

        const bucket = this.buckets[index];

        // Check if key already exists
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                bucket[i].value = value;
                return this;
            }
        }

        // Add new key-value pair
        bucket.push({ key, value });
        this.size++;

        // Check if resize is needed
        if (this.size / this.capacity > this.loadFactorThreshold) {
            this._resize();
        }

        return this;
    }

    /**
     * Get value by key
     * Time: O(1) average, O(n) worst case
     */
    get(key) {
        const index = this._hash(key);
        const bucket = this.buckets[index];

        if (!bucket) {
            return undefined;
        }

        for (const entry of bucket) {
            if (entry.key === key) {
                return entry.value;
            }
        }

        return undefined;
    }

    /**
     * Check if key exists
     * Time: O(1) average, O(n) worst case
     */
    has(key) {
        return this.get(key) !== undefined;
    }

    /**
     * Delete key-value pair
     * Time: O(1) average, O(n) worst case
     */
    delete(key) {
        const index = this._hash(key);
        const bucket = this.buckets[index];

        if (!bucket) {
            return false;
        }

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                bucket.splice(i, 1);
                this.size--;
                return true;
            }
        }

        return false;
    }

    /**
     * Get all keys
     * Time: O(n)
     */
    keys() {
        const keys = [];

        for (const bucket of this.buckets) {
            if (bucket) {
                for (const entry of bucket) {
                    keys.push(entry.key);
                }
            }
        }

        return keys;
    }

    /**
     * Get all values
     * Time: O(n)
     */
    values() {
        const values = [];

        for (const bucket of this.buckets) {
            if (bucket) {
                for (const entry of bucket) {
                    values.push(entry.value);
                }
            }
        }

        return values;
    }

    /**
     * Get all entries as [key, value] pairs
     * Time: O(n)
     */
    entries() {
        const entries = [];

        for (const bucket of this.buckets) {
            if (bucket) {
                for (const entry of bucket) {
                    entries.push([entry.key, entry.value]);
                }
            }
        }

        return entries;
    }

    /**
     * Clear all entries
     * Time: O(1)
     */
    clear() {
        this.buckets = new Array(this.capacity);
        this.size = 0;
    }

    /**
     * Get number of entries
     * Time: O(1)
     */
    getSize() {
        return this.size;
    }

    /**
     * Check if map is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.size === 0;
    }

    /**
     * Resize and rehash all entries
     * Time: O(n)
     * @private
     */
    _resize() {
        const oldBuckets = this.buckets;
        this.capacity *= 2;
        this.buckets = new Array(this.capacity);
        this.size = 0;

        // Rehash all entries
        for (const bucket of oldBuckets) {
            if (bucket) {
                for (const entry of bucket) {
                    this.set(entry.key, entry.value);
                }
            }
        }
    }

    /**
     * Get load factor
     * Time: O(1)
     */
    loadFactor() {
        return this.size / this.capacity;
    }

    /**
     * Get statistics about the hash map
     * Time: O(n)
     */
    getStats() {
        let maxChainLength = 0;
        let usedBuckets = 0;
        let totalChainLength = 0;

        for (const bucket of this.buckets) {
            if (bucket && bucket.length > 0) {
                usedBuckets++;
                totalChainLength += bucket.length;
                maxChainLength = Math.max(maxChainLength, bucket.length);
            }
        }

        return {
            size: this.size,
            capacity: this.capacity,
            loadFactor: this.loadFactor(),
            usedBuckets,
            maxChainLength,
            avgChainLength: usedBuckets > 0 ? totalChainLength / usedBuckets : 0
        };
    }

    /**
     * Iterate over entries
     */
    forEach(callback) {
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const entry of bucket) {
                    callback(entry.value, entry.key, this);
                }
            }
        }
    }

    /**
     * Iterator support
     */
    *[Symbol.iterator]() {
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const entry of bucket) {
                    yield [entry.key, entry.value];
                }
            }
        }
    }

    /**
     * String representation
     */
    toString() {
        const entries = this.entries()
            .map(([k, v]) => `${k}: ${v}`)
            .join(', ');
        return `HashMap { ${entries} }`;
    }

    /**
     * Create from object
     * Time: O(n)
     */
    static fromObject(obj) {
        const map = new HashMap();

        for (const [key, value] of Object.entries(obj)) {
            map.set(key, value);
        }

        return map;
    }

    /**
     * Convert to object
     * Time: O(n)
     */
    toObject() {
        const obj = {};

        for (const [key, value] of this) {
            obj[key] = value;
        }

        return obj;
    }
}
