import React from 'react';
import { useFetch } from '../hooks/useFetch';
import ListItemCard from '../components/ListItemCard'; 

const UsersPage = () => {
  const { data: users, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users?_limit=10');

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Users</h2>
      <div className="list-container">
        {users?.map((user) => (
          <ListItemCard key={user.id} title={user.name} subtitle={user.email} />
        ))}
      </div>
    </div>
  );
};

export default UsersPage;