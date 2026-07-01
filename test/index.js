const slugify = require('../src/index');
const assert = require('assert');

console.log('Running slugify tests...\n');

assert.strictEqual(slugify('Hello World'), 'hello-world');
console.log('  ✓ basic');

assert.strictEqual(slugify('Héllo Wörld'), 'hello-world');
console.log('  ✓ diacritics');

assert.strictEqual(slugify('Rock & Roll'), 'rock-and-roll');
console.log('  ✓ special chars (& → and)');

assert.strictEqual(slugify('  multiple   spaces  '), 'multiple-spaces');
console.log('  ✓ whitespace collapse');

assert.strictEqual(slugify('Hello World', { separator: '_' }), 'hello_world');
console.log('  ✓ custom separator');

assert.strictEqual(slugify('Keep It', { lowercase: false }), 'Keep-It');
console.log('  ✓ preserve case');

assert.strictEqual(slugify('This is a very long title for a blog post', { maxLength: 20 }), 'this-is-a-very-long');
console.log('  ✓ maxLength');

assert.strictEqual(slugify('Ñoño español'), 'nono-espanol');
console.log('  ✓ spanish characters');

assert.strictEqual(slugify('---hello---'), 'hello');
console.log('  ✓ leading/trailing separators stripped');

console.log('\nAll tests passed!');
