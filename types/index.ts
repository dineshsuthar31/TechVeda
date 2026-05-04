export interface Service {
  icon: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface Project {
  emoji: string;
  bg: string;
  title: string;
  desc: string;
  chip: string;
  chipColor: string;
  chipBg: string;
}

export interface Testimonial {
  text: string;
  name: string;
  role: string;
  avatar: string;
  avatarBg: string;
  stars: number;
}

export interface TechItem {
  emoji: string;
  label: string;
}

export interface WhyUsItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

export interface FooterColumn {
  heading: string;
  links: string[];
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "white";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
}

export interface PillProps {
  children: React.ReactNode;
}

export interface SectionHeaderProps {
  pill?: string;
  title: React.ReactNode;
  subtitle?: string;
}
