"use client";
import { useMutation } from "@tanstack/react-query";
import { http } from "@/services/http";
import Button from "./Button";

export default function ApiTester({ method = "GET", path, body }) {
  const run = useMutation({
    mutationFn: () => http.request({ method, url: path.replace(/^\/api/, ""), data: body, validateStatus: () => true }),
  });
  const res = run.data;
  return (
    <div className="rounded-xl border border-base-300 bg-base-100 p-4">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-content">{method}</span>
        <code className="flex-1 break-all">{path}</code>
        <Button className="btn-sm" onClick={() => run.mutate()} disabled={run.isPending}>{run.isPending ? "..." : "Try it"}</Button>
      </div>
      {body && <pre className="mt-3 overflow-auto rounded-lg bg-base-200 p-3 text-xs">{JSON.stringify(body, null, 2)}</pre>}
      {res && <pre className="mt-3 max-h-64 overflow-auto rounded-lg bg-neutral p-3 text-xs text-neutral-content">HTTP {res.status}{"\n"}{JSON.stringify(res.data, null, 2)}</pre>}
    </div>
  );
}
