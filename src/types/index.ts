
import type { LucideIcon } from "lucide-react";

export interface Facility {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  background: string;
}


export interface Membership {
  id: number;
  name: string;
  price: number;
  duration: string;
  description: string;
  features: string[];
  popular: boolean;
}

