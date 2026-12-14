import assert from 'node:assert/strict';

// `x` reads `ns.C`, so it imports the chunk of `c.js`, which the walk does not rank. That chunk
// keeps its position between the chunks of `eff.js` and `barrel.js`, so the chunk of `eff.js` must
// not move after it. The output still runs `c.js` before `barrel.js`.
globalThis.log = [];
await import('./dist/x.js');
assert.ok(globalThis.log.includes('c:ready'));
