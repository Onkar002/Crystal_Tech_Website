
import React from "react";
import { BookOpen, ArrowRight } from "lucide-react";

const Blogs = () => {
  const blogs = [
    {
      category: "Industrial Guide",
      title: "Understanding Aluminium Profiles",
      description: "Learn about aluminium profile systems and their industrial applications.",
    },
    {
      category: "Engineering",
      title: "Introduction to Linear Bearings",
      description: "Explore the role of linear bearings in precision motion systems.",
    },
    {
      category: "Technology",
      title: "Industrial Automation Components",
      description: "An overview of components used in modern industrial automation.",
    },
  ];

  return (
    <div className="theme-bg theme-text min-h-screen">
      <section className="theme-section text-center px-6 py-20">
        <h1 className="text-4xl font-bold">Our Blogs</h1>
        <p className="theme-muted mt-4">
          Insights, knowledge and updates from the industrial world.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-7">
          {blogs.map((blog) => (
            <article key={blog.title} className="theme-card rounded-xl p-7">
              <div className="theme-section h-40 rounded-lg flex items-center justify-center mb-6">
                <BookOpen size={48} className="text-blue-600" />
              </div>

              <p className="text-blue-600 text-sm font-semibold">
                {blog.category}
              </p>

              <h2 className="text-xl font-bold mt-3">{blog.title}</h2>

              <p className="theme-muted mt-3 leading-7">
                {blog.description}
              </p>

              <a href="/contact" className="inline-flex items-center gap-2 text-blue-600 mt-5 font-semibold">
                Read More <ArrowRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blogs;
