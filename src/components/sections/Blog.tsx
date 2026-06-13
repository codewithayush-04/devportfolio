import { motion } from "framer-motion";
import { FaArrowRight, FaCalendar } from "react-icons/fa";
import SectionHeading from "../ui/SectionHeading";
import { blogPosts } from "../../data/blog";

export default function Blog() {
  return (
    <section id="blog" className="section-padding relative z-10">
      <div className="container-custom">
        <SectionHeading
          subtitle="Blog"
          title="Latest Articles"
          description="Thoughts on development, learning, and technology"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-light rounded-2xl overflow-hidden group hover:shadow-lg hover:shadow-primary/10 transition-all"
              whileHover={{ y: -5 }}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full bg-primary/90 text-white">
                  {post.category}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <FaCalendar className="w-3 h-3" />
                  {post.date}
                  <span>&bull;</span>
                  {post.readTime}
                </div>
                <h3 className="font-bold mb-2 line-clamp-2 group-hover:text-primary dark:group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-primary dark:text-accent hover:gap-3 transition-all cursor-pointer">
                  Read More <FaArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
