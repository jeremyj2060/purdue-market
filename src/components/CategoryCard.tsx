import Link from "next/link";
import {
  Sofa,
  Monitor,
  BookOpen,
  UtensilsCrossed,
  Shirt,
  Lamp,
  Bike,
  Gift,
  Package,
} from "lucide-react";
import type { Category } from "@/lib/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sofa,
  Monitor,
  BookOpen,
  UtensilsCrossed,
  Shirt,
  Lamp,
  Bike,
  Gift,
  Package,
};

interface CategoryCardProps {
  name: Category;
  icon: string;
  count: number;
}

export default function CategoryCard({ name, icon, count }: CategoryCardProps) {
  const Icon = iconMap[icon] || Package;

  return (
    <Link
      href={`/listings?category=${encodeURIComponent(name)}`}
      className="group flex flex-col items-center p-5 rounded-xl border border-gray-100 bg-white
                 hover:border-purdue-gold hover:shadow-md transition-all duration-300"
    >
      <div className="w-14 h-14 rounded-full bg-gold-50 flex items-center justify-center mb-3 
                      group-hover:bg-purdue-gold group-hover:text-purdue-black transition-colors duration-300">
        <Icon className="h-6 w-6 text-purdue-old-gold group-hover:text-purdue-black transition-colors duration-300" />
      </div>
      <span className="text-sm font-semibold text-gray-900 text-center">{name}</span>
      <span className="text-xs text-gray-500 mt-1">{count} items</span>
    </Link>
  );
}
