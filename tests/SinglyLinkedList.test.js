import { test, expect, describe } from 'bun:test';
import SinglyLinkedList from '../src/linked-list/SinglyLinkedList.js';

describe('SinglyLinkedList', () => {
    test('should create empty list', () => {
        const list = new SinglyLinkedList();
        expect(list.isEmpty()).toBe(true);
        expect(list.size()).toBe(0);
    });

    test('should append elements', () => {
        const list = new SinglyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);

        expect(list.toArray()).toEqual([10, 20, 30]);
        expect(list.size()).toBe(3);
    });

    test('should prepend elements', () => {
        const list = new SinglyLinkedList();
        list.prepend(30);
        list.prepend(20);
        list.prepend(10);

        expect(list.toArray()).toEqual([10, 20, 30]);
    });

    test('should insert at index', () => {
        const list = new SinglyLinkedList();
        list.append(10);
        list.append(30);
        list.insertAt(1, 20);

        expect(list.toArray()).toEqual([10, 20, 30]);
    });

    test('should remove elements', () => {
        const list = new SinglyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);

        expect(list.removeFirst()).toBe(10);
        expect(list.removeLast()).toBe(30);
        expect(list.toArray()).toEqual([20]);
    });

    test('should find elements', () => {
        const list = new SinglyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);

        const found = list.find(20);
        expect(found).toBeTruthy();
        expect(found.data).toBe(20);
        expect(found.index).toBe(1);
        expect(list.contains(20)).toBe(true);
        expect(list.contains(40)).toBe(false);
    });

    test('should reverse list', () => {
        const list = new SinglyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);

        list.reverse();
        expect(list.toArray()).toEqual([30, 20, 10]);
    });

    test('should be iterable', () => {
        const list = new SinglyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);

        const arr = [...list];
        expect(arr).toEqual([10, 20, 30]);
    });
});
