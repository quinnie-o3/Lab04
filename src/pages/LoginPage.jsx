import { useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const usernameRef = useRef(null);

  useEffect(() => {
    if (usernameRef.current) {
      usernameRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    login();
  };

  return (
    <div className="stack">
      <h1>BlogDash - Login</h1>
      <p className="page-lead">
        Simple login demo. Type anything and submit to access the Dashboard.
      </p>
      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input ref={usernameRef} type="text" name="username" />
        </label>
        <label>
          Password
          <input type="password" name="password" />
        </label>
        <button type="submit">Log in</button>
      </form>
    </div>
  );
}
