
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  qualifications: string;
}

export interface PricingPlan {
  service: string;
  price: string;
  description: string;
}

export interface Testimonial {
  id: string;
  author: string;
  content: string;
  rating: number;
  date: string;
}
