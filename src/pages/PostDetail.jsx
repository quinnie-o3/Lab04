import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

export default function PostDetail() {
  const { postId } = useParams();

  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  if (loading) {
    return <p>Loading post...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  if (!data) {
    return null;
  }

  return (
    <article>
      <h1>
        {data.id}. {data.title}
      </h1>
      <p>{data.body}</p>
    </article>
  );
}
