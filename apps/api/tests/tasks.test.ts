import test from "node:test";
import assert from "node:assert/strict";
import { request } from "node:http";

import { server } from "../src/server.js";

function httpRequest(path: string, method = "GET", payload?: Record<string, string>) {
  return new Promise<{ statusCode: number; body: string }>((resolve, reject) => {
    const body = payload ? JSON.stringify(payload) : "";
    const req = request(
      {
        host: "127.0.0.1",
        port: 3101,
        path,
        method,
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body)
        }
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode ?? 0,
            body: Buffer.concat(chunks).toString("utf8")
          });
        });
      }
    );

    req.on("error", reject);
    req.end(body);
  });
}

test.before(async () => {
  await new Promise<void>((resolve) => server.listen(3101, resolve));
});

test.after(async () => {
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve()))
  );
});

test("GET /health returns ok", async () => {
  const res = await httpRequest("/health");
  assert.equal(res.statusCode, 200);
  assert.deepEqual(JSON.parse(res.body), { status: "ok" });
});

test("POST /api/tasks then GET /api/tasks", async () => {
  const created = await httpRequest("/api/tasks", "POST", {
    title: "Design workshop",
    owner: "Alex"
  });
  assert.equal(created.statusCode, 201);

  const listed = await httpRequest("/api/tasks");
  assert.equal(listed.statusCode, 200);
  const payload = JSON.parse(listed.body) as { tasks: Array<{ title: string; owner: string }> };
  assert.equal(payload.tasks.length > 0, true);
  assert.equal(payload.tasks[0].title, "Design workshop");
  assert.equal(payload.tasks[0].owner, "Alex");
});
