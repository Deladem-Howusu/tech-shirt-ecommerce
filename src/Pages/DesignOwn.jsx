import { lazy, Suspense } from "react";

// Loaded on demand so the editor doesn't slow down the rest of the shop.
const Studio = lazy(() => import("../studio/Studio"));

function DesignOwn() {
  return (
    <Suspense
      fallback={
        <div className="grid h-dvh place-items-center bg-[#0d0f0e] text-sm text-gray-400">
          Opening the design studio
        </div>
      }
    >
      <Studio />
    </Suspense>
  );
}

export default DesignOwn;
