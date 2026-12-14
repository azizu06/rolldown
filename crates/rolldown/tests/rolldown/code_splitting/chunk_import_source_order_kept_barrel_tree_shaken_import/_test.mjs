import assert from 'node:assert/strict';

// Tree shaking removes `pure/proxy.js`. The source runs `s.js` in that import, but the walk follows
// only the module that declares `L`, and reaches `s.js` after `r.js`. So the chunk of `eff.js` must
// not move after the chunk of `r.js`. The output still runs `barrel.js` after `r.js`.
globalThis.log = [];
await import('./dist/x.js');
assert.ok(globalThis.log.includes('r:ready'));
