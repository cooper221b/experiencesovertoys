'use client';

import { Experience, Child } from '@/types';
import Image from 'next/image';
import { useEffect } from 'react';

interface ExperienceModalProps {
  experience: Experience;
  child?: Child;
  isOpen: boolean;
  onClose: () => void;
}

export default function ExperienceModal({ experience, child, isOpen, onClose }: ExperienceModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const progress = (experience.raised / experience.totalCost) * 100;
  const remaining = experience.totalCost - experience.raised;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />

        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-t-2xl">
            <Image
              src={experience.imageUrl}
              alt={experience.title}
              fill
              className="object-cover"
            />
            {child && (
              <div
                className="absolute top-6 left-6 w-14 h-14 rounded-full flex items-center justify-center text-white font-bold shadow-lg text-lg"
                style={{ backgroundColor: child.color }}
              >
                {child.name[0]}
              </div>
            )}
          </div>

          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {experience.title}
                </h2>
                {child && (
                  <p className="text-lg text-gray-600">
                    For {child.name}
                  </p>
                )}
              </div>
              {experience.isCompleted && (
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                  Completed
                </span>
              )}
            </div>

            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              {experience.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Location</p>
                <p className="font-semibold text-gray-900">{experience.location}</p>
              </div>
              {experience.when && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">When</p>
                  <p className="font-semibold text-gray-900">{experience.when}</p>
                </div>
              )}
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Funding Progress</h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-900">
                    ${experience.raised.toLocaleString()}
                  </span>
                  <span className="text-gray-600">
                    of ${experience.totalCost.toLocaleString()}
                  </span>
                </div>

                <div className="w-full bg-white rounded-full h-4 overflow-hidden shadow-inner">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">
                    {Math.round(progress)}% funded
                  </span>
                  <span className="font-semibold text-gray-900">
                    ${remaining.toLocaleString()} to go
                  </span>
                </div>
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                Contribute Now
              </button>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Breakdown</h3>
              <div className="space-y-3">
                {experience.costBreakdown.tickets > 0 && (
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                      </svg>
                      Tickets
                    </span>
                    <span className="font-semibold text-gray-900">
                      ${experience.costBreakdown.tickets.toLocaleString()}
                    </span>
                  </div>
                )}
                {experience.costBreakdown.transportation > 0 && (
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Transportation
                    </span>
                    <span className="font-semibold text-gray-900">
                      ${experience.costBreakdown.transportation.toLocaleString()}
                    </span>
                  </div>
                )}
                {experience.costBreakdown.hotel > 0 && (
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      Hotel
                    </span>
                    <span className="font-semibold text-gray-900">
                      ${experience.costBreakdown.hotel.toLocaleString()}
                    </span>
                  </div>
                )}
                {experience.costBreakdown.other && experience.costBreakdown.other > 0 && (
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Other
                    </span>
                    <span className="font-semibold text-gray-900">
                      ${experience.costBreakdown.other.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {experience.isCompleted && experience.media && (
              <div className="border-t border-gray-200 pt-6 mt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Memories</h3>
                <div className="grid grid-cols-3 gap-4">
                  {experience.media.photos?.slice(0, 6).map((photo, idx) => (
                    <div key={idx} className="aspect-square rounded-lg overflow-hidden">
                      <Image
                        src={photo}
                        alt={`Memory ${idx + 1}`}
                        width={200}
                        height={200}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
