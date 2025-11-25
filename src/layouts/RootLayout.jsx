import { Link, Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="app-shell">
      <header className="top-bar">
        <Link to="/" className="brand">
          Lab 4
        </Link>
        <nav className="top-nav">
          <Link to="/login">BlogDash</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/mouse-tracker">MouseTracker</Link>
          <Link to="/uncontrolled-login">UncontrolledLogin</Link>
          <Link to="/post-fetcher">PostFetcher</Link>
          <Link to="/controlled-signup">ControlledSignup</Link>
          <Link to="/theme">ThemeApp</Link>
          <Link to="/persistent-counter">PersistentCounter</Link>
        </nav>
      </header>

      <main className="page-surface">
        <Outlet />
      </main>
    </div>
  );
}
