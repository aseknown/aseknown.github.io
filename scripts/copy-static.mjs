import { copyFile, cp } from "node:fs/promises";

// The Pages site is intentionally not bundled; copy the classic scripts
// and runtime-resolved images so the optional Vite preview matches deployment.
const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);
await cp(new URL("assets/", root), new URL("assets/", output), { recursive: true });
await Promise.all(["app.js", "showcases.js", "architecture-scene.js", "experience.js"].map(file =>
  copyFile(new URL(file, root), new URL(file, output))
));
