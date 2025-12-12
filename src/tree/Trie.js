/**
 * TrieNode class
 */
class TrieNode {
    constructor() {
        this.children = new Map(); // char -> TrieNode
        this.isEndOfWord = false;
        this.data = null; // Optional: store associated data
    }
}

/**
 * Trie (Prefix Tree)
 * 
 * A tree-like data structure for storing strings efficiently.
 * Each node represents a character, paths represent words.
 * 
 * Time Complexity (m = length of word, n = number of words):
 * - Insert: O(m)
 * - Search: O(m)
 * - StartsWith: O(m)
 * - Delete: O(m)
 * - Space: O(ALPHABET_SIZE * m * n) worst case
 * 
 * Common uses: Autocomplete, spell checker, IP routing, word games
 */

export default class Trie {
    constructor() {
        this.root = new TrieNode();
        this.wordCount = 0;
    }

    /**
     * Insert a word into the trie
     * Time: O(m) where m is word length
     */
    insert(word, data = null) {
        let node = this.root;

        for (const char of word) {
            if (!node.children.has(char)) {
                node.children.set(char, new TrieNode());
            }
            node = node.children.get(char);
        }

        if (!node.isEndOfWord) {
            this.wordCount++;
        }

        node.isEndOfWord = true;
        if (data !== null) {
            node.data = data;
        }
    }

    /**
     * Search for exact match of word
     * Time: O(m)
     */
    search(word) {
        const node = this._findNode(word);
        return node !== null && node.isEndOfWord;
    }

    /**
     * Check if any word starts with given prefix
     * Time: O(m)
     */
    startsWith(prefix) {
        return this._findNode(prefix) !== null;
    }

    /**
     * Get data associated with word
     * Time: O(m)
     */
    getData(word) {
        const node = this._findNode(word);
        return node && node.isEndOfWord ? node.data : null;
    }

    /**
     * Find node at end of word/prefix
     * Time: O(m)
     * @private
     */
    _findNode(word) {
        let node = this.root;

        for (const char of word) {
            if (!node.children.has(char)) {
                return null;
            }
            node = node.children.get(char);
        }

        return node;
    }

    /**
     * Delete a word from the trie
     * Time: O(m)
     */
    delete(word) {
        return this._deleteHelper(this.root, word, 0);
    }

    /**
     * Helper method for deletion
     * @private
     */
    _deleteHelper(node, word, index) {
        if (index === word.length) {
            // Reached end of word
            if (!node.isEndOfWord) {
                return false; // Word doesn't exist
            }

            node.isEndOfWord = false;
            node.data = null;
            this.wordCount--;

            // Delete node if it has no children
            return node.children.size === 0;
        }

        const char = word[index];
        const childNode = node.children.get(char);

        if (!childNode) {
            return false; // Word doesn't exist
        }

        const shouldDeleteChild = this._deleteHelper(childNode, word, index + 1);

        if (shouldDeleteChild) {
            node.children.delete(char);
            // Delete current node if it has no children and is not end of another word
            return node.children.size === 0 && !node.isEndOfWord;
        }

        return false;
    }

    /**
     * Get all words with given prefix
     * Time: O(p + n) where p is prefix length, n is number of results
     */
    getWordsWithPrefix(prefix) {
        const results = [];
        const node = this._findNode(prefix);

        if (node === null) {
            return results;
        }

        this._collectWords(node, prefix, results);
        return results;
    }

    /**
     * Collect all words starting from a node
     * @private
     */
    _collectWords(node, prefix, results) {
        if (node.isEndOfWord) {
            results.push(prefix);
        }

        for (const [char, childNode] of node.children) {
            this._collectWords(childNode, prefix + char, results);
        }
    }

    /**
     * Get all words in trie
     * Time: O(n) where n is total characters
     */
    getAllWords() {
        return this.getWordsWithPrefix('');
    }

    /**
     * Autocomplete suggestions
     * Time: O(p + n)
     */
    autocomplete(prefix, limit = 10) {
        const words = this.getWordsWithPrefix(prefix);
        return words.slice(0, limit);
    }

    /**
     * Count words with given prefix
     * Time: O(p + n)
     */
    countWordsWithPrefix(prefix) {
        const node = this._findNode(prefix);

        if (node === null) {
            return 0;
        }

        return this._countWords(node);
    }

    /**
     * Count all words from a node
     * @private
     */
    _countWords(node) {
        let count = node.isEndOfWord ? 1 : 0;

        for (const childNode of node.children.values()) {
            count += this._countWords(childNode);
        }

        return count;
    }

    /**
     * Find longest common prefix of all words
     * Time: O(m) where m is length of shortest word
     */
    longestCommonPrefix() {
        let prefix = '';
        let node = this.root;

        while (node.children.size === 1 && !node.isEndOfWord) {
            const [char, childNode] = node.children.entries().next().value;
            prefix += char;
            node = childNode;
        }

        return prefix;
    }

    /**
     * Check if word can be formed by concatenating other words in trie
     * Time: O(m^2) where m is word length
     */
    isWordBreakable(word) {
        const dp = new Array(word.length + 1).fill(false);
        dp[0] = true;

        for (let i = 1; i <= word.length; i++) {
            for (let j = 0; j < i; j++) {
                if (dp[j] && this.search(word.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }

        return dp[word.length];
    }

    /**
     * Get number of words in trie
     * Time: O(1)
     */
    size() {
        return this.wordCount;
    }

    /**
     * Check if trie is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.wordCount === 0;
    }

    /**
     * Clear the trie
     * Time: O(1)
     */
    clear() {
        this.root = new TrieNode();
        this.wordCount = 0;
    }

    /**
     * Wildcard search (. matches any character)
     * Time: O(m * ALPHABET_SIZE) worst case
     */
    searchWithWildcard(word) {
        return this._searchWildcardHelper(this.root, word, 0);
    }

    /**
     * Helper for wildcard search
     * @private
     */
    _searchWildcardHelper(node, word, index) {
        if (index === word.length) {
            return node.isEndOfWord;
        }

        const char = word[index];

        if (char === '.') {
            // Wildcard: try all children
            for (const childNode of node.children.values()) {
                if (this._searchWildcardHelper(childNode, word, index + 1)) {
                    return true;
                }
            }
            return false;
        } else {
            // Regular character
            const childNode = node.children.get(char);
            if (!childNode) {
                return false;
            }
            return this._searchWildcardHelper(childNode, word, index + 1);
        }
    }

    /**
     * Get visual representation of trie
     */
    toString() {
        return this._buildString(this.root, '', '');
    }

    /**
     * Helper to build string representation
     * @private
     */
    _buildString(node, prefix, char) {
        let result = '';

        if (char) {
            result += prefix + char + (node.isEndOfWord ? ' *' : '') + '\n';
        }

        const children = Array.from(node.children.entries());

        for (let i = 0; i < children.length; i++) {
            const [childChar, childNode] = children[i];
            const isLast = i === children.length - 1;
            const newPrefix = prefix + (char ? (isLast ? '  ' : '│ ') : '');
            result += this._buildString(childNode, newPrefix, childChar);
        }

        return result;
    }
}

// Export TrieNode for testing
export { TrieNode };
