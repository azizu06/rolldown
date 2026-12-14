import assert from 'node:assert/strict';

// `e1` imports `E`, `F` and `H` through `barrel.js`, which has side effects, so the walk stops at
// its chunk. In the source, the chunks of `eff.js` and `eff2.js` run as part of the import of
// `barrel.js`, after `g.js`. The entry `barrel` gives them an earlier `exec_order` than `first.js`.
// `h.js` runs first, because `e1` imports it before `first.js`.
globalThis.log = [];
await import('./dist/e1.js');
assert.deepEqual(globalThis.log, ['h', 'first', 'g', 'eff', 'eff2', 'barrel', 'e1']);
