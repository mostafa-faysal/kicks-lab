"use client";
import { useState } from "react";

export default function Newsletter() {
  const [done, setDone] = useState(false);
  if (done) return <p className="text-sm text-secondary">Thanks, you are on the list.</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="flex max-w-sm gap-2">
      <input type="email" required placeholder="Email address" aria-label="Email address" className="input flex-1 rounded-full border-base-300 text-sm" />
      <button className="btn btn-neutral rounded-full px-6 text-sm font-medium normal-case">Join</button>
    </form>
  );
}
