import React from 'react';
import { useFetch } from '../hooks/useFetch';
import ListItemCard from '../components/ListItemCard'; 

const PostsPage = () => {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=10');

  if (loading) return <div>Loading posts...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Posts</h2>
      <div className="list-container">
        {posts?.map((post) => (
          <ListItemCard key={post.id} title={post.title} subtitle={`Post ID: ${post.id}`} />
        ))}
      </div>
    </div>
  );
};

export default PostsPage;