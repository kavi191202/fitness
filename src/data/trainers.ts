
export interface Trainer {
  id: number;
  name: string;
  specialization: string;
  experience: string;
  image: string;
  description: string;
  social: {
    instagram: string;
    facebook: string;
  };
}

export const trainers: Trainer[] = [
  {
    id: 1,
    name: "Alex Morgan",
    specialization: "Strength Trainer",
    experience: "8 Years Experience",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=700&q=85",
    description:
      "Helping members build strength, improve performance and achieve their fitness goals.",
    social: {
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
    },
  },
  {
    id: 2,
    name: "Sarah Wilson",
    specialization: "Yoga Instructor",
    experience: "6 Years Experience",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=700&q=85",
    description:
      "Guiding people towards better flexibility, balance and a healthy lifestyle.",
    social: {
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
    },
  },
  {
    id: 3,
    name: "David Smith",
    specialization: "Fitness Coach",
    experience: "10 Years Experience",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=700&q=85",
    description:
      "Creating effective workout programs to improve fitness and overall strength.",
    social: {
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
    },
  },
  {
    id: 4,
    name: "Emily Johnson",
    specialization: "Nutrition Expert",
    experience: "7 Years Experience",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700&q=85",
    description:
      "Supporting members with balanced nutrition and practical healthy eating habits.",
    social: {
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
    },
  },
];
