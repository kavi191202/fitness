
import type { Membership } from "@/types";

export const memberships: Membership[] = [
  {
    id: 1,
    name: "Basic Plan",
    price: 999,
    duration: "month",
    description: "Perfect for beginners starting their fitness journey.",
    features: [
      "Access to gym equipment",
      "Basic workout guidance",
      "Locker facility",
      "Standard support",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Standard Plan",
    price: 1499,
    duration: "month",
    description: "A great choice for consistent fitness training.",
    features: [
      "All Basic Plan benefits",
      "Personal trainer support",
      "Group fitness classes",
      "Nutrition guidance",
      "Priority support",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Premium Plan",
    price: 2499,
    duration: "month",
    description: "Complete fitness support for your transformation.",
    features: [
      "All Standard Plan benefits",
      "Personal training sessions",
      "Customized workout plan",
      "Advanced nutrition plan",
      "Progress tracking",
    ],
    popular: false,
  },
];
