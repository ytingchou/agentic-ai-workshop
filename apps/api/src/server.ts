import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { pathToFileURL } from "node:url";
import { TaskStore } from "./routes/tasks.js";

const store = new TaskStore();

function sendJson(res: ServerResponse, statusCode: number, payload: unknown) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

async function parseBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.from(chunk));
  }

  if (chunks.length === 0) {
    return {};
  }

  const raw = Buffer.concat(chunks).toString("utf8");
  return JSON.parse(raw);
}

export const server = createServer(async (req, res) => {
  if (!req.url || !req.method) {
    return sendJson(res, 400, { error: "invalid request" });
  }

  if (req.method === "GET" && req.url === "/health") {
    return sendJson(res, 200, { status: "ok" });
  }

  if (req.method === "GET" && req.url === "/api/tasks") {
    return sendJson(res, 200, {
      tasks: store.list(),
      summary: store.metrics()
    });
  }

  if (req.method === "POST" && req.url === "/api/tasks") {
    try {
      const body = (await parseBody(req)) as { title?: string; owner?: string };
      const task = store.create({
        title: body.title ?? "",
        owner: body.owner ?? ""
      });
      return sendJson(res, 201, { task });
    } catch (error) {
      const message = error instanceof Error ? error.message : "invalid payload";
      return sendJson(res, 400, { error: message });
    }
  }

  return sendJson(res, 404, { error: "not found" });
});

const isDirectRun =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  const port = Number(process.env.PORT ?? 3001);
  server.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
}
