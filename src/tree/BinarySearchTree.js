/**
 * TreeNode class for BST
 */
class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

/**
 * Binary Search Tree
 * 
 * A binary tree where:
 * - Left subtree contains only nodes with keys less than parent
 * - Right subtree contains only nodes with keys greater than parent
 * - Both subtrees are also BSTs
 * 
 * Time Complexity (balanced):
 * - Search: O(log n)
 * - Insertion: O(log n)
 * - Deletion: O(log n)
 * - Min/Max: O(log n)
 * 
 * Time Complexity (worst case - skewed):
 * - All operations: O(n)
 * 
 * Space Complexity: O(n)
 */

export default class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    /**
     * Insert a value into the BST
     * Time: O(log n) average, O(n) worst case
     */
    insert(data) {
        const newNode = new TreeNode(data);

        if (this.root === null) {
            this.root = newNode;
            return this;
        }

        this._insertNode(this.root, newNode);
        return this;
    }

    /**
     * Helper method to insert node recursively
     * @private
     */
    _insertNode(node, newNode) {
        if (newNode.data < node.data) {
            if (node.left === null) {
                node.left = newNode;
            } else {
                this._insertNode(node.left, newNode);
            }
        } else {
            if (node.right === null) {
                node.right = newNode;
            } else {
                this._insertNode(node.right, newNode);
            }
        }
    }

    /**
     * Search for a value
     * Time: O(log n) average, O(n) worst case
     */
    search(data, node = this.root) {
        if (node === null) {
            return false;
        }

        if (data === node.data) {
            return true;
        }

        if (data < node.data) {
            return this.search(data, node.left);
        } else {
            return this.search(data, node.right);
        }
    }

    /**
     * Find node containing value
     * Time: O(log n) average, O(n) worst case
     */
    find(data, node = this.root) {
        if (node === null) {
            return null;
        }

        if (data === node.data) {
            return node;
        }

        if (data < node.data) {
            return this.find(data, node.left);
        } else {
            return this.find(data, node.right);
        }
    }

    /**
     * Delete a value from BST
     * Time: O(log n) average, O(n) worst case
     */
    delete(data) {
        this.root = this._deleteNode(this.root, data);
        return this;
    }

    /**
     * Helper method to delete node
     * @private
     */
    _deleteNode(node, data) {
        if (node === null) {
            return null;
        }

        if (data < node.data) {
            node.left = this._deleteNode(node.left, data);
            return node;
        } else if (data > node.data) {
            node.right = this._deleteNode(node.right, data);
            return node;
        } else {
            // Node to be deleted found

            // Case 1: Leaf node
            if (node.left === null && node.right === null) {
                return null;
            }

            // Case 2: One child
            if (node.left === null) {
                return node.right;
            }
            if (node.right === null) {
                return node.left;
            }

            // Case 3: Two children
            // Find inorder successor (minimum in right subtree)
            const successor = this._findMin(node.right);
            node.data = successor.data;
            node.right = this._deleteNode(node.right, successor.data);
            return node;
        }
    }

    /**
     * Find minimum value in tree/subtree
     * Time: O(log n) average, O(n) worst case
     */
    findMin(node = this.root) {
        if (node === null) {
            return null;
        }
        return this._findMin(node).data;
    }

    /**
     * Helper to find minimum node
     * @private
     */
    _findMin(node) {
        while (node.left !== null) {
            node = node.left;
        }
        return node;
    }

    /**
     * Find maximum value in tree/subtree
     * Time: O(log n) average, O(n) worst case
     */
    findMax(node = this.root) {
        if (node === null) {
            return null;
        }
        return this._findMax(node).data;
    }

    /**
     * Helper to find maximum node
     * @private
     */
    _findMax(node) {
        while (node.right !== null) {
            node = node.right;
        }
        return node;
    }

    /**
     * Find inorder successor (next larger value)
     * Time: O(log n)
     */
    successor(data) {
        const node = this.find(data);
        if (node === null) {
            return null;
        }

        // If right subtree exists, successor is minimum in right subtree
        if (node.right !== null) {
            return this._findMin(node.right).data;
        }

        // Otherwise, find the lowest ancestor whose left child is also ancestor of node
        let successor = null;
        let current = this.root;

        while (current !== null) {
            if (data < current.data) {
                successor = current;
                current = current.left;
            } else if (data > current.data) {
                current = current.right;
            } else {
                break;
            }
        }

        return successor ? successor.data : null;
    }

    /**
     * Find inorder predecessor (next smaller value)
     * Time: O(log n)
     */
    predecessor(data) {
        const node = this.find(data);
        if (node === null) {
            return null;
        }

        // If left subtree exists, predecessor is maximum in left subtree
        if (node.left !== null) {
            return this._findMax(node.left).data;
        }

        // Otherwise, find the lowest ancestor whose right child is also ancestor of node
        let predecessor = null;
        let current = this.root;

        while (current !== null) {
            if (data > current.data) {
                predecessor = current;
                current = current.right;
            } else if (data < current.data) {
                current = current.left;
            } else {
                break;
            }
        }

        return predecessor ? predecessor.data : null;
    }

    /**
     * Inorder traversal (sorted order)
     * Time: O(n)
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
     * Preorder traversal
     * Time: O(n)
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
     * Postorder traversal
     * Time: O(n)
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
     * Level order traversal
     * Time: O(n)
     */
    levelOrder() {
        if (this.root === null) {
            return [];
        }

        const result = [];
        const queue = [this.root];

        while (queue.length > 0) {
            const node = queue.shift();
            result.push(node.data);

            if (node.left !== null) queue.push(node.left);
            if (node.right !== null) queue.push(node.right);
        }

        return result;
    }

    /**
     * Check if BST is valid
     * Time: O(n)
     */
    isValidBST(node = this.root, min = -Infinity, max = Infinity) {
        if (node === null) {
            return true;
        }

        if (node.data <= min || node.data >= max) {
            return false;
        }

        return this.isValidBST(node.left, min, node.data) &&
            this.isValidBST(node.right, node.data, max);
    }

    /**
     * Get height of tree
     * Time: O(n)
     */
    height(node = this.root) {
        if (node === null) {
            return -1;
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
     * Create BST from sorted array (creates balanced BST)
     * Time: O(n)
     */
    static fromSortedArray(arr) {
        const tree = new BinarySearchTree();
        tree.root = tree._sortedArrayToBST(arr, 0, arr.length - 1);
        return tree;
    }

    /**
     * Convert sorted array to balanced BST
     * @private
     */
    _sortedArrayToBST(arr, start, end) {
        if (start > end) {
            return null;
        }

        const mid = Math.floor((start + end) / 2);
        const node = new TreeNode(arr[mid]);

        node.left = this._sortedArrayToBST(arr, start, mid - 1);
        node.right = this._sortedArrayToBST(arr, mid + 1, end);

        return node;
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

// Export TreeNode for testing
export { TreeNode };
