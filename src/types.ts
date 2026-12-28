import type { LucideIcon } from "lucide-react";

export interface SituationItem {
  title: string;
  text: string;
}

export interface StepItem {
  n: string;
  icon: LucideIcon;
  title: string;
  text: string;
}

export interface ServiceItem {
  icon: LucideIcon;
  badge: string;
  title: string;
  text: string;
  items: string[];
}

export interface SeekItem {
  title: string;
  text: string;
}

export interface FaqItem {
  q: string;
  a: string;
}
