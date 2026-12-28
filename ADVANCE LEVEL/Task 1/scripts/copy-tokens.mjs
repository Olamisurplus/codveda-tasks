/* Copies the token layer next to the library bundle so consumers can import
   just the variables (`devnest-ui/tokens.css`) without the component styles. */
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const from = resolve(here, "../src/styles/tokens.css");
const to = resolve(here, "../dist/tokens.css");

await mkdir(dirname(to), { recursive: true });
await copyFile(from, to);
console.log("copied src/styles/tokens.css → dist/tokens.css");
