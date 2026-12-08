import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";

const TOKEN = process.env.AGENT_TOKEN;
if (!TOKEN) throw new Error("AGENT_TOKEN is missing. Start the app with start.ps1");
const ORIGINS = ["http://localhost:5173", "http://127.0.0.1:5173"];

const app = express();
app.use(express.json({ limit: "100kb" }));
const http = createServer(app);
const io = new Server(http, {
  allowRequest: (req, done) =>
    done(null, !req.headers.origin || ORIGINS.includes(req.headers.origin)),
});

// Everything stays in memory and is lost when the backend stops.
const state = { stats: { agent: "Not connected" }, series: [], feed: [] };
let previous = null;
let lastSeen = 0;
let nextId = 1;

function addEvent(message, time) {
  state.feed = [{ id: nextId++, level: "Info", source: "Network", message, time }, ...state.feed].slice(0, 50);
}

function compare(before, now, time) {
  for (const p of now.ports) if (!before.ports.includes(p)) addEvent(`Port ${p} started listening`, time);
  for (const p of before.ports) if (!now.ports.includes(p)) addEvent(`Port ${p} stopped listening`, time);
  for (const [name, up] of Object.entries(now.adapters)) {
    if (name in before.adapters && before.adapters[name] !== up) {
      addEvent(`${name} is now ${up ? "up" : "down"}`, time);
    }
  }
}

app.post("/api/agent/snapshot", (req, res) => {
  if (req.get("x-agent-token") !== TOKEN) return res.sendStatus(401);
  const { cpu, memory, ports, adapters, system } = req.body ?? {};
  if (!Number.isFinite(cpu) || !Number.isFinite(memory) || !Array.isArray(ports) || !adapters) {
    return res.sendStatus(400);
  }
  const time = new Date().toLocaleTimeString("en-GB");
  const now = { ports, adapters };
  if (previous) compare(previous, now, time);
  previous = now;
  lastSeen = Date.now();
  state.stats = { agent: "Connected", cpu: `${cpu}%`, memory: `${memory}%`, ports: ports.length };
  state.series = [...state.series, { time, cpu, memory, ports: ports.length }].slice(-30);
  state.system = Array.isArray(system) ? system : [];
  io.emit("state", state);
  res.sendStatus(204);
});

setInterval(() => {
  if (state.stats.agent === "Connected" && Date.now() - lastSeen > 15000) {
    state.stats = { agent: "Not connected" };
    state.system = [];
    io.emit("state", state);
  }
}, 5000);

io.on("connection", (socket) => socket.emit("state", state));
http.listen(4000, "127.0.0.1", () => console.log("Backend on http://127.0.0.1:4000"));