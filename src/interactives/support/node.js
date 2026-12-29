// What node-rsa expects to find in Node. Import this before it; the modules it
// asks for are replaced in src/lib/node-in-browser.ts.

import { Buffer } from "buffer";
import process from "process/browser.js";

window.process ??= process;
window.Buffer ??= Buffer;
