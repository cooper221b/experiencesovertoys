'use client';

import { useState } from 'react';
import ExperienceCard from '@/components/ExperienceCard';
import ExperienceModal from '@/components/ExperienceModal';
import { sampleFamily } from '@/lib/data';
import { Experience, Child } from '@/types';

export default function ProfilePage() {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [selectedChild, setSelectedChild] = useState<string | 'all'>('all');
  const [showAddExperience, setShowAddExperience] = useState(false);
  const [showUploadMedia, setShowUploadMedia] = useState(false);

  const { parentName, children, experiences } = sampleFamily;

  const filteredExperiences = selectedChild === 'all'
    ? experiences
    : experiences.filter(exp => exp.childId === selectedChild);

  const activeExperiences = filteredExperiences.filter(exp => !exp.isCompleted);
  const completedExperiences = filteredExperiences.filter(exp => exp.isCompleted);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {parentName}!</h1>
          <p className="text-xl text-blue-100">Manage your family's experiences</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Family</h2>

              <div className="space-y-4">
                <button
                  onClick={() => setSelectedChild('all')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    selectedChild === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="font-semibold">All Children</div>
                  <div className={`text-sm ${selectedChild === 'all' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {experiences.length} experiences
                  </div>
                </button>

                {children.map((child) => {
                  const childExperiences = experiences.filter(exp => exp.childId === child.id);
                  return (
                    <button
                      key={child.id}
                      onClick={() => setSelectedChild(child.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        selectedChild === child.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                          style={{ backgroundColor: child.color }}
                        >
                          {child.name[0]}
                        </div>
                        <div>
                          <div className="font-semibold">{child.name}</div>
                          <div className={`text-sm ${selectedChild === child.id ? 'text-blue-100' : 'text-gray-500'}`}>
                            Age {child.age}
                          </div>
                        </div>
                      </div>
                      <div className={`text-sm ${selectedChild === child.id ? 'text-blue-100' : 'text-gray-500'}`}>
                        {childExperiences.length} experiences
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setShowAddExperience(true)}
                className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg"
              >
                + Add Experience
              </button>
            </div>
          </aside>

          <main className="lg:col-span-3">
            {activeExperiences.length > 0 && (
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Experiences</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {activeExperiences.map((experience) => {
                    const child = children.find(c => c.id === experience.childId);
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
              </section>
            )}

            {completedExperiences.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Completed Experiences</h2>
                  <button
                    onClick={() => setShowUploadMedia(true)}
                    className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Upload Photos/Videos
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {completedExperiences.map((experience) => {
                    const child = children.find(c => c.id === experience.childId);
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
              </section>
            )}

            {filteredExperiences.length === 0 && (
              <div className="bg-white rounded-2xl shadow-md p-12 text-center">
                <div className="text-6xl mb-4">🎈</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No experiences yet</h3>
                <p className="text-gray-600 mb-6">
                  Start creating amazing memories by adding your first experience!
                </p>
                <button
                  onClick={() => setShowAddExperience(true)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                >
                  Add Your First Experience
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {selectedExperience && (
        <ExperienceModal
          experience={selectedExperience}
          child={children.find(c => c.id === selectedExperience.childId)}
          isOpen={!!selectedExperience}
          onClose={() => setSelectedExperience(null)}
        />
      )}

      {showAddExperience && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={() => setShowAddExperience(false)}
            />
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Experience</h2>
              <p className="text-gray-600 mb-6">
                Browse the <a href="/discover" className="text-blue-600 hover:underline">Discover</a> page to find experiences, or create a custom one here.
              </p>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Experience title"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Description"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Total cost"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select child</option>
                  {children.map((child) => (
                    <option key={child.id} value={child.id}>{child.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setShowAddExperience(false)}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Add logic to save experience
                    setShowAddExperience(false);
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
                >
                  Add Experience
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showUploadMedia && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={() => setShowUploadMedia(false)}
            />
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload Photos & Videos</h2>
              <p className="text-gray-600 mb-6">
                Share the memories from your completed experiences!
              </p>

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-500 transition-colors cursor-pointer">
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
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-lg font-semibold text-gray-900 mb-2">
                  Drop files here or click to upload
                </p>
                <p className="text-sm text-gray-500">
                  Supports JPG, PNG, MP4, MOV (max 50MB per file)
                </p>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setShowUploadMedia(false)}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Add logic to upload media
                    setShowUploadMedia(false);
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
                >
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
