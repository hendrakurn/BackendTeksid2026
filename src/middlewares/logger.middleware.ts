import { Context } from "elysia";

export const loggerMiddleware = (ctx: Context) => {
  const start = Date.now();
  const { method, url } = ctx.request;

  return async (response: any) => {
    const duration = Date.now() - start;
    const status = ctx.set.status || 200;

    console.log(
      `[${new Date().toISOString()}] ${method.toUpperCase()} ${url} - ${status} (${duration}ms)`
    );

    return response;
  };
};
