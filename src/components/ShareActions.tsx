import { useEffect, useState } from "react";

type Props = {
  path: string;
  title: string;
  text?: string;
};

export function ShareActions({ path, title, text }: Props) {
  const [status, setStatus] = useState("");
  const url = new URL(path, window.location.origin).href;
  const canShare = typeof navigator !== "undefined" && "share" in navigator;

  useEffect(() => {
    if (!status) return;
    const id = setTimeout(() => setStatus(""), 2000);
    return () => clearTimeout(id);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch {
      setStatus("Could not copy link");
    }
  }

  async function share() {
    try {
      await navigator.share({ title, text, url });
    } catch (err) {
      if ((err as DOMException).name !== "AbortError") {
        setStatus("Could not share");
      }
    }
  }

  const button =
    "border border-white/30 px-3 py-1.5 text-xs font-medium transition hover:border-lime-400 hover:text-lime-400";

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={copy} className={button}>
        Copy link<span className="sr-only"> to {title}</span>
      </button>
      {canShare && (
        <button type="button" onClick={share} className={button}>
          Share<span className="sr-only"> {title}</span>
        </button>
      )}
      <span role="status" className="text-xs text-lime-400">
        {status}
      </span>
    </div>
  );
}
