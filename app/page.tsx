'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import ExperienceCard from '@/components/ExperienceCard';
import ExperienceModal from '@/components/ExperienceModal';
import { sampleExperiences, sampleChildren } from '@/lib/data';
import { Experience } from '@/types';

export default function Home() {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  const featuredExperiences = sampleExperiences.slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Experiences
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover amazing experiences that create lasting memories and inspire young minds
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {featuredExperiences.map((experience) => {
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

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to create unforgettable memories?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join families who are choosing meaningful experiences over material gifts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/discover"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Browse All Experiences
            </a>
            <a
              href="/profile"
              className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-50 transition-all duration-200 shadow-md"
            >
              Create Your Profile
            </a>
          </div>
        </div>
      </main>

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
