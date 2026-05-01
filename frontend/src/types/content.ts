export interface NavItem {
  label: string;
  href: string;
}

export interface Highlight {
  label: string;
}

export interface Category {
  title: string;
  description: string;
  cta: string;
  image: string;
}

export interface Service {
  title: string;
  image: string;
}

export interface Tutor {
  title: string;
  image: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  accentColor: "blue" | "orange";
}

export interface BlogPost {
  title: string;
  description: string;
  image: string;
}
