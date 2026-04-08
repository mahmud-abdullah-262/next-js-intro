
async function getBlogs() {
  const res = await fetch("http://localhost:3000/blogData.json", {
    cache: "no-store",
  });

  return res.json();
}

const BlogDetailsPage = async ({ params }) => {
  const { blogid } = await params;
  console.log(blogid)
  const blogs = await getBlogs();
console.log(blogs)
  const expectedBlog = blogs.find(blog => blog.id == blogid  )

  console.log(expectedBlog)
  return (
    <div>
      <h1>blog details coming soon!</h1>

     { expectedBlog && 
        <h1>{expectedBlog.title}</h1>
      }
    </div>
  );
};

export default BlogDetailsPage;