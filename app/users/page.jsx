import Link from 'next/link';
import React from 'react';


 
export const metadata = {
  title: 'users',
  description: 'all the user Data here',
}

const UsersPage = async () => {
  
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  const users = await res.json();
  
  return (
    <div className='grid grid-cols-3 gap-4 container mx-auto my-6'>
      {users.map(user => <div key={user.id} className="card bg-primary text-primary-content">
  <div className="card-body">
    <h2 className="card-title">{user.name}</h2>
    <p>{user.email}</p>
    <div className="card-actions justify-end">
     <Link href={`/users/${user.id}`}> <button className="btn">show info</button></Link>
    </div>
  </div>
</div>)}
    </div>
  );
};

export default UsersPage;