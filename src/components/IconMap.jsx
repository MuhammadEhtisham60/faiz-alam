import {
  BookOpen,
  Landmark,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  Building2,
  Users,
  FileSpreadsheet,
  Target,
  Scale,
  FileCheck2,
  Compass,
  SlidersHorizontal,
  Handshake,
  ReceiptText,
  SearchCheck,
} from 'lucide-react';

const iconMap = {
  BookOpen,
  Landmark,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  Building2,
  Users,
  FileSpreadsheet,
  Target,
  Scale,
  FileCheck2,
  Compass,
  SlidersHorizontal,
  Handshake,
  ReceiptText,
  SearchCheck,
};

export function DynamicIcon({ name, className = 'w-5 h-5', strokeWidth = 1.5 }) {
  const IconComponent = iconMap[name] || Briefcase;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
