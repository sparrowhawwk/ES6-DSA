/**
 * Algorithm Implementations
 * Classic algorithms using data structures
 */

import SinglyLinkedList from '../src/linked-list/SinglyLinkedList.js';
import Stack from '../src/stack/Stack.js';
import Queue from '../src/queue/Queue.js';
import HashMap from '../src/hash/HashMap.js';
import HashSet from '../src/hash/HashSet.js';

console.log('=== Algorithm Examples ===\n');

// ==================== Example 1: Two Sum ====================
console.log('1. Two Sum Problem (Using HashMap)');
console.log('----------------------------------');

function twoSum(nums, target) {
    const map = new HashMap();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return null;
}

const nums1 = [2, 7, 11, 15];
const target1 = 9;
console.log(`Array: [${nums1.join(', ')}]`);
console.log(`Target: ${target1}`);
console.log(`Indices:`, twoSum(nums1, target1));
console.log(`Values: ${nums1[0]} + ${nums1[1]} = ${target1}`);
console.log();

// ==================== Example 2: Valid Anagram ====================
console.log('2. Valid Anagram (Using HashMap)');
console.log('--------------------------------');

function isAnagram(s, t) {
    if (s.length !== t.length) return false;

    const charCount = new HashMap();

    for (const char of s) {
        charCount.set(char, (charCount.get(char) || 0) + 1);
    }

    for (const char of t) {
        if (!charCount.has(char)) return false;
        const count = charCount.get(char) - 1;
        if (count < 0) return false;
        charCount.set(char, count);
    }

    return true;
}

const pairs = [
    ['listen', 'silent'],
    ['hello', 'world'],
    ['anagram', 'nagaram']
];

pairs.forEach(([s, t]) => {
    console.log(`"${s}" & "${t}": ${isAnagram(s, t) ? 'Anagram ✓' : 'Not anagram ✗'}`);
});
console.log();

// ==================== Example 3: Linked List Cycle Detection ====================
console.log('3. Detect Cycle in Linked List (Floyd\'s Algorithm)');
console.log('--------------------------------------------------');

function hasCycle(list) {
    if (!list.head) return false;

    let slow = list.head;
    let fast = list.head;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) {
            return true;
        }
    }

    return false;
}

const list1 = new SinglyLinkedList();
list1.append(1);
list1.append(2);
list1.append(3);
list1.append(4);

// Create a cycle manually
list1.tail.next = list1.head.next; // Point tail to second node

console.log('List: 1 -> 2 -> 3 -> 4 -> (back to 2)');
console.log(`Has cycle: ${hasCycle(list1) ? 'Yes ✓' : 'No ✗'}`);

const list2 = new SinglyLinkedList();
list2.append(1);
list2.append(2);
list2.append(3);

console.log('\nList: 1 -> 2 -> 3 -> null');
console.log(`Has cycle: ${hasCycle(list2) ? 'Yes ✓' : 'No ✗'}`);
console.log();

// ==================== Example 4: Remove Duplicates ====================
console.log('4. Remove Duplicates (Using HashSet)');
console.log('------------------------------------');

function removeDuplicates(arr) {
    const seen = new HashSet();
    const result = [];

    for (const num of arr) {
        if (!seen.has(num)) {
            seen.add(num);
            result.push(num);
        }
    }

    return result;
}

const arr1 = [1, 2, 3, 2, 4, 1, 5, 3];
console.log('Original:', arr1);
console.log('Unique:', removeDuplicates(arr1));
console.log();

// ==================== Example 5: Group Anagrams ====================
console.log('5. Group Anagrams');
console.log('-----------------');

function groupAnagrams(strs) {
    const groups = new HashMap();

    for (const str of strs) {
        const key = str.split('').sort().join('');

        if (!groups.has(key)) {
            groups.set(key, []);
        }
        groups.get(key).push(str);
    }

    return groups.values();
}

const words = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
console.log('Words:', words);
console.log('Grouped anagrams:');
groupAnagrams(words).forEach((group, i) => {
    console.log(`  Group ${i + 1}: [${group.join(', ')}]`);
});
console.log();

// ==================== Example 6: Reverse Polish Notation ====================
console.log('6. Evaluate Reverse Polish Notation (Using Stack)');
console.log('------------------------------------------------');

function evalRPN(tokens) {
    const stack = new Stack();
    const operators = new HashSet();
    ['+', '-', '*', '/'].forEach(op => operators.add(op));

    for (const token of tokens) {
        if (operators.has(token)) {
            const b = stack.pop();
            const a = stack.pop();

            switch (token) {
                case '+': stack.push(a + b); break;
                case '-': stack.push(a - b); break;
                case '*': stack.push(a * b); break;
                case '/': stack.push(Math.trunc(a / b)); break;
            }
        } else {
            stack.push(Number(token));
        }
    }

    return stack.pop();
}

const rpn = ['2', '1', '+', '3', '*'];
console.log('Expression:', rpn.join(' '));
console.log('Result:', evalRPN(rpn));
console.log('Explanation: (2 + 1) × 3 = 9');
console.log();

// ==================== Example 7: First Unique Character ====================
console.log('7. First Unique Character in String');
console.log('-----------------------------------');

function firstUniqChar(s) {
    const charCount = new HashMap();

    // Count frequencies
    for (const char of s) {
        charCount.set(char, (charCount.get(char) || 0) + 1);
    }

    // Find first unique
    for (let i = 0; i < s.length; i++) {
        if (charCount.get(s[i]) === 1) {
            return i;
        }
    }

    return -1;
}

const strings = ['leetcode', 'loveleetcode', 'aabb'];
strings.forEach(s => {
    const index = firstUniqChar(s);
    if (index !== -1) {
        console.log(`"${s}" → first unique: '${s[index]}' at index ${index}`);
    } else {
        console.log(`"${s}" → no unique character`);
    }
});
console.log();

// ==================== Example 8: Sliding Window Maximum ====================
console.log('8. Sliding Window Maximum (Using Deque)');
console.log('---------------------------------------');

function maxSlidingWindow(nums, k) {
    const result = [];
    const deque = []; // Store indices

    for (let i = 0; i < nums.length; i++) {
        // Remove elements outside window
        while (deque.length > 0 && deque[0] <= i - k) {
            deque.shift();
        }

        // Remove smaller elements (they won't be max)
        while (deque.length > 0 && nums[deque[deque.length - 1]] < nums[i]) {
            deque.pop();
        }

        deque.push(i);

        // Add to result when window is full
        if (i >= k - 1) {
            result.push(nums[deque[0]]);
        }
    }

    return result;
}

const nums2 = [1, 3, -1, -3, 5, 3, 6, 7];
const k = 3;
console.log(`Array: [${nums2.join(', ')}]`);
console.log(`Window size: ${k}`);
console.log(`Maximums: [${maxSlidingWindow(nums2, k).join(', ')}]`);
console.log();

// ==================== Example 9: Longest Consecutive Sequence ====================
console.log('9. Longest Consecutive Sequence');
console.log('--------------------------------');

function longestConsecutive(nums) {
    const numSet = HashSet.fromArray(nums);
    let longest = 0;

    for (const num of nums) {
        // Only start counting if it's the start of a sequence
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentStreak = 1;

            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentStreak++;
            }

            longest = Math.max(longest, currentStreak);
        }
    }

    return longest;
}

const nums3 = [100, 4, 200, 1, 3, 2];
console.log(`Array: [${nums3.join(', ')}]`);
console.log(`Longest consecutive sequence length: ${longestConsecutive(nums3)}`);
console.log('Sequence: [1, 2, 3, 4]');
console.log();

console.log('=== Algorithm Examples Complete! ===');
