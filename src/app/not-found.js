import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="oe-status-page">
      <p className="oe-label">404</p>
      <h1 className="oe-title oe-title--page">PAGE NOT FOUND</h1>
      <p className="oe-p">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="oe-actions">
        <Link href="/" className="oe-btn oe-btn--ghost">
          Back to home
        </Link>
      </div>
    </div>
  );
}
