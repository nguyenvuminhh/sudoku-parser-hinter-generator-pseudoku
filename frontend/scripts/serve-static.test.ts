import { spawn } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { expect, it } from "vitest";

it("serves exported page URLs alongside their asset directories and survives missing files", async () => {
  const directory = await mkdtemp(join(tmpdir(), "pseudoku-static-"));
  await mkdir(join(directory, "out", "privacy"), { recursive: true });
  await writeFile(join(directory, "out", "privacy.html"), "Privacy statement");
  const server = spawn(process.execPath, [resolve("scripts/serve-static.mjs")], {
    cwd: directory, env: { ...process.env, PORT: "0", NEXT_PUBLIC_BASE_PATH: "" }, stdio: ["ignore", "pipe", "pipe"]
  });
  try {
    const url = await new Promise<string>((resolveUrl, reject) => {
      server.stdout.once("data", (data) => resolveUrl(`http://127.0.0.1:${String(data).match(/on (\d+)/)![1]}`));
      server.once("error", reject);
      server.once("exit", () => reject(new Error("Static server exited before listening")));
    });
    expect(await (await fetch(`${url}/privacy`)).text()).toBe("Privacy statement");
    expect((await fetch(`${url}/missing`)).status).toBe(404);
    expect((await fetch(`${url}/privacy`)).status).toBe(200);
  } finally {
    server.kill();
    await rm(directory, { recursive: true, force: true });
  }
});
