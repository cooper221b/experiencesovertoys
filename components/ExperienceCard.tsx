'use client';

import Image from 'next/image';
import { Experience, Child } from '@/types';

interface ExperienceCardProps {
  experience: Experience;
  child?: Child;
  onClick?: () => void;
}

export default function ExperienceCard({ experience, child, onClick }: ExperienceCardProps) {
  const progress = (experience.raised / experience.totalCost) * 100;

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 bg-white"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {child && (
          <div
            className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold shadow-lg text-sm"
            style={{ backgroundColor: child.color }}
          >
            {child.name[0]}
          </div>
        )}
        {experience.isCompleted && (
          <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            Completed
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
          {experience.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {experience.shortDescription}
        </p>

        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">
              ${experience.raised.toLocaleString()} of ${experience.totalCost.toLocaleString()}
            </span>
            <span className="font-semibold text-gray-900">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>

        {experience.location && (
          <p className="text-xs text-gray-500 mt-3">
            {experience.location}
          </p>
        )}
      </div>
    </div>
  );
}
