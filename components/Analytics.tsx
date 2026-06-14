"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureUtm, track } from "@/lib/track";

/** Erfasst UTM beim ersten Load und loggt einen PAGE_VIEW pro Navigation. */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    captureUtm();
  }, []);

  useEffect(() => {
    // /admin nicht tracken (interne Seite).
    if (pathname.startsWith("/admin")) return;
    track("PAGE_VIEW", { path: pathname });
  }, [pathname]);

  return null;
}
