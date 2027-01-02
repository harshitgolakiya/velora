"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False in the server's HTML and true once React has taken over the page.
 * A form sent before then bypasses its submit handler, so password forms keep their button disabled until this is true.
 */
export function usePageReady() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
