import Link from 'next/link';

export function MarketingNav() {
  return (
    <div className="topnav">
      <div className="container inner">
        <Link href="/" className="brand">NEXA</Link>
        <div className="navlinks">
          <Link href="/pricing">Pricing</Link>
          <Link href="/demo">Book demo</Link>
          <Link href="/login" className="btn btn-secondary">Login</Link>
        </div>
      </div>
    </div>
  );
}
