import redis from "@/config/redis";

export const wsService = {
  async subscribe(channel: string, callback: (data: any) => void) {
    const subscriber = redis.duplicate();
    await subscriber.subscribe(channel);

    subscriber.on("message", (ch, message) => {
      if (ch === channel) {
        callback(JSON.parse(message));
      }
    });

    return () => subscriber.unsubscribe(channel);
  },

  async publish(channel: string, data: any) {
    await redis.publish(channel, JSON.stringify(data));
  },

  getChannelName(type: string, id: string) {
    return `${type}:${id}`;
  },
};
