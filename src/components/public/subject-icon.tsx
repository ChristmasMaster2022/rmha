import {
  Atom,
  BookMarked,
  BookOpen,
  Calculator,
  Coins,
  Compass,
  Feather,
  FlaskConical,
  Globe,
  HeartPulse,
  Landmark,
  Languages,
  Laptop,
  Leaf,
  Palette,
  Scale,
  ScrollText,
  Sprout,
  Wrench,
} from "lucide-react";

const ICON_MAP = {
  Atom,
  BookMarked,
  BookOpen,
  Calculator,
  Coins,
  Compass,
  Feather,
  FlaskConical,
  Globe,
  HeartPulse,
  Landmark,
  Languages,
  Laptop,
  Leaf,
  Palette,
  Scale,
  ScrollText,
  Sprout,
  Wrench,
};

export function SubjectIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
