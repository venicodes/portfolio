"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Rendered on the client so the year is never frozen into a cached build. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <span suppressHydrationWarning>{year ?? ""}</span>;
}
