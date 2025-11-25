import useLocalStorage from '../hooks/useLocalStorage';

export default function PersistentCounter() {
  const [count, setCount] = useLocalStorage('myCounter', 0);

  return (
    <div className="stack card" style={{ width: 'fit-content' }}>
      <p className="muted">Value is stored in localStorage</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
    </div>
  );
}
