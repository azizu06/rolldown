import assert from 'node:assert/strict';

// The chunk of `a.js` gets the runtime for `c.cjs`. The order of the imports of `x` must not
// change when the runtime moves into that chunk.
globalThis.log = [];
await import('./dist/x.js');
assert.deepEqual(globalThis.log, ['p', 'c', 'a', 'barrel', 'x:42']);
