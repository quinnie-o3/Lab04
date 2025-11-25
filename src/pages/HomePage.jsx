import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="stack">
      <h1>Lab 4 Menu</h1>
      <p className="page-lead">
        Collection of small exercises. Pick one to open its demo.
      </p>
      <ul>
        <li className="list-tile">
          <span className="badge">Capstone</span>{' '}
          <Link to="/login">BlogDash (Login + Dashboard)</Link>
        </li>
        <li className="list-tile">
          <span className="badge">Exercise 1.3</span>{' '}
          <Link to="/mouse-tracker">MouseTracker</Link>
        </li>
        <li className="list-tile">
          <span className="badge">Exercise 2.1</span>{' '}
          <Link to="/uncontrolled-login">UncontrolledLogin</Link>
        </li>
        <li className="list-tile">
          <span className="badge">Exercise 3.2</span>{' '}
          <Link to="/post-fetcher">PostFetcher</Link>
        </li>
        <li className="list-tile">
          <span className="badge">Exercise 4.1</span>{' '}
          <Link to="/controlled-signup">ControlledSignup</Link>
        </li>
        <li className="list-tile">
          <span className="badge">Exercise 6.2</span>{' '}
          <Link to="/theme">ThemeApp (Context)</Link>
        </li>
        <li className="list-tile">
          <span className="badge">Exercise 7.2</span>{' '}
          <Link to="/persistent-counter">PersistentCounter (useLocalStorage)</Link>
        </li>
      </ul>
    </div>
  );
}
