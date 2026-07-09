"use client";

import React from "react";
import { InlineErrorState } from "@/components/enterprise-ui";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <main className="portal-bg grid min-h-screen place-items-center p-6">
      <div className="w-full max-w-xl space-y-4">
        <InlineErrorState
          title="Unexpected interface error"
          detail="The page could not finish rendering. Try again to recover the current view."
        />
        <button
          type="button"
          onClick={reset}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Retry
        </button>
      </div>
    </main>
  );
}
