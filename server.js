const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");

const rootDir = __dirname;

loadLocalEnv(path.join(rootDir, ".env.local"));

const port = Number(process.env.PORT || 4173);
const rootPrefix = `${rootDir}${path.sep}`;

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const server = http.createServer(async (request, response) => {
  try {
    const requestUrl = new URL(request.url, `http://${request.headers.host}`);

    if (request.method === "POST" && requestUrl.pathname === "/api/requests") {
      await handleRequestNotification(request, response);
      return;
    }

    if (request.method === "GET" || request.method === "HEAD") {
      serveStatic(requestUrl.pathname, request.method === "HEAD", response);
      return;
    }

    sendJson(response, 405, { ok: false, error: "Method not allowed" });
  } catch (error) {
    sendJson(response, 500, { ok: false, error: "Internal server error" });
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`MoveOps Room listening on http://0.0.0.0:${port}`);
});

function loadLocalEnv(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      return;
    }

    const [key, ...valueParts] = trimmed.split("=");
    const value = valueParts.join("=").trim().replace(/^['"]|['"]$/g, "");
    if (!process.env[key]) {
      process.env[key] = value;
    }
  });
}

function serveStatic(pathname, isHead, response) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(rootDir, safePath));

  if (filePath !== rootDir && !filePath.startsWith(rootPrefix)) {
    sendJson(response, 403, { ok: false, error: "Forbidden" });
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      sendJson(response, 404, { ok: false, error: "Not found" });
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-store",
    });

    if (isHead) {
      response.end();
      return;
    }

    response.end(data);
  });
}

async function handleRequestNotification(request, response) {
  const body = await readJsonBody(request);
  const question = normalizeQuestion(body);

  if (!question.text) {
    sendJson(response, 400, { ok: false, error: "Request text is required" });
    return;
  }

  const payload = createDoorayPayload(question);
  const webhookUrl = process.env.DOORAY_WEBHOOK_URL;

  if (!webhookUrl) {
    sendJson(response, 202, {
      ok: true,
      delivered: false,
      reason: "DOORAY_WEBHOOK_URL is not configured",
      preview: payload.text,
    });
    return;
  }

  await postDooray(webhookUrl, payload);
  sendJson(response, 200, { ok: true, delivered: true, preview: payload.text });
}

function normalizeQuestion(body) {
  return {
    agent: String(body.agent || "").trim(),
    mention: String(body.mention || "").trim(),
    field: String(body.field || "").trim(),
    type: String(body.type || "").trim(),
    phase: String(body.phase || "").trim(),
    text: String(body.text || "").trim(),
  };
}

function createDoorayPayload(question) {
  const mention = question.mention || toDoorayMention(question.agent);
  const text = `${mention} (${question.text})`;

  return {
    botName: process.env.DOORAY_BOT_NAME || "MoveOps 알림",
    botIconImage: process.env.DOORAY_BOT_ICON || "https://static.dooray.com/static_images/dooray-bot.png",
    text,
    attachments: [
      {
        title: `${question.phase || "공통"} / ${question.type || "요청"} / ${question.field || "담당자"}`,
        text: `담당자: ${question.agent || mention}`,
        color: "green",
      },
    ],
  };
}

function toDoorayMention(agentName) {
  const compact = agentName.replace(/\s*전문원\s*$/, "").trim();
  return compact ? `@${compact}` : "@김진광";
}

async function postDooray(webhookUrl, payload) {
  const parsedUrl = new URL(webhookUrl);
  if (parsedUrl.protocol !== "https:") {
    throw new Error("Dooray webhook URL must use https");
  }

  const result = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "MoveOps-Room/0.1",
    },
    body: JSON.stringify(payload),
  });

  if (!result.ok) {
    const errorText = await result.text();
    throw new Error(`Dooray webhook failed: ${result.status} ${errorText}`);
  }
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let raw = "";

    request.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        request.destroy();
        reject(new Error("Request body too large"));
      }
    });

    request.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (error) {
        reject(error);
      }
    });

    request.on("error", reject);
  });
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(payload));
}
