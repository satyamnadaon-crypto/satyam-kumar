export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface WorkCase {
  id: string;
  title: string;
  category: string;
  duration: string;
  retentionLift: string;
  views: string;
  description: string;
  thumbnail: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  avatarBg: string;
  metric: string;
}
