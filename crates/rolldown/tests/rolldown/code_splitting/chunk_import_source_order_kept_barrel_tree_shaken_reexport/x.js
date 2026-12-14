import { E } from './barrel.js';
import { E as E2 } from './barrel2.js';
globalThis.log.push('x:' + E.v + E2.v);
