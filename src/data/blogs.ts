
export interface Blog {
  id: number;
  title: string;
  category: string;
  date: string;
  description: string;
  image: string;
  readTime: string;
}

export const blogs: Blog[] = [
  {
    id: 1,
    title: "10 Benefits of Regular Exercise",
    category: "FITNESS",
    date: "24 Dec 2026",
    description:
      "Discover how regular exercise improves your physical health, mental wellness and overall lifestyle.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=85",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Healthy Nutrition for Muscle Growth",
    category: "NUTRITION",
    date: "20 Dec 2026",
    description:
      "Learn about essential nutrients and healthy food choices that support muscle growth and recovery.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=85",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Best Workout Tips for Beginners",
    category: "WORKOUT",
    date: "15 Dec 2026",
    description:
      "Start your fitness journey with simple workout tips, proper techniques and consistent training habits.",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=85",
    readTime: "4 min read",
  },
];
