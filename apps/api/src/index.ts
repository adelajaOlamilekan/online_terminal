import { log } from "@repo/logger";
import { createServer } from "./server";
import http from "node:http";
import { WebSocketServer, WebSocket } from "ws";
import { spawn, IPty } from "node-pty";

const port = process.env.PORT || 5001;
const app = createServer();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

wss.on("connection", (ws: WebSocket): void => {
  const ptyProcess: IPty = spawn("bash", [], {
    name: "xterm-color",
    env: process.env,
  });

  ws.on("message", (message: WebSocket.RawData): void => {
    log(`received: ${message}`);

    const data = JSON.parse(message.toString());

    if (data.type === "command") {
      ptyProcess.write(data.data);
      // ws.send(`echo: ${data.data}`);
    }
    // ws.send(`echo: ${message}`);
  });

  ws.on("close", (): void => {
    console.log("closed ws");
  });

  ptyProcess.onData((data: string): void => {
    const message: string = JSON.stringify({
      type: "data",
      data,
    });

    ws.send(message);
  });
});

server.listen(port, () => {
  log(`api running on ${port}`);
});
