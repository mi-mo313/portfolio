import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page section min-h-[60vh]">
      <h1 className="section-title">This page does not exist</h1>
      <p className="section-lead">The address may be old or mistyped.</p>
      <Link href="/" className="button button-primary mt-8">
        <span>Go to the home page</span>
      </Link>
    </div>
  );
}
