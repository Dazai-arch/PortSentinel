import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const EMPTY = { stats: { agent: "Not connected" }, series: [], feed: [] };

export default function useMonitor() {
  const [data, setData] = useState(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const socket = io();
    const started = Date.now();
    let timer = setTimeout(() => setReady(true), 5000); // do not wait forever
    socket.on("state", (state) => {
      setData(state);
      clearTimeout(timer);
      timer = setTimeout(() => setReady(true), Math.max(0, 1500 - (Date.now() - started)));
    });
    socket.on("disconnect", () => setData(EMPTY));
    return () => {
      clearTimeout(timer);
      socket.disconnect();
    };
  }, []);

  return { ...data, ready };
}