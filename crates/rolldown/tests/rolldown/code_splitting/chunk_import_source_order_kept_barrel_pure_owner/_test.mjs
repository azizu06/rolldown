import assert from 'node:assert/strict';

// `o.js` has no side effects. The source runs it in the import of `p.js`, before `p.js` calls
// `mutate()`, but the chunk of `p.js` does not load it. So its chunk must not move to the import of
// `barrel.js`.
globalThis.log = [];
await import('./dist/x.js');
assert.deepEqual(globalThis.log, ['barrel', 'x:initial']);
