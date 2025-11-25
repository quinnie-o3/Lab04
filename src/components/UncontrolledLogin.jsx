import { useRef } from 'react';

export default function UncontrolledLogin() {
  const usernameRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Username: ${usernameRef.current?.value || ''}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={usernameRef}
        type="text"
        placeholder="Username"
      />
      <button type="submit">Login</button>
    </form>
  );
}
