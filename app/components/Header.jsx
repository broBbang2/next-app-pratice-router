import Link from "next/link";

export default function Header() {
  return (
    <header className="container" style={{ marginBottom: 18 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <strong>Next Pratice</strong>
        <nav className="row">
          <Link href="/">Home</Link>
          <Link href="/posts">Posts</Link>
        </nav>
      </div>
      <hr
        style={{ marginTop: 12, border: "none", borderTop: "1px solid #EEE" }}
      />
    </header>
  );
}
