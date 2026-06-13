export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "react-dev",
    title: "Getting Started with React Development",
    excerpt: "Essential concepts every React developer should know — components, hooks, and state management.",
    date: "Mar 15, 2025",
    category: "React Development",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
    readTime: "5 min read",
  },
  {
    id: "js-concepts",
    title: "JavaScript Concepts Every Developer Needs",
    excerpt: "Deep dive into closures, promises, async/await, and modern ES6+ features.",
    date: "Feb 28, 2025",
    category: "JavaScript Concepts",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=600&q=80",
    readTime: "7 min read",
  },
  {
    id: "dsa-journey",
    title: "My DSA Learning Journey",
    excerpt: "How I approach data structures and algorithms — strategies, resources, and daily practice.",
    date: "Jan 20, 2025",
    category: "DSA Learning Journey",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=600&q=80",
    readTime: "6 min read",
  },
  {
    id: "web-tips",
    title: "Web Development Tips for Beginners",
    excerpt: "Practical advice for building your first websites — tools, workflows, and best practices.",
    date: "Dec 10, 2024",
    category: "Web Development Tips",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
    readTime: "4 min read",
  },
];
