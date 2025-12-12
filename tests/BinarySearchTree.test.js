import { test, expect, describe } from 'bun:test';
import BinarySearchTree from '../src/tree/BinarySearchTree.js';

describe('BinarySearchTree', () => {
    test('should create empty tree', () => {
        const bst = new BinarySearchTree();
        expect(bst.isEmpty()).toBe(true);
    });

    test('should insert and search elements', () => {
        const bst = new BinarySearchTree();
        bst.insert(50);
        bst.insert(30);
        bst.insert(70);
        bst.insert(20);
        bst.insert(40);

        expect(bst.search(30)).toBe(true);
        expect(bst.search(40)).toBe(true);
        expect(bst.search(100)).toBe(false);
    });

    test('should find min and max', () => {
        const bst = new BinarySearchTree();
        bst.insert(50);
        bst.insert(30);
        bst.insert(70);
        bst.insert(20);
        bst.insert(80);

        expect(bst.findMin()).toBe(20);
        expect(bst.findMax()).toBe(80);
    });

    test('should perform inorder traversal (sorted)', () => {
        const bst = new BinarySearchTree();
        [50, 30, 70, 20, 40, 60, 80].forEach(val => bst.insert(val));

        expect(bst.inorder()).toEqual([20, 30, 40, 50, 60, 70, 80]);
    });

    test('should delete nodes', () => {
        const bst = new BinarySearchTree();
        [50, 30, 70, 20, 40, 60, 80].forEach(val => bst.insert(val));

        bst.delete(20); // Leaf
        expect(bst.inorder()).toEqual([30, 40, 50, 60, 70, 80]);

        bst.delete(30); // One child
        expect(bst.inorder()).toEqual([40, 50, 60, 70, 80]);

        bst.delete(50); // Two children
        expect(bst.inorder()).toEqual([40, 60, 70, 80]);
    });

    test('should find successor and predecessor', () => {
        const bst = new BinarySearchTree();
        [50, 30, 70, 20, 40, 60, 80].forEach(val => bst.insert(val));

        expect(bst.successor(30)).toBe(40);
        expect(bst.successor(50)).toBe(60);
        expect(bst.predecessor(50)).toBe(40);
        expect(bst.predecessor(70)).toBe(60);
    });

    test('should validate BST', () => {
        const bst = new BinarySearchTree();
        [50, 30, 70, 20, 40, 60, 80].forEach(val => bst.insert(val));

        expect(bst.isValidBST()).toBe(true);
    });

    test('should create balanced BST from sorted array', () => {
        const bst = BinarySearchTree.fromSortedArray([10, 20, 30, 40, 50]);

        expect(bst.inorder()).toEqual([10, 20, 30, 40, 50]);
        expect(bst.isBalanced()).toBe(true);
    });
});
