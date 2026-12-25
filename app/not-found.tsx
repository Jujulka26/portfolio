import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap lost">
      <h1>Page not found</h1>
      <p>The link may be old or mistyped.</p>
      <Link className="btn" href="/">Go to the home page</Link>
    </main>
  );
}
