export type AgeGroup = '3-5' | '6-9' | '10-14' | '15-18' | '19-21';

export type Interest =
  | 'STEM'
  | 'Sports'
  | 'Arts & Creativity'
  | 'Nature & Outdoors'
  | 'Music & Performance'
  | 'Technology'
  | 'Adventure'
  | 'Learning & Education'
  | 'Cultural Experiences'
  | 'Space & Science';

export interface Child {
  id: string;
  name: string;
  age: number;
  ageGroup: AgeGroup;
  interests: Interest[];
  color: string; // For the icon color
}

export interface CostBreakdown {
  tickets: number;
  transportation: number;
  hotel: number;
  other?: number;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  imageUrl: string;
  totalCost: number;
  raised: number;
  costBreakdown: CostBreakdown;
  childId: string;
  ageGroup: AgeGroup;
  interests: Interest[];
  when?: string;
  location: string;
  isCompleted: boolean;
  media?: {
    photos: string[];
    videos: string[];
  };
  contributors?: {
    name: string;
    amount: number;
    date: string;
  }[];
}

export interface Family {
  id: string;
  parentName: string;
  children: Child[];
  experiences: Experience[];
}
