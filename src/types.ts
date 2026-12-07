export type UserRole = 'student' | 'parent';

export type CourseLevelKey = 'beginner' | 'intermediate' | 'advanced';
export type CourseCategoryKey = 'fundamentals' | 'braking_turns' | 'freestyle';
export type SubmissionStatusKey = 'pending' | 'approved' | 'needs_practice';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  age?: number;
  avatar: string;
  xp: number;
  level: number;
  streakDays: number;
  activePlan: 'bronze' | 'silver' | 'gold' | 'free';
  parentName?: string;
  safetyScore: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  videoUrl: string;
  isCompleted: boolean;
  order: number;
  keyPoints: string[];
}

export interface Course {
  id: string;
  title: string;
  level: CourseLevelKey;
  category: CourseCategoryKey;
  description: string;
  duration: string;
  lessonsCount: number;
  instructor: string;
  image: string;
  progress: number;
  isEnrolled: boolean;
  lessons: Lesson[];
}

export interface PracticeSubmission {
  id: string;
  studentName: string;
  lessonTitle: string;
  videoTitle: string;
  status: SubmissionStatusKey;
  coachFeedback?: string;
  submittedAt: string;
  xpEarned: number;
}

export interface PricingPlan {
  id: 'bronze' | 'silver' | 'gold';
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  color: string;
}

export const LEVEL_LABELS: Record<CourseLevelKey, string> = {
  beginner: 'مبتدی',
  intermediate: 'متوسط',
  advanced: 'پیشرفته',
};

export const CATEGORY_LABELS: Record<CourseCategoryKey, string> = {
  fundamentals: 'اصول اولیه',
  braking_turns: 'ترمز و گردش',
  freestyle: 'پرش و حرکات نمایشی',
};

export const STATUS_LABELS: Record<SubmissionStatusKey, string> = {
  pending: 'در انتظار بازخورد مربی',
  approved: 'تأیید شده',
  needs_practice: 'نیاز به تمرین بیشتر',
};
