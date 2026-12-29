import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

// browser versions of the Node modules that node-rsa and what it uses ask for
const REPLACEMENTS: Record<string, string> = {
  assert: "assert/",
  buffer: "buffer/",
  constants: "constants-browserify",
  crypto: "crypto-browserify",
  events: "events/",
  stream: "stream-browserify",
  string_decoder: "string_decoder/",
  util: "util/",
};
const EMPTY = "\0empty-node-module";

/** Lets the RSA interactives' library, written for Node, run in a browser. */
export function nodeInBrowser(): Plugin {
  return {
    name: "node-in-browser",
    enforce: "pre",
    applyToEnvironment: (environment) => environment.name === "client",
    async resolveId(id, importer) {
      // asn1.js asks for this one but does without it
      if (id === "vm") return EMPTY;
      const replacement = REPLACEMENTS[id];
      if (!replacement || !importer) return null;
      return this.resolve(replacement, fileURLToPath(import.meta.url), { skipSelf: true });
    },
    load: (id) => (id === EMPTY ? "export default {};" : null),
  };
}
