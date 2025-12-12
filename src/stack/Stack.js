/**
 * Stack
 * 
 * A Last-In-First-Out (LIFO) data structure.
 * Elements are added and removed from the same end (top).
 * 
 * Time Complexity:
 * - Push: O(1)
 * - Pop: O(1)
 * - Peek: O(1)
 * - Search: O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Common uses: Function call stack, undo/redo, expression evaluation,
 *              backtracking algorithms, depth-first search
 */

export default class Stack {
    constructor() {
        this.items = [];
    }

    /**
     * Add element to top of stack
     * Time: O(1)
     */
    push(element) {
        this.items.push(element);
    }

    /**
     * Remove and return element from top of stack
     * Time: O(1)
     */
    pop() {
        if (this.isEmpty()) {
            throw new Error('Stack is empty');
        }
        return this.items.pop();
    }

    /**
     * Return top element without removing it
     * Time: O(1)
     */
    peek() {
        if (this.isEmpty()) {
            throw new Error('Stack is empty');
        }
        return this.items[this.items.length - 1];
    }

    /**
     * Check if stack is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.items.length === 0;
    }

    /**
     * Get number of elements in stack
     * Time: O(1)
     */
    size() {
        return this.items.length;
    }

    /**
     * Remove all elements from stack
     * Time: O(1)
     */
    clear() {
        this.items = [];
    }

    /**
     * Convert to array (top to bottom)
     * Time: O(n)
     */
    toArray() {
        return [...this.items].reverse();
    }

    /**
     * String representation
     */
    toString() {
        return `[Top] ${this.toArray().join(' <- ')} [Bottom]`;
    }
}

/**
 * Stack implemented using Linked List
 * Useful when you need constant-time operations without array resizing
 */
export class LinkedStack {
    constructor() {
        this.top = null;
        this.length = 0;
    }

    /**
     * Add element to top of stack
     * Time: O(1)
     */
    push(data) {
        const newNode = {
            data,
            next: this.top
        };
        this.top = newNode;
        this.length++;
    }

    /**
     * Remove and return element from top of stack
     * Time: O(1)
     */
    pop() {
        if (this.isEmpty()) {
            throw new Error('Stack is empty');
        }

        const data = this.top.data;
        this.top = this.top.next;
        this.length--;
        return data;
    }

    /**
     * Return top element without removing it
     * Time: O(1)
     */
    peek() {
        if (this.isEmpty()) {
            throw new Error('Stack is empty');
        }
        return this.top.data;
    }

    /**
     * Check if stack is empty
     * Time: O(1)
     */
    isEmpty() {
        return this.length === 0;
    }

    /**
     * Get number of elements in stack
     * Time: O(1)
     */
    size() {
        return this.length;
    }

    /**
     * Remove all elements from stack
     * Time: O(1)
     */
    clear() {
        this.top = null;
        this.length = 0;
    }

    /**
     * Convert to array (top to bottom)
     * Time: O(n)
     */
    toArray() {
        const result = [];
        let current = this.top;

        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }

        return result;
    }

    /**
     * String representation
     */
    toString() {
        return `[Top] ${this.toArray().join(' <- ')} [Bottom]`;
    }
}

/**
 * Utility functions using Stack
 */

/**
 * Check if parentheses/brackets are balanced
 * Time: O(n), Space: O(n)
 */
export function isBalanced(str) {
    const stack = new Stack();
    const pairs = {
        ')': '(',
        '}': '{',
        ']': '['
    };

    for (const char of str) {
        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else if (char === ')' || char === '}' || char === ']') {
            if (stack.isEmpty() || stack.pop() !== pairs[char]) {
                return false;
            }
        }
    }

    return stack.isEmpty();
}

/**
 * Evaluate postfix expression
 * Time: O(n), Space: O(n)
 * Example: "2 3 + 4 *" = (2 + 3) * 4 = 20
 */
export function evaluatePostfix(expression) {
    const stack = new Stack();
    const tokens = expression.split(' ');

    for (const token of tokens) {
        if (!isNaN(token)) {
            stack.push(Number(token));
        } else {
            const b = stack.pop();
            const a = stack.pop();

            switch (token) {
                case '+':
                    stack.push(a + b);
                    break;
                case '-':
                    stack.push(a - b);
                    break;
                case '*':
                    stack.push(a * b);
                    break;
                case '/':
                    stack.push(a / b);
                    break;
                default:
                    throw new Error(`Unknown operator: ${token}`);
            }
        }
    }

    return stack.pop();
}
