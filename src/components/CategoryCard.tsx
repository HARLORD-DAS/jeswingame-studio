import {
  ArrowRight,
  Compass,
  Crown,
  Gauge,
  Layers,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CategoryInfo } from '../types/game';

const ICON_MAP: Record<string, LucideIcon> = {
  Swords,
  Compass,
  Gauge,
  Trophy,
  Crown,
  Layers,
  Shield,
  Sparkles,
};

interface CategoryCardProps {
  category: CategoryInfo;
  gameCount: number;
}

export function CategoryCard({ category, gameCount }: CategoryCardProps) {
  const Icon = ICON_MAP[category.iconName] ?? Sparkles;

  return (
    <Link
      to={`/games?category=${encodeURIComponent(category.name)}`}
      className="group flex flex-col justify-between rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA] hover:bg-[#F3F7FC] hover:shadow-md"
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F7FC] text-[#2563EB] transition group-hover:bg-[#2563EB] group-hover:text-white">
            <Icon className="h-5 w-5" />
          </span>
          <span className="rounded-full bg-[#F3F7FC] px-2.5 py-1 text-xs font-medium text-[#486581] group-hover:bg-white">
            {gameCount} {gameCount === 1 ? 'title' : 'titles'}
          </span>
        </div>
        <h3 className="text-base font-bold text-[#102A43] group-hover:text-[#2563EB]">
          {category.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#486581]">
          {category.description}
        </p>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
        <span>Browse {category.shortLabel}</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
