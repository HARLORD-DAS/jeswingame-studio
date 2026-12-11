import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search games by title, genre, or tag...',
  className = '',
}: SearchBarProps) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search
        className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#486581]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search games"
        className="w-full rounded-xl border border-[#DCE6F2] bg-white py-2.5 pl-10 pr-10 text-sm text-[#102A43] placeholder-[#627D98] shadow-xs transition focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#60A5FA]/35"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 rounded-full p-1 text-[#627D98] transition hover:bg-[#F3F7FC] hover:text-[#102A43]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
