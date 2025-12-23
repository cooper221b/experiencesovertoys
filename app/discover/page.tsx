'use client';

import { useState } from 'react';
import ExperienceCard from '@/components/ExperienceCard';
import ExperienceModal from '@/components/ExperienceModal';
import SearchFilters from '@/components/SearchFilters';
import { sampleExperiences, sampleChildren, topExperiencesByAge } from '@/lib/data';
import { Experience, AgeGroup, Interest } from '@/types';

export default function DiscoverPage() {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<AgeGroup | 'all'>('all');
  const [selectedInterests, setSelectedInterests] = useState<Interest[]>([]);
  const [viewMode, setViewMode] = useState<'all' | 'top25'>('all');

  const handleInterestToggle = (interest: Interest) => {
    setSelectedInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const filteredExperiences = sampleExperiences.filter((experience) => {
    const matchesSearch = experience.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      experience.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      experience.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAgeGroup = selectedAgeGroup === 'all' || experience.ageGroup === selectedAgeGroup;

    const matchesInterests = selectedInterests.length === 0 ||
      selectedInterests.some(interest => experience.interests.includes(interest));

    return matchesSearch && matchesAgeGroup && matchesInterests;
  });

  const displayExperiences = viewMode === 'all' ? filteredExperiences :
    selectedAgeGroup !== 'all' ? topExperiencesByAge[selectedAgeGroup] : filteredExperiences;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Discover Experiences</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Find the perfect experience to inspire and create lasting memories
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Filters</h2>
              <SearchFilters
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedAgeGroup={selectedAgeGroup}
                onAgeGroupChange={setSelectedAgeGroup}
                selectedInterests={selectedInterests}
                onInterestToggle={handleInterestToggle}
              />
            </div>
          </aside>

          <main className="flex-1">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {displayExperiences.length} {displayExperiences.length === 1 ? 'Experience' : 'Experiences'}
                </h2>
                <p className="text-gray-600 mt-1">
                  {viewMode === 'top25' ? 'Top recommendations' : 'All available experiences'}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    viewMode === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setViewMode('top25')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    viewMode === 'top25'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Top 25
                </button>
              </div>
            </div>

            {displayExperiences.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-md p-12 text-center">
                <svg
                  className="w-16 h-16 text-gray-400 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No experiences found</h3>
                <p className="text-gray-600">Try adjusting your filters or search query</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {displayExperiences.map((experience) => {
                  const child = sampleChildren.find(c => c.id === experience.childId);
                  return (
                    <ExperienceCard
                      key={experience.id}
                      experience={experience}
                      child={child}
                      onClick={() => setSelectedExperience(experience)}
                    />
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>

      {selectedExperience && (
        <ExperienceModal
          experience={selectedExperience}
          child={sampleChildren.find(c => c.id === selectedExperience.childId)}
          isOpen={!!selectedExperience}
          onClose={() => setSelectedExperience(null)}
        />
      )}
    </div>
  );
}
