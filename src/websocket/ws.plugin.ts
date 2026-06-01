import Elysia from "elysia";
import { wsService } from "./ws.service";

export const wsPlugin = new Elysia({ prefix: "/ws" })
  .ws("/live", {
    message(ws, message: any) {
      if (message.action === "subscribe") {
        const channel = wsService.getChannelName(
          message.type,
          message.id
        );

        wsService.subscribe(channel, (data) => {
          ws.send(data);
        });

        ws.send({
          type: "subscribed",
          channel,
          timestamp: new Date().toISOString(),
        });
      }
    },
    close(ws) {
      console.log("WebSocket closed");
    },
  });
