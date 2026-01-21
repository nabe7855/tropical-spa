export interface Therapist {
  id: string;
  name: string;
  age: number;
  height: number;
  bustCup?: string; // 例: 'D', 'E'
  joinedDate: string; // '2024-05-01'
  tags: string[];
  imageUrl: string;
  isNew?: boolean;
  comment: string;
  schedule: string;
}

export interface BlogPost {
  id: string;
  therapistId: string;
  therapistName: string;
  title: string;
  content: string;
  date: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  therapistName: string;
}

export type PageId =
  | "home"
  | "therapists"
  | "therapistDetail"
  | "schedule"
  | "system"
  | "blog"
  | "blogDetail"
  | "access"
  | "contact"
  | "recruit"
  | "reviews";
