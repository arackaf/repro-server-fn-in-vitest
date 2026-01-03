import { serverFnWithMiddleware, xxx } from "@/lib/serverFn";
import { createFileRoute } from "@tanstack/react-router";
import { createMiddleware } from "@tanstack/react-start";

export const mid = createMiddleware({ type: "request" }).server(async ({ next, pathname, request }) => {
  console.log("\npathname", pathname, "\n");
  console.log("\nrequest", request.url, "\n");

  return next({ context: { test: "test" } });
});

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-800 to-slate-900">
      <button
        className="border p-2 rounded-md"
        onClick={() => {
          // xxx().then((res) => {});
          serverFnWithMiddleware()
            .then((res) => {
              console.log("RESULT", res);
            })
            .catch((err) => {
              console.log("ERROR", { err });
            });
        }}
      >
        Server fn
      </button>
    </div>
  );
}
