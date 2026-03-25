import {
  Briefcase,
  Clock3,
  Code2,
  Github,
  Globe2,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Zap,
} from "lucide-react";

import type { IconName } from "@/types/portfolio";

const iconMap = {
  briefcase: Briefcase,
  clock: Clock3,
  code: Code2,
  github: Github,
  globe: Globe2,
  "graduation-cap": GraduationCap,
  layers: Layers3,
  linkedin: Linkedin,
  mail: Mail,
  "map-pin": MapPin,
  "message-circle": MessageCircle,
  phone: Phone,
  sparkles: Sparkles,
  zap: Zap,
};

type AppIconProps = {
  className?: string;
  name: IconName;
  size?: number;
};

export function AppIcon({ className, name, size = 16 }: AppIconProps) {
  const Icon = iconMap[name];

  return <Icon className={className} size={size} />;
}
