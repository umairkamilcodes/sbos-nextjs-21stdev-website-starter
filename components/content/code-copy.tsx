"use client";

import { useEffect } from "react";

/** Adds a Copy button to every code block in the article. */
export function CodeCopy({ targetId }: { targetId: string }) {
  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    root.querySelectorAll("pre").forEach((pre) => {
      if (pre.parentElement?.dataset.codeWrap) return;
      const wrap = document.createElement("div");
      wrap.dataset.codeWrap = "1";
      wrap.className = "relative group";
      pre.parentNode?.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy code");
      btn.className =
        "not-prose absolute right-2 top-2 rounded-md border border-zinc-500 bg-zinc-800/90 px-2.5 py-1 font-sans text-xs font-medium text-zinc-100 transition hover:border-primary hover:text-primary";
      btn.addEventListener("click", async () => {
        await navigator.clipboard.writeText(pre.innerText);
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = "Copy"), 1500);
      });
      wrap.appendChild(btn);
    });
  }, [targetId]);
  return null;
}
