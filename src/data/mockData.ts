import { Course, PracticeSubmission, Badge, UserProfile, PricingPlan } from '../types';

export const INITIAL_PROFILES: Record<string, UserProfile> = {
  arshia: {
    id: 'arshia-01',
    name: 'ارشیا',
    role: 'student',
    age: 12,
    avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    xp: 1200,
    level: 2,
    streakDays: 7,
    activePlan: 'gold',
    parentName: 'سارا (مادر)',
    safetyScore: 98,
  },
  sara: {
    id: 'sara-01',
    name: 'سارا',
    role: 'parent',
    age: 38,
    avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    xp: 450,
    level: 1,
    streakDays: 14,
    activePlan: 'gold',
    safetyScore: 100,
  }
};

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'b1',
    title: 'شروع طوفانی',
    description: 'تکمیل اولین درس تعادل بدون زمین خوردن',
    icon: '⚡',
    unlockedAt: '۱۴۰۲/۱۰/۱۵',
    isUnlocked: true,
  },
  {
    id: 'b2',
    title: 'استاد ترمز',
    description: 'اجرای موفق ترمز T-Stop در حضور مربی',
    icon: '🛑',
    unlockedAt: '۱۴۰۲/۱۰/۲۰',
    isUnlocked: true,
  },
  {
    id: 'b3',
    title: 'عقاب پارک',
    description: 'تسلط بر چرخش ۳۶۰ درجه نمایشی',
    icon: '🦅',
    isUnlocked: false,
  },
  {
    id: 'b4',
    title: 'ایمنی صددرصد',
    description: 'رعایت کامل نکات ایمنی در ۷ جلسه متوالی',
    icon: '🛡️',
    unlockedAt: '۱۴۰۲/۱۰/۲۲',
    isUnlocked: true,
  },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'اصول اولیه و تعادل پایدار',
    level: 'beginner',
    category: 'fundamentals',
    description: 'آشنایی با اسکیت‌ها، نحوه بستن بندها، حفظ تعادل روی زمین و شروع حرکت گام‌به‌گام برای مبتدیان.',
    duration: '۲ ساعت',
    lessonsCount: 5,
    instructor: 'استاد سیاوش مهدوی (قهرمان اسکیت سرعت کشور)',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    progress: 80,
    isEnrolled: true,
    lessons: [
      {
        id: 'l1',
        courseId: 'course-1',
        title: 'تنظیم وسایل ایمنی و بستن صحیح اسکیت',
        duration: '۸ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: true,
        order: 1,
        keyPoints: ['بررسی کلاه، مچ‌بند و زانوبند', 'محکم کردن سگک‌ها بدون قطع جریان خون', 'ایستادن صحیح روی چمن برای شروع']
      },
      {
        id: 'l2',
        courseId: 'course-1',
        title: 'تعادل در حالت سکون و گام‌پنگوئنی',
        duration: '۱۲ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: true,
        order: 2,
        keyPoints: ['حالت V پاها', 'خم کردن زانوها روی پنجه پا', 'نگاه به جلو نه به پاهای پایین']
      },
      {
        id: 'l3',
        courseId: 'course-1',
        title: 'اولین سر خوردن روی زمین صاف (Gliding)',
        duration: '۱۵ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: true,
        order: 3,
        keyPoints: ['حرکت پا به صورت خطی', 'انتقال وزن از پای راست به چپ', 'کنترل سرعت اولیه']
      },
      {
        id: 'l4',
        courseId: 'course-1',
        title: 'تکنیک ایمن زمین خوردن (بدون آسیب)',
        duration: '۱۰ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: true,
        order: 4,
        keyPoints: ['خم شدن به جلو هنگام افتادن', 'استفاده از مچ‌بند و زانوها', 'جلوگیری از ضربه به پشت سر']
      },
      {
        id: 'l5',
        courseId: 'course-1',
        title: 'آزمون عملی تعادل اولیه و رفع اشکال',
        duration: '۲۰ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: false,
        order: 5,
        keyPoints: ['اجرای ۵ متر حرکت گلایدینگ', 'حفظ تعادل با یک پا', 'ارسال ویدیوی تمرین']
      }
    ]
  },
  {
    id: 'course-2',
    title: 'ترمزهای حرفه‌ای و گردش‌های نرم',
    level: 'intermediate',
    category: 'braking_turns',
    description: 'آموزش ترمز T-Stop، ترمز پاشنه، و تکنیک‌های پیشرفته دور زدن در پیست و پارک با سرعت بالا.',
    duration: '۳.۵ ساعت',
    lessonsCount: 6,
    instructor: 'سارا کریمی (مربی ارشد فدراسیون)',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    progress: 35,
    isEnrolled: true,
    lessons: [
      {
        id: 'l6',
        courseId: 'course-2',
        title: 'آشنایی با ترمز پاشنه (Heel Brake)',
        duration: '۱۴ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: true,
        order: 1,
        keyPoints: ['جلو آوردن پای ترمزدار', 'فشار متعادل روی لاستیک ترمز', 'حفظ تعادل بدن']
      },
      {
        id: 'l7',
        courseId: 'course-2',
        title: 'تکنیک پیشرفته T-Stop',
        duration: '۱۸ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: false,
        order: 2,
        keyPoints: ['قرار دادن پا عمود بر پای جلو', 'کشیدن چرخ‌ها روی زمین', 'توقف نرم در سرعت بالا']
      },
      {
        id: 'l8',
        courseId: 'course-2',
        title: 'گردش‌های پیوسته (Slalom) و عبور از موانع',
        duration: '۲۰ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: false,
        order: 3,
        keyPoints: ['فاصله گذاری بین مانع‌ها', 'چرخش با متمایل کردن بالاتنه', 'کنترل زوایا']
      }
    ]
  },
  {
    id: 'course-3',
    title: 'پرش، نمایشی و حرکات آزاد (Freestyle)',
    level: 'advanced',
    category: 'freestyle',
    description: 'مخصوص نوجوانانی که می‌خواهند در پارک خودنمایی کنند: پرش از موانع، حرکت رو به عقب و اسپین.',
    duration: '۵ ساعت',
    lessonsCount: 8,
    instructor: 'آریا راد (مدرس حرکات نمایشی خیابانی)',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    progress: 0,
    isEnrolled: false,
    lessons: [
      {
        id: 'l9',
        courseId: 'course-3',
        title: 'حرکت رو به عقب مقدماتی (Backward Skating)',
        duration: '۱۶ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: false,
        order: 1,
        keyPoints: ['نگاه از روی شانه', 'حرکت پاها به صورت هشتی معکوس', 'حفظ تعادل عقب']
      },
      {
        id: 'l10',
        courseId: 'course-3',
        title: 'پرش از روی موانع کوچک (Jump & Land)',
        duration: '۲۲ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        isCompleted: false,
        order: 2,
        keyPoints: ['جمع کردن زانوها در هوا', 'فرود نرم با پنجه و زانو خمیده', 'جذب ضربه فرود']
      }
    ]
  }
];

export const INITIAL_SUBMISSIONS: PracticeSubmission[] = [
  {
    id: 'sub-1',
    studentName: 'ارشیا',
    lessonTitle: 'آزمون عملی تعادل اولیه و رفع اشکال',
    videoTitle: 'ویدیوی تست تعادل در حیاط خانه - تلاش سوم',
    status: 'pending',
    submittedAt: '۲ ساعت پیش',
    xpEarned: 150
  },
  {
    id: 'sub-2',
    studentName: 'ارشیا',
    lessonTitle: 'آشنایی با ترمز پاشنه',
    videoTitle: 'تمرین ترمز T-Stop در پارک نیاوران',
    status: 'approved',
    coachFeedback: 'عالی بود ارشیا جان! زاویه قرارگیری پای ترمز کاملاً درست بود. فقط کمی بالاتنه صاف‌تر باشد.',
    submittedAt: '۳ روز پیش',
    xpEarned: 200
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'bronze',
    name: 'پلن برنزی (مبتدی)',
    price: 159000,
    period: 'ماهانه',
    description: 'مناسب برای شروع یادگیری اصول اولیه و تعادل اسکیت',
    features: [
      'دسترسی به دوره اصول اولیه و تعادل',
      '۵ ویدیوی آموزشی با کیفیت بالا',
      'چک‌لیست ایمنی و سلامت',
      'سیستم امتیازدهی و بج‌های انگیزشی'
    ],
    color: '#00B4D8'
  },
  {
    id: 'silver',
    name: 'پلن نقره‌ای (پیشرفت سریع)',
    price: 399000,
    period: '۳ ماهه (بصرفه‌تر)',
    description: 'محبوب‌ترین پلن برای یادگیری ترمزها و گردش‌های نرم',
    features: [
      'دسترسی کامل به دوره‌های مبتدی و متوسط',
      'برنامه‌های تمرینی هفتگی شخصی‌سازی شده',
      'امکان ارسال ۵ ویدیوی تمرین در ماه برای بررسی مربی',
      'گزارش پیشرفت هفتگی ویژه والدین'
    ],
    popular: true,
    color: '#00B4D8'
  },
  {
    id: 'gold',
    name: 'پلن طلایی (قهرمان پارک)',
    price: 990000,
    period: '۶ ماهه (ویژه)',
    description: 'جامع‌ترین پکیج برای تسلط کامل بر پرش‌ها و حرکات نمایشی',
    features: [
      'دسترسی نامحدود به تمامی دوره‌ها (از صفر تا پیشرفته)',
      'جلسات منتورینگ ماهانه زنده با قهرمانان اسکیت',
      'بررسی نامحدود ویدیوهای تمرین با بازخورد ویدیویی اختصاصی',
      'پشتیبانی VIP و بیمه حوادث ورزشی آموزشی'
    ],
    color: '#1E293B'
  }
];
