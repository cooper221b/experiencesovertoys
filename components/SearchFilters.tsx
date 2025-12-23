'use client';

import { AgeGroup, Interest } from '@/types';
import { allInterests } from '@/lib/data';

interface SearchFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedAgeGroup: AgeGroup | 'all';
  onAgeGroupChange: (ageGroup: AgeGroup | 'all') => void;
  selectedInterests: Interest[];
  onInterestToggle: (interest: Interest) => void;
}

const ageGroups: { value: AgeGroup | 'all'; label: string }[] = [
  { value: 'all', label: 'All Ages' },
  { value: '3-5', label: '3-5 years' },
  { value: '6-9', label: '6-9 years' },
  { value: '10-14', label: '10-14 years' },
  { value: '15-18', label: '15-18 years' },
  { value: '19-21', label: '19-21 years' },
];

export default function SearchFilters({
  searchQuery,
  onSearchChange,
  selectedAgeGroup,
  onAgeGroupChange,
  selectedInterests,
  onInterestToggle,
}: SearchFiltersProps) {
  return (
    <div className="space-y-6">
      <div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search experiences..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-12 py-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          />
          <svg
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
          Age Group
        </h3>
        <div className="flex flex-wrap gap-2">
          {ageGroups.map((age) => (
            <button
              key={age.value}
              onClick={() => onAgeGroupChange(age.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedAgeGroup === age.value
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {age.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
          Interests
        </h3>
        <div className="flex flex-wrap gap-2">
          {allInterests.map((interest) => (
            <button
              key={interest}
              onClick={() => onInterestToggle(interest)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedInterests.includes(interest)
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {interest}
            </button>
          ))}
        </div>
      </div>

      {(searchQuery || selectedAgeGroup !== 'all' || selectedInterests.length > 0) && (
        <button
          onClick={() => {
            onSearchChange('');
            onAgeGroupChange('all');
            selectedInterests.forEach(interest => onInterestToggle(interest));
          }}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
