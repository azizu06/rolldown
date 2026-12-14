import './h.js';
import './first.js';
import { E, F, H } from './barrel.js';
globalThis.log.push('e1');
export const run = (x) => x && [E, F, H];
