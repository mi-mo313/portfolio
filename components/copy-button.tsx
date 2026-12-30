"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icons";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex items-center gap-3">
      <span role="status" className="text-base text-muted">
        {status === "copied" && "Copied"}
        {status === "failed" && "Could not copy"}
      </span>
      <button type="button" className="icon-button" onClick={copy} aria-label={`Copy ${label}`}>
        <Icon name={status === "copied" ? "check" : "copy"} />
      </button>
    </div>
  );
}
