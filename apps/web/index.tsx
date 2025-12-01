"use client";

import { Terminal } from "@xterm/xterm";
import { RefObject, useEffect, useRef } from "react";
import "@xterm/xterm/css/xterm.css";

const term: Terminal = new Terminal();
const ws: WebSocket = new WebSocket("ws://localhost:5001");

function XTerminal(): JSX.Element {
  const terminalRef: RefObject<HTMLDivElement | null> =
    useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    ws.onmessage = (event: MessageEvent<any>): void => {
      const data = JSON.parse(event.data);
      if (data.type === "data") term.write(data.data);
    };
    return (): void => {
      ws.close();
    };
  }, []);

  useEffect((): void => {
    if (!terminalRef.current) return;
    term.open(terminalRef.current);
    // term.write("Hello from \x1B[1;3;31mxterm.js\x1B[0m $ ");

    term.onKey((e: { key: string; domEvent: KeyboardEvent }): void => {
      ws.send(
        JSON.stringify({
          type: "command",
          data: e.key,
        })
      );
    });
  }, [terminalRef]);
  return <div ref={terminalRef}></div>;
}

export default XTerminal;
