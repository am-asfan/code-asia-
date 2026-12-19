"use client";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <h1 className="text-title font-bold">Something went wrong</h1>
        <button type="button" onClick={() => retry()} className="mt-8 min-h-12 rounded-full bg-ink px-8 font-medium text-white hover:bg-brand">
          Try again
        </button>
      </div>
    </main>
  );
}
