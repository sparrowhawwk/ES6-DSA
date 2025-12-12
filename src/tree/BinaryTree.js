/**
 * TreeNode class for Binary Tree
 */
class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

/**
 * Binary Tree
 * 
 * A tree data structure where each node has at most two children.
 * Provides various traversal methods and tree properties.
 * 
 * Time Complexity:
 * - Insertion: O(n) - without specific order
 * - Search: O(n)
 * - Traversal: O(n)
 * - Height: O(n)
 * 
 * Space Complexity: O(n)
 */

export default class BinaryTree {
    constructor() {
        this.root = null;
    }

    /**
     * Insert using level-order (breadth-first)
     * Time: O(n)
     */
    insert(data) {
        const newNode = new TreeNode(data);

        if (this.root === null) {
            this.root = newNode;
            return;
        }

        const queue = [this.root];

        while (queue.length > 0) {
            const current = queue.shift();

            if (current.left === null) {
                current.left = newNode;
                return;
            } else {
                queue.push(current.left);
            }

            if (current.right === null) {
                current.right = newNode;
                return;
            } else {
                queue.push(current.right);
            }
        }
    }

    /**
     * Inorder Traversal: Left -> Root -> Right
     * Time: O(n), Space: O(h) where h is height
     */
    inorder(node = this.root, result = []) {
        if (node !== null) {
            this.inorder(node.left, result);
            result.push(node.data);
            this.inorder(node.right, result);
        }
        return result;
    }

    /**
     * Preorder Traversal: Root -> Left -> Right
     * Time: O(n), Space: O(h)
     */
    preorder(node = this.root, result = []) {
        if (node !== null) {
            result.push(node.data);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
        return result;
    }

    /**
     * Postorder Traversal: Left -> Right -> Root
     * Time: O(n), Space: O(h)
     */
    postorder(node = this.root, result = []) {
        if (node !== null) {
            this.postorder(node.left, result);
            this.postorder(node.right, result);
            result.push(node.data);
        }
        return result;
    }

    /**
     * Level Order Traversal: Breadth-first
     * Time: O(n), Space: O(w) where w is max width
     */
    levelOrder() {
        if (this.root === null) {
            return [];
        }

        const result = [];
        const queue = [this.root];

        while (queue.length > 0) {
            const current = queue.shift();
            result.push(current.data);

            if (current.left !== null) {
                queue.push(current.left);
            }
            if (current.right !== null) {
                queue.push(current.right);
            }
        }

        return result;
    }

    /**
     * Level Order by levels (2D array)
     * Time: O(n), Space: O(w)
     */
    levelOrderByLevels() {
        if (this.root === null) {
            return [];
        }

        const result = [];
        const queue = [this.root];

        while (queue.length > 0) {
            const levelSize = queue.length;
            const currentLevel = [];

            for (let i = 0; i < levelSize; i++) {
                const node = queue.shift();
                currentLevel.push(node.data);

                if (node.left !== null) {
                    queue.push(node.left);
                }
                if (node.right !== null) {
                    queue.push(node.right);
                }
            }

            result.push(currentLevel);
        }

        return result;
    }

    /**
     * Search for a value
     * Time: O(n)
     */
    search(data, node = this.root) {
        if (node === null) {
            return false;
        }

        if (node.data === data) {
            return true;
        }

        return this.search(data, node.left) || this.search(data, node.right);
    }

    /**
     * Get height of tree
     * Time: O(n)
     */
    height(node = this.root) {
        if (node === null) {
            return -1; // Height of empty tree is -1
        }

        return 1 + Math.max(this.height(node.left), this.height(node.right));
    }

    /**
     * Get number of nodes
     * Time: O(n)
     */
    size(node = this.root) {
        if (node === null) {
            return 0;
        }

        return 1 + this.size(node.left) + this.size(node.right);
    }

    /**
     * Check if tree is balanced
     * A tree is balanced if height difference between subtrees is at most 1
     * Time: O(n)
     */
    isBalanced(node = this.root) {
        if (node === null) {
            return true;
        }

        const leftHeight = this.height(node.left);
        const rightHeight = this.height(node.right);

        if (Math.abs(leftHeight - rightHeight) > 1) {
            return false;
        }

        return this.isBalanced(node.left) && this.isBalanced(node.right);
    }

    /**
     * Count leaf nodes
     * Time: O(n)
     */
    countLeaves(node = this.root) {
        if (node === null) {
            return 0;
        }

        if (node.left === null && node.right === null) {
            return 1;
        }

        return this.countLeaves(node.left) + this.countLeaves(node.right);
    }

    /**
     * Get maximum value in tree
     * Time: O(n)
     */
    findMax(node = this.root) {
        if (node === null) {
            return -Infinity;
        }

        return Math.max(
            node.data,
            this.findMax(node.left),
            this.findMax(node.right)
        );
    }

    /**
     * Get minimum value in tree
     * Time: O(n)
     */
    findMin(node = this.root) {
        if (node === null) {
            return Infinity;
        }

        return Math.min(
            node.data,
            this.findMin(node.left),
            this.findMin(node.right)
        );
    }

    /**
     * Check if tree is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.root === null;
    }

    /**
     * Clear the tree
     * Time: O(1)
     */
    clear() {
        this.root = null;
    }

    /**
     * Create tree from array (level-order)
     * Time: O(n)
     */
    static fromArray(arr) {
        const tree = new BinaryTree();

        for (const value of arr) {
            if (value !== null) {
                tree.insert(value);
            }
        }

        return tree;
    }

    /**
     * String representation (tree structure)
     */
    toString() {
        return this._buildString(this.root, '', true);
    }

    /**
     * Helper to build tree string representation
     * @private
     */
    _buildString(node, prefix, isTail) {
        if (node === null) {
            return '';
        }

        let result = prefix + (isTail ? '└── ' : '├── ') + node.data + '\n';

        const children = [];
        if (node.left !== null) children.push(node.left);
        if (node.right !== null) children.push(node.right);

        for (let i = 0; i < children.length; i++) {
            const isLast = i === children.length - 1;
            result += this._buildString(
                children[i],
                prefix + (isTail ? '    ' : '│   '),
                isLast
            );
        }

        return result;
    }
}

// Export TreeNode for testing and extension
export { TreeNode };
