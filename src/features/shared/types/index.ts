import type { IconSvgElement } from "@hugeicons/react";
import type { LucideIcon } from "lucide-react";

export interface NavLink {
  name: string;
  href: string;
  icon: IconSvgElement | LucideIcon;
}

export interface YearSelectProps {
  value: string;
  years: string[];
  onChange: (year: string) => void;
  className?: string;
}
