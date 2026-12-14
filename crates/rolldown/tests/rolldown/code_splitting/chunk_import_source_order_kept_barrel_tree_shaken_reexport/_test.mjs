import assert from 'node:assert/strict';

// The chunk of `barrel.js` does not import the chunk of `eff.js`, because tree shaking removes the
// import of `pure/mid.js`. So the import of `eff.js` in `x` must stay before `barrel.js`, also when
// `barrel2.js` imports it.
globalThis.log = [];
await import('./dist/x.js');
assert.deepEqual(globalThis.log, ['eff', 'barrel:ready', 'barrel2', 'x:EE']);
