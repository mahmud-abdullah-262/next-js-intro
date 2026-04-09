// app/blog/page.js

import Link from "next/link";


async function getBlogs() {
  const res = await fetch("http://localhost:3000/blogData.json", {
    cache: "no-store",
  });

  return res.json();
}

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <div>
      <h1 className="font-bold text-3xl mb-4 text-center">Blogs</h1>
      <div className="grid grid-cols-3 gap-4 container mx-auto ">
        {blogs.map((blog) => (
          <div
            className="border border-red-400 rounded-2xl shadow p-6 space-y-2"
            key={blog.id}
          >
            <h1 className="font-bold text-lg">{blog.title}</h1>
            <p>{blog.content}</p>
            <Link href={`/blogs/${blog.id}`} className="btn btn-success">Show Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
