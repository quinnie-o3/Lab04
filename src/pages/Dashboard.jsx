import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

export default function Dashboard() {
  const { data, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  if (!data) {
    return null;
  }

  return (
    <div className="stack">
      <h1>BlogDash - Posts</h1>
      <p className="page-lead">Post list fetched from jsonplaceholder.</p>
      <ul>
        {data.map((post) => (
          <li key={post.id} className="list-tile">
            <Link to={`/dashboard/post/${post.id}`}>
              {post.id}. {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
