
import {
  UserRound,
  Apple,
  Dumbbell,
  ShowerHead,
  LockKeyhole,
  UsersRound,
} from "lucide-react";

import type { Facility } from "@/types";

export const facilities: Facility[] = [
  {
    id: 1,
    title: "Personal Trainer",
    description:
      "Get personalized workout guidance from our professional fitness trainers to achieve your fitness goals.",
    icon: UserRound,
  },
  {
    id: 2,
    title: "Nutrition Plan",
    description:
      "Follow healthy and balanced meal plans designed to support your fitness journey and lifestyle.",
    icon: Apple,
  },
  {
    id: 3,
    title: "Exclusive Instruments",
    description:
      "Train with modern gym equipment and high-quality machines for an effective workout experience.",
    icon: Dumbbell,
  },
  {
    id: 4,
    title: "Shower Facility",
    description:
      "Refresh yourself after your workout with clean and comfortable shower facilities.",
    icon: ShowerHead,
  },
  {
    id: 5,
    title: "Personal Locker",
    description:
      "Keep your personal belongings safe with our convenient and secure locker facilities.",
    icon: LockKeyhole,
  },
  {
    id: 6,
    title: "Fitness Community",
    description:
      "Stay motivated, meet fitness enthusiasts and achieve your goals together.",
    icon: UsersRound,
  },
];
