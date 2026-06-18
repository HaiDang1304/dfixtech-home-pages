"use client";

import {
  Cursor,
  CursorFollow,
  CursorProvider,
} from "@/components/animate-ui/components/animate/cursor";

export function CustomerCursor() {
  return (
    <CursorProvider global className="pointer-events-none fixed inset-0 z-[9999]">
      <Cursor className="size-7 text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.35)]" />
      <CursorFollow
        side="bottom"
        sideOffset={14}
        align="center"
        className="rounded-md border border-black/10 bg-white px-2.5 py-1 text-xs font-semibold lowercase text-[#0b0d12] shadow-[0_10px_30px_rgba(0,0,0,0.22)]"
      >
        customer
      </CursorFollow>
    </CursorProvider>
  );
}
