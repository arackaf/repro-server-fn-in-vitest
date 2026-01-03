import { createMiddleware, createServerFn } from "@tanstack/react-start";

export const serverFn = createServerFn().handler(async () => {
  return {
    value: 0,
  };
});

export const cachingMiddleware = createMiddleware({ type: "request" }).server(async ({}) => {
  // return { result: { value: 12 } };
  // return new Response(JSON.stringify({ result: { value: 12 } }), { headers: { "Content-Type": "application/json" }, status: 200 });
  // return { result: { value: 12 } };
  // throw { value: 12 };
  throw new Response(JSON.stringify({ result: { value: 12, cached: true } }), { headers: { "Content-Type": "application/json" }, status: 300 });
  throw new Response(JSON.stringify({ result: { value: 12, cached: true } }), { headers: { "Content-Type": "application/json" }, status: 429 });
});

export const serverFnWithMiddleware = createServerFn()
  .middleware([cachingMiddleware])
  .handler(async () => {
    return Math.random() > 0.5
      ? {
          value: 0,
        }
      : new Response(JSON.stringify({ result: { xxx: 12 } }), { headers: { "Content-Type": "application/json" }, status: 200 });
  });

export const xxx = createServerFn()
  //.middleware([cachingMiddleware])
  .handler(async () => {
    const foo = await serverFnWithMiddleware();
    return foo;
  });
