import { Link } from "react-router";
import { useDocumentTitle } from "../useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Page not found | Erik");
  return (
    <section className="mx-auto max-w-2xl px-4 py-28 text-center">
      <p className="font-display text-6xl font-extrabold text-leaf-500">404</p>
      <h1 className="mt-4 font-display text-2xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-white/70">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-forest-600 px-6 py-3 font-medium hover:bg-leaf-500">
        Back to home
      </Link>
    </section>
  );
}
