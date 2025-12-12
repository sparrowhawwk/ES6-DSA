/**
 * Trie (Prefix Tree) Examples
 * Word and string processing applications
 */

import Trie from '../src/tree/Trie.js';

console.log('=== Trie Examples ===\n');

// ==================== Example 1: Autocomplete System ====================
console.log('1. Autocomplete System');
console.log('---------------------');

const autocomplete = new Trie();
const words = [
    'apple', 'application', 'apply', 'apartment',
    'banana', 'band', 'bandana', 'bank',
    'cat', 'car', 'card', 'care', 'careful',
    'dog', 'door', 'dot'
];

words.forEach(word => autocomplete.insert(word));

const prefixes = ['app', 'ban', 'car'];
prefixes.forEach(prefix => {
    const suggestions = autocomplete.autocomplete(prefix, 5);
    console.log(`"${prefix}" → [${suggestions.join(', ')}]`);
});
console.log();

// ==================== Example 2: Word Search with Wildcard ====================
console.log('2. Word Search with Wildcards');
console.log('-----------------------------');

const wordDict = new Trie();
['bad', 'dad', 'mad', 'pad', 'bat', 'cat', 'rat'].forEach(w => wordDict.insert(w));

const patterns = ['bad', 'b.d', '.ad', '...'];
console.log('Dictionary:', wordDict.getAllWords().join(', '));
console.log('\nPattern matches:');
patterns.forEach(pattern => {
    const found = wordDict.searchWithWildcard(pattern);
    console.log(`  "${pattern}" → ${found ? 'Found ✓' : 'Not found ✗'}`);
});
console.log();

// ==================== Example 3: Longest Common Prefix ====================
console.log('3. Longest Common Prefix');
console.log('------------------------');

function findLongestCommonPrefix(words) {
    if (words.length === 0) return '';

    const trie = new Trie();
    words.forEach(word => trie.insert(word));

    return trie.longestCommonPrefix();
}

const wordSets = [
    ['flower', 'flow', 'flight'],
    ['dog', 'racecar', 'car'],
    ['interspecies', 'interstellar', 'interstate']
];

wordSets.forEach(words => {
    const lcp = findLongestCommonPrefix(words);
    console.log(`[${words.join(', ')}]`);
    console.log(`  → "${lcp || '(none)')
}"\n`);
});

// ==================== Example 4: Word Break Problem ====================
console.log('4. Word Break - Can Word Be Segmented?');
console.log('--------------------------------------');

const dictionary = new Trie();
['leet', 'code', 'sand', 'and', 'cat', 'cats', 'dog'].forEach(w => dictionary.insert(w));

const testWords = ['leetcode', 'catsanddog', 'catsandog', 'pineapple'];
console.log('Dictionary:', dictionary.getAllWords().join(', '));
console.log('\nCan be segmented:');
testWords.forEach(word => {
    const canBreak = dictionary.isWordBreakable(word);
    console.log(`  "${word}" → ${canBreak ? 'Yes ✓' : 'No ✗'}`);
});
console.log();

// ==================== Example 5: Spell Checker ====================
console.log('5. Simple Spell Checker');
console.log('----------------------');

const spellChecker = new Trie();
const correctWords = ['hello', 'world', 'javascript', 'programming', 'code', 'algorithm'];
correctWords.forEach(word => spellChecker.insert(word));

const sentence = 'hello wurld of programming and algoritm'.split(' ');
console.log('Spell checking:', sentence.join(' '));
console.log('Results:');
sentence.forEach(word => {
    const isCorrect = spellChecker.search(word);
    if (isCorrect) {
        console.log(`  ✓ "${word}" is correct`);
    } else {
        // Find suggestions (words with same prefix)
        const firstTwo = word.substring(0, 2);
        const suggestions = spellChecker.getWordsWithPrefix(firstTwo).slice(0, 3);
        console.log(`  ✗ "${word}" → suggestions: [${suggestions.join(', ')}]`);
    }
});
console.log();

// ==================== Example 6: Phone Directory ====================
console.log('6. Phone Directory Lookup');
console.log('------------------------');

class PhoneDirectory {
    constructor() {
        this.trie = new Trie();
    }

    addContact(name, phone) {
        this.trie.insert(name.toLowerCase(), { name, phone });
    }

    search(prefix) {
        const matches = this.trie.getWordsWithPrefix(prefix.toLowerCase());
        return matches.map(name => {
            const data = this.trie.getData(name);
            return data || name;
        });
    }
}

const phoneBook = new PhoneDirectory();
phoneBook.addContact('Alice', '555-0001');
phoneBook.addContact('Alice Smith', '555-0002');
phoneBook.addContact('Bob', '555-0003');
phoneBook.addContact('Alice Johnson', '555-0004');
phoneBook.addContact('Charlie', '555-0005');

console.log('Search "ali":');
const results = phoneBook.search('ali');
results.forEach(contact => {
    if (typeof contact === 'object') {
        console.log(`  ${contact.name}: ${contact.phone}`);
    } else {
        console.log(`  ${contact}`);
    }
});
console.log();

// ==================== Example 7: IP Routing (Prefix Matching) ====================
console.log('7. IP Routing Table (Simplified)');
console.log('--------------------------------');

class Router {
    constructor() {
        this.trie = new Trie();
    }

    addRoute(ipPrefix, gateway) {
        this.trie.insert(ipPrefix, gateway);
    }

    route(ip) {
        // Find longest matching prefix
        let maxPrefix = '';
        for (let i = 1; i <= ip.length; i++) {
            const prefix = ip.substring(0, i);
            if (this.trie.search(prefix)) {
                maxPrefix = prefix;
            }
        }
        return maxPrefix ? this.trie.getData(maxPrefix) : 'default';
    }
}

const router = new Router();
router.addRoute('192.168', 'Gateway A');
router.addRoute('192.168.1', 'Gateway B');
router.addRoute('10.0', 'Gateway C');

const ips = ['192.168.1.100', '192.168.2.50', '10.0.5.1', '172.16.0.1'];
console.log('IP routing:');
ips.forEach(ip => {
    const gateway = router.route(ip);
    console.log(`  ${ip} → ${gateway}`);
});
console.log();

// ==================== Example 8: Count Words with Prefix ====================
console.log('8. Word Frequency by Prefix');
console.log('--------------------------');

const textTrie = new Trie();
const text = 'the quick brown fox jumps over the lazy dog the fox runs fast'.split(' ');
text.forEach(word => textTrie.insert(word));

const prefixesToCount = ['th', 'f', 'q'];
console.log('Text:', text.join(' '));
console.log('\nWord counts by prefix:');
prefixesToCount.forEach(prefix => {
    const count = textTrie.countWordsWithPrefix(prefix);
    const words = textTrie.getWordsWithPrefix(prefix);
    console.log(`  "${prefix}": ${count} words → [${words.join(', ')}]`);
});
console.log();

console.log('=== Trie Examples Complete! ===');
