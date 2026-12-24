import { cp, mkdir, stat } from "node:fs/promises";
import { join } from "node:path";

const projectRoot = process.cwd();
const standaloneRoot = join(projectRoot, ".next", "standalone");

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

await mkdir(join(standaloneRoot, ".next"), { recursive: true });
await cp(join(projectRoot, ".next", "static"), join(standaloneRoot, ".next", "static"), {
  recursive: true,
});

const publicDirectory = join(projectRoot, "public");

if (await exists(publicDirectory)) {
  await cp(publicDirectory, join(standaloneRoot, "public"), { recursive: true });
}

console.log("Standalone çalışma paketi hazırlandı.");
