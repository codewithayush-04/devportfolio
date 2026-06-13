export interface Testimonial {
  id: string;
  name: string;
  position: string;
  review: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    position: "Project Mentor, KodBud Solutions",
    review:
      "Ayush demonstrated exceptional dedication during his internship. His portfolio website exceeded expectations with clean code and modern design principles.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    id: "2",
    name: "Priya Sharma",
    position: "Team Lead, Tech Club",
    review:
      "A proactive developer who consistently delivers quality work. His React projects show strong understanding of component architecture and UI/UX.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: "3",
    name: "Amit Patel",
    position: "Senior Developer",
    review:
      "Ayush has a great problem-solving mindset. His C++ and web development skills make him a versatile developer ready for real-world challenges.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
];
