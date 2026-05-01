import {
  BlogPost,
  Category,
  Highlight,
  NavItem,
  Service,
  Stat,
  Testimonial,
  Tutor,
} from "../types/content";

import categoryMusicEvent from "../assets/our_category/Group 13 (1).png";
import categoryMusicLessons from "../assets/our_category/Group 14.png";
import serviceComponent from "../assets/our_services/Component 6.png";
import tutorComponent from "../assets/our_tutors/Component 6.png";
import guitarImage from "../assets/guitar/guitar.png";
import aboutImage1 from "../assets/about_usicly/unsplash_AW1vLlH39Ww.png";
import aboutImage2 from "../assets/about_usicly/unsplash_E6PFoNpnzWA.png";
import aboutImage3 from "../assets/about_usicly/unsplash_fS2hKXLejQI.png";
import blogImage1 from "../assets/latest_blogs/unsplash_d9_2kPJBG0U.png";
import blogImage2 from "../assets/latest_blogs/unsplash_s2zvHYcLbzM.png";
import blogImage3 from "../assets/latest_blogs/unsplash_YdlaOQS3id4.png";

export {
  aboutImage1,
  aboutImage2,
  aboutImage3,
  tutorComponent,
  guitarImage,
  blogImage1,
  blogImage2,
  blogImage3,
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Tutor", href: "#tutors" },
  { label: "Updates", href: "#blogs" },
  { label: "About Us", href: "#about" },
  { label: "Subscription", href: "#footer" },
  { label: "Contact Us", href: "#contact" },
  { label: "Booking", href: "#contact" },
];

export const heroHighlights: Highlight[] = [
  { label: "Piano lessons" },
  { label: "Live concerts" },
  { label: "Guitar classes" },
];

export const categories: Category[] = [
  {
    title: "Music Event",
    description:
      "Book polished performers, curated lineups, and event-ready talent for private and public experiences.",
    cta: "Book artists",
    image: categoryMusicEvent,
  },
  {
    title: "Music Lessons",
    description:
      "Learn from working musicians through private sessions, cohort classes, and structured mastery tracks.",
    cta: "Find a teacher",
    image: categoryMusicLessons,
  },
];

export const services: Service[] = [
  { title: "Live Band", image: serviceComponent },
];

export const tutors: Tutor[] = [
  { title: "Guitar Teacher", image: tutorComponent },
];

export const stats: Stat[] = [
  { value: "5K+", label: "Active Artists" },
  { value: "2K+", label: "Music Learners" },
  { value: "1K+", label: "Events Completed" },
  { value: "50+", label: "Expert Tutors" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Usicly Music Academy has been an incredible place for my musical journey. The instructors are not only highly skilled but also genuinely passionate about teaching. The personalized attention I received helped me improve rapidly.",
    name: "Darshna Kurdia",
    role: "Vocal Student",
    avatar: tutorComponent,
    accentColor: "blue",
  },
  {
    quote:
      "Usicly Private Limited made our event truly unforgettable. Their talented musicians created the perfect atmosphere, and the entire process was seamless from start to finish. I highly recommend Usicly.",
    name: "Dr. Narendra",
    role: "Music Professor",
    avatar: aboutImage1,
    accentColor: "orange",
  },
  {
    quote:
      "Usicly Music Academy has been an incredible place for my musical journey. The instructors are not only highly skilled but also genuinely passionate about teaching. The personalized attention I received helped me improve rapidly.",
    name: "Darshna Kurdia",
    role: "Vocal Student",
    avatar: tutorComponent,
    accentColor: "blue",
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: "Choosing the Right Instrument",
    description:
      "A grounded framework for matching beginner goals with the instrument that keeps momentum alive.",
    image: blogImage1,
  },
  {
    title: "Best Music Courses for Beginners",
    description:
      "How to compare formats, coach quality, and learning paths before you commit to a course.",
    image: blogImage2,
  },
  {
    title: "Building a Career in Music",
    description:
      "Practical advice on portfolio building, positioning, and growing your network with intention.",
    image: blogImage3,
  },
];
