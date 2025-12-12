import { test, expect, describe } from 'bun:test';
import DynamicArray from '../src/array/DynamicArray.js';

describe('DynamicArray', () => {
    test('should create empty array', () => {
        const arr = new DynamicArray();
        expect(arr.size()).toBe(0);
        expect(arr.isEmpty()).toBe(true);
    });

    test('should push and get elements', () => {
        const arr = new DynamicArray();
        arr.push(10);
        arr.push(20);
        arr.push(30);

        expect(arr.size()).toBe(3);
        expect(arr.get(0)).toBe(10);
        expect(arr.get(1)).toBe(20);
        expect(arr.get(2)).toBe(30);
    });

    test('should pop elements', () => {
        const arr = new DynamicArray();
        arr.push(10);
        arr.push(20);

        expect(arr.pop()).toBe(20);
        expect(arr.size()).toBe(1);
        expect(arr.pop()).toBe(10);
        expect(arr.isEmpty()).toBe(true);
    });

    test('should insert at index', () => {
        const arr = new DynamicArray();
        arr.push(10);
        arr.push(30);
        arr.insert(1, 20);

        expect(arr.toArray()).toEqual([10, 20, 30]);
    });

    test('should remove at index', () => {
        const arr = new DynamicArray();
        arr.push(10);
        arr.push(20);
        arr.push(30);

        expect(arr.remove(1)).toBe(20);
        expect(arr.toArray()).toEqual([10, 30]);
    });

    test('should handle resizing', () => {
        const arr = new DynamicArray(2);
        arr.push(1);
        arr.push(2);
        arr.push(3); // Should trigger resize
        arr.push(4);

        expect(arr.toArray()).toEqual([1, 2, 3, 4]);
    });

    test('should find elements', () => {
        const arr = new DynamicArray();
        arr.push(10);
        arr.push(20);
        arr.push(30);

        expect(arr.indexOf(20)).toBe(1);
        expect(arr.indexOf(40)).toBe(-1);
        expect(arr.contains(20)).toBe(true);
        expect(arr.contains(40)).toBe(false);
    });
});
