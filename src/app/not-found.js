import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="wrap status-page">
      <p className="label">404</p>
      <h1>Nothing is recorded at this address.</h1>
      <p className="lede">The page you are looking for does not exist or has been moved.</p>
      <div className="actions">
        <Link href="/" className="btn">
          Back to home
        </Link>
      </div>
    </div>
  );
}
