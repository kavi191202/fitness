
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  message: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Michael Johnson",
    role: "FITBEGIN Member",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=85",
    rating: 5,
    message:
      "FITBEGIN completely changed my fitness journey. The trainers are supportive, the facilities are excellent and I feel healthier every day.",
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Fitness Enthusiast",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=85",
    rating: 5,
    message:
      "I love the positive environment here. The workout programs and nutrition guidance helped me become more confident and consistent.",
  },
  {
    id: 3,
    name: "David Miller",
    role: "Premium Member",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=85",
    rating: 5,
    message:
      "The personal trainers understand individual fitness goals. Their guidance and encouragement make every workout enjoyable.",
  },
];
