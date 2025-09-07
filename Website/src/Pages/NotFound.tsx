import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-semibold text-slate-900">Page not found</h2>
      <p className="mt-2 text-slate-600">The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500">
        Go Home
      </Link>
    </section>
  );
}
