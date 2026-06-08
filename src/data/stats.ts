import { BadgeCheck, Rocket, Star, Trophy, type LucideIcon } from "lucide-react";

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon?: LucideIcon;
}

export const companyStats: StatItem[] = [
  { value: 300, suffix: "+", label: "Positive Reviews", icon: Star },
  { value: 15, suffix: "+", label: "Years Experience", icon: Trophy },
  { value: 500, suffix: "+", label: "Projects Delivered", icon: Rocket },
  { value: 98, suffix: "%", label: "Client Satisfaction", icon: BadgeCheck },
];
