/**
 * Where the Intermediate Task 2 app ("SkillBridge — Explore Developers") lives.
 *
 * Task 2 is its own Vite project with its own dev server, so this button has to
 * resolve a URL at runtime:
 *
 *   1. VITE_TASK2_URL, if set — use this for any real deployment.
 *   2. Local dev: Task 1 runs on 5173, Task 2 on 5174 → swap the port.
 *   3. Hosted previews that put the port in the hostname (5173-xxxx.host →
 *      5174-xxxx.host).
 *   4. Otherwise assume the two task folders sit side by side and link to the
 *      sibling folder.
 */

const SIBLING_FOLDER = "../Task%202/";

function resolveTaskTwoUrl() {
  const configured = import.meta.env?.VITE_TASK2_URL;
  if (configured) return configured;

  if (typeof window === "undefined") return SIBLING_FOLDER;

  const { protocol, hostname, port } = window.location;

  if (port === "5173") return `${protocol}//${hostname}:5174/`;
  if (port === "4173") return `${protocol}//${hostname}:4174/`;

  const preview = hostname.match(/^5173-(.+)$/);
  if (preview) return `${protocol}//5174-${preview[1]}/`;

  return SIBLING_FOLDER;
}

export const TASK_TWO_URL = resolveTaskTwoUrl();

export const TASK_TWO_LABEL = "Task 2 — Explore Developers";
