import { E } from './barrel.js';
import * as ns from './proxy.js';
globalThis.log.push('x:' + E.v + ns.C.v);
