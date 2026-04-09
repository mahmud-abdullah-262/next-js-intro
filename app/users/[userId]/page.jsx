

const Userinfo = async ({params}) => {
  const {userId} = await params;
  
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
  const user = await res.json();
  console.log(userId ,user)
  return (
    <div>
      <h1>{user.name}</h1>
      <h1>{user.phone}</h1>
    </div>
  );
};

export default Userinfo;