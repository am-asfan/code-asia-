import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <h1 className="text-title font-bold">404</h1>
        <p className="mb-8 mt-2 text-center text-lg text-muted">This page could not be found.</p>
        <ButtonLink href="/">Home</ButtonLink>
      </div>
    </main>
  );
}
