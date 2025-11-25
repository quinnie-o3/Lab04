import { useEffect, useState } from 'react';

export default function PostFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPost() {
      setLoading(true);
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts/1',
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const json = await res.json();
        setData(json);
        setError(null);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err);
        setData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();

    return () => controller.abort();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  return (
    <article>
      <h1>{data.title}</h1>
      <p>{data.body}</p>
    </article>
  );
}
