import React, { useState, useEffect } from 'react';
import { 
  Trophy, BookOpen, Video, ShieldCheck, Users, Sparkles, Award, 
  Flame, CheckCircle2, ChevronLeft, Play, Plus, Star, ArrowRight,
  Settings, LogOut, MessageSquare, Compass, Check, AlertCircle
} from 'lucide-react';
import { INITIAL_PROFILES, INITIAL_BADGES, INITIAL_COURSES, INITIAL_SUBMISSIONS, PRICING_PLANS } from './data/mockData';
import { UserProfile, Course, PracticeSubmission, Badge } from './types';
import { AiCoachView } from './components/AiCoachView';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses' | 'practice' | 'pricing' | 'aicoach'>('dashboard');
  const [currentRole, setCurrentRole] = useState<'student' | 'parent'>('student');
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [submissions, setSubmissions] = useState<PracticeSubmission[]>(INITIAL_SUBMISSIONS);
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  
  // Modals
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<any | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [newSubVideoTitle, setNewSubVideoTitle] = useState('');
  const [newSubLessonTitle, setNewSubLessonTitle] = useState('آزمون عملی تعادل اولیه');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Map currentRole to the exact keys in INITIAL_PROFILES ('arshia' for student, 'sara' for parent)
  const profileKey = currentRole === 'student' ? 'arshia' : 'sara';
  const currentProfile = profiles[profileKey] || profiles['arshia'] || {
    id: 'default-01',
    name: currentRole === 'student' ? 'ارشیا' : 'سارا',
    role: currentRole,
    avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    xp: 1200,
    level: 2,
    streakDays: 7,
    activePlan: 'gold',
    safetyScore: 98
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleLessonComplete = (courseId: string, lessonId: string) => {
    setCourses(prev => prev.map(c => {
      if (c.id !== courseId) return c;
      const updatedLessons = c.lessons.map(l => l.id === lessonId ? { ...l, isCompleted: true } : l);
      const completedCount = updatedLessons.filter(l => l.isCompleted).length;
      const progress = Math.round((completedCount / updatedLessons.length) * 100);
      return { ...c, lessons: updatedLessons, progress };
    }));
    showToast('درس با موفقیت تکمیل شد! +50 امتیاز XP');
    // Add XP
    setProfiles(prev => ({
      ...prev,
      [currentRole]: { ...prev[currentRole], xp: prev[currentRole].xp + 50 }
    }));
  };

  const handleAddSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubVideoTitle.trim()) return;

    const newSub: PracticeSubmission = {
      id: `sub-${Date.now()}`,
      studentName: currentProfile.name,
      lessonTitle: newSubLessonTitle,
      videoTitle: newSubVideoTitle.trim(),
      status: 'در انتظار بازخورد مربی',
      submittedAt: 'همین الان',
      xpEarned: 150
    };

    setSubmissions([newSub, ...submissions]);
    setIsSubmitModalOpen(false);
    setNewSubVideoTitle('');
    showToast('ویدیوی تمرین با موفقیت برای مربی ارسال شد!');
  };

  return (
    <div className="min-h-dvh bg-[#F1F5F9] text-slate-800 font-sans flex flex-col md:flex-row antialiased selection:bg-[#00B4D8] selection:text-white" dir="rtl">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#1E293B] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce text-xs font-bold border border-cyan-500/30">
          <Sparkles className="w-4 h-4 text-[#00B4D8]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-[#00B4D8] text-white flex flex-col justify-between shrink-0 shadow-lg md:min-h-dvh">
        <div>
          {/* Brand Logo */}
          <div className="p-6 flex items-center gap-3 border-b border-white/10">
            <div className="w-11 h-11 rounded-2xl bg-white text-[#00B4D8] flex items-center justify-center font-black text-xl shadow-md">
              🛹
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight">اسکیت‌لاو</h1>
              <p className="text-[11px] text-cyan-100 opacity-90">آکادمی هوشمند اسکیت کودکان و نوجوانان</p>
            </div>
          </div>

          {/* Role Switcher Demo Bar */}
          <div className="p-4 mx-4 mt-4 bg-black/10 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] text-cyan-100 font-medium">حالت نمایشی کاربر:</span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-bold">
                {currentRole === 'student' ? 'فرزند (آموزش)' : 'والدین (نظارت)'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setCurrentRole('student'); showToast('حالت به پروفایل ارشیا (هنرجو) تغییر کرد'); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  currentRole === 'student' ? 'bg-white text-[#00B4D8] shadow-sm' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                👶 ارشیا (هنرجو)
              </button>
              <button
                onClick={() => { setCurrentRole('parent'); showToast('حالت به پروفایل سارا (والدین) تغییر کرد'); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  currentRole === 'parent' ? 'bg-white text-[#00B4D8] shadow-sm' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                👩‍👦 سارا (والدین)
              </button>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition ${
                activeTab === 'dashboard' ? 'bg-white text-[#00B4D8] shadow-md' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>{currentRole === 'student' ? 'داشبورد من' : 'داشبورد نظارت والدین'}</span>
            </button>

            <button
              onClick={() => setActiveTab('courses')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition ${
                activeTab === 'courses' ? 'bg-white text-[#00B4D8] shadow-md' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>دوره‌های آموزشی</span>
            </button>

            <button
              onClick={() => setActiveTab('practice')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition ${
                activeTab === 'practice' ? 'bg-white text-[#00B4D8] shadow-md' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>ارسال تمرین و بازخورد مربی</span>
            </button>

            <button
              onClick={() => setActiveTab('pricing')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition ${
                activeTab === 'pricing' ? 'bg-white text-[#00B4D8] shadow-md' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>پلن‌های اشتراک</span>
            </button>

            <button
              onClick={() => setActiveTab('aicoach')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition ${
                activeTab === 'aicoach' ? 'bg-white text-[#00B4D8] shadow-md' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>مشاور هوشمند مربی (AI)</span>
            </button>
          </nav>
        </div>

        {/* User Card in Sidebar */}
        <div className="p-4 m-4 bg-black/15 rounded-2xl border border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={currentProfile.avatar} alt={currentProfile.name} className="w-10 h-10 rounded-xl object-cover border-2 border-white" />
            <div>
              <h4 className="text-xs font-bold text-white">{currentProfile.name}</h4>
              <p className="text-[10px] text-cyan-100">سطح {currentProfile.level} • {currentProfile.xp} XP</p>
            </div>
          </div>
          <span className="bg-[#1E293B] text-white text-[10px] px-2 py-1 rounded-lg font-bold">
            {currentProfile.activePlan === 'gold' ? 'طلایی 🌟' : 'نقره‌ای 🥈'}
          </span>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="bg-cyan-100 text-[#00B4D8] text-xs font-black px-3 py-1 rounded-full">
              {currentRole === 'student' ? 'پروفایل هنرجو' : 'پنل سرپرست'}
            </span>
            <h2 className="text-sm font-extrabold text-slate-900">
              {activeTab === 'dashboard' && (currentRole === 'student' ? 'داشبورد پیشرفت و تمرین' : 'گزارش ایمنی و پیشرفت فرزند')}
              {activeTab === 'courses' && 'دوره‌های تخصصی اسکیت'}
              {activeTab === 'practice' && 'ارسال ویدیو و ارزیابی مربی'}
              {activeTab === 'pricing' && 'پلن‌های اشتراک آکادمی اسکیت‌لاو'}
              {activeTab === 'aicoach' && 'دستیار هوشمند مربی'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {currentRole === 'student' && (
              <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-2xl text-xs font-bold text-amber-800">
                <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>{currentProfile.streakDays} روز متوالی تمرین</span>
              </div>
            )}
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-2xl text-xs font-bold text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>ضریب ایمنی: {currentProfile.safetyScore}%</span>
            </div>
          </div>
        </header>

        {/* Dynamic Tab Views */}
        <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1">
          
          {/* 1. DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Hero Banner */}
              <div className="bg-[#1E293B] text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-[#00B4D8]/20 rounded-full blur-3xl pointer-events-none"></div>
                <div className="relative z-10 space-y-3 max-w-xl">
                  <span className="bg-[#00B4D8] text-white text-[11px] font-bold px-3 py-1 rounded-full inline-block">
                    {currentRole === 'student' ? '👋 سلام قهرمان، خوش برگشتی!' : '🛡️ پنل نظارت و امنیت والدین'}
                  </span>
                  <h2 className="text-xl md:text-2xl font-black">
                    {currentRole === 'student' ? 'امروز برای یک ترمز بی‌نقص آماده‌ای؟' : 'نظارت بر پیشرفت و سلامت ورزشی ارشیا'}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentRole === 'student' 
                      ? 'دوره اصول اولیه و تعادل را با موفقیت ادامه بده. ویدیوی تمرین حیاط خانه تایید شد!'
                      : 'فرزند شما ارشیا در این هفته ۷ روز متوالی تمرین داشته و ضریب ایمنی تجهیزات او روی ۱۰۰٪ است.'
                    }
                  </p>
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setActiveTab('courses')}
                      className="bg-[#00B4D8] hover:bg-cyan-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow"
                    >
                      ادامه درس فعلی
                    </button>
                    {currentRole === 'parent' && (
                      <button
                        onClick={() => showToast('گزارش کامل پیشرفت ماهانه به ایمیل شما ارسال شد.')}
                        className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
                      >
                        دریافت گزارش PDF
                      </button>
                    )}
                  </div>
                </div>
                <div className="relative z-10 w-full md:w-80 h-44 rounded-2xl overflow-hidden shadow-lg border border-white/10 shrink-0">
                  <img src={currentProfile.avatar} alt="Hero" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium">امتیاز کل (XP)</span>
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-500" />
                    <span className="text-xl font-black text-slate-900">{currentProfile.xp}</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium">سطح مهارت</span>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-[#00B4D8]" />
                    <span className="text-xl font-black text-slate-900">سطح {currentProfile.level} (مبتدی پیشرفته)</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium">روزهای تمرین متوالی</span>
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-rose-500" />
                    <span className="text-xl font-black text-slate-900">{currentProfile.streakDays} روز</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium">امتیاز ایمنی و تجهیزات</span>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    <span className="text-xl font-black text-slate-900">{currentProfile.safetyScore}%</span>
                  </div>
                </div>
              </div>

              {/* Ongoing Courses Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-900">دوره‌های در حال یادگیری</h3>
                  <button onClick={() => setActiveTab('courses')} className="text-xs text-[#00B4D8] font-bold hover:underline">
                    مشاهده همه دوره‌ها ←
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.filter(c => c.isEnrolled).map(course => (
                    <div key={course.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between space-y-4">
                      <div className="flex gap-4">
                        <img src={course.image} alt={course.title} className="w-24 h-24 rounded-2xl object-cover shrink-0" />
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] bg-cyan-100 text-[#00B4D8] px-2.5 py-0.5 rounded-full font-bold">
                              {course.level}
                            </span>
                            <span className="text-[11px] text-slate-400">{course.duration}</span>
                          </div>
                          <h4 className="text-sm font-extrabold text-slate-900">{course.title}</h4>
                          <p className="text-[11px] text-slate-500 line-clamp-2">{course.description}</p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-slate-500">پیشرفت کل دوره</span>
                          <span className="text-[#00B4D8]">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div className="bg-[#00B4D8] h-full rounded-full transition-all duration-500" style={{ width: `${course.progress}%` }}></div>
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedCourse(course)}
                        className="w-full bg-[#1E293B] hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-2xl transition flex items-center justify-center gap-2"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        ادامه یادگیری و ویدیوها
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badges & Achievements */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-900">بج‌ها و دستاوردهای کسب شده</h3>
                  <span className="text-xs text-slate-400">{badges.filter(b => b.isUnlocked).length} از {badges.length} باز شده</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {badges.map(badge => (
                    <div key={badge.id} className={`p-4 rounded-3xl border flex flex-col items-center text-center space-y-2 transition ${
                      badge.isUnlocked ? 'bg-cyan-50/50 border-cyan-200 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}>
                      <div className="w-12 h-12 rounded-2xl bg-white shadow flex items-center justify-center text-2xl">
                        {badge.icon}
                      </div>
                      <h4 className="text-xs font-extrabold text-slate-900">{badge.title}</h4>
                      <p className="text-[10px] text-slate-500 leading-tight">{badge.description}</p>
                      {badge.isUnlocked ? (
                        <span className="text-[9px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
                          باز شده در {badge.unlockedAt}
                        </span>
                      ) : (
                        <span className="text-[9px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                          قفل (نیاز به تمرین)
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* 2. COURSES TAB */}
          {activeTab === 'courses' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-black text-slate-900">دوره‌های تخصصی اسکیت</h3>
                  <p className="text-xs text-slate-500">از اصول صفر تا پرش‌های پیشرفته با مربیان فدراسیون</p>
                </div>
                <div className="flex gap-2">
                  <span className="bg-white border border-slate-200 text-slate-700 text-xs font-bold px-4 py-2 rounded-xl">
                    کل دوره‌ها: {courses.length}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {courses.map(course => (
                  <div key={course.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="relative h-44 overflow-hidden">
                        <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                        <span className="absolute top-4 right-4 bg-[#1E293B]/80 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-full">
                          {course.level}
                        </span>
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>{course.category}</span>
                          <span>{course.duration} ({course.lessonsCount} درس)</span>
                        </div>
                        <h4 className="text-sm font-black text-slate-900">{course.title}</h4>
                        <p className="text-xs text-slate-600 line-clamp-2">{course.description}</p>
                        <p className="text-[11px] text-[#00B4D8] font-bold">مدرس: {course.instructor}</p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <button
                        onClick={() => setSelectedCourse(course)}
                        className="w-full bg-[#00B4D8] hover:bg-cyan-600 text-white text-xs font-bold py-3 rounded-2xl transition shadow flex items-center justify-center gap-2"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {course.isEnrolled ? 'مشاهده ویدیوهای دوره' : 'ثبت‌نام در دوره'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. PRACTICE TAB */}
          {activeTab === 'practice' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-slate-900">ارسال ویدیو و ارزیابی مربی</h3>
                  <p className="text-xs text-slate-500">ویدیوی تمرین خود را ارسال کنید تا مربیان فدراسیون بررسی کنند و بازخورد ویدیویی بدهند.</p>
                </div>
                <button
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="bg-[#00B4D8] hover:bg-cyan-600 text-white text-xs font-bold px-5 py-3 rounded-2xl transition shadow flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  ارسال ویدیوی جدید
                </button>
              </div>

              {/* Submissions List */}
              <div className="space-y-4">
                {submissions.map(sub => (
                  <div key={sub.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                      <div>
                        <span className="text-[10px] bg-cyan-100 text-[#00B4D8] font-bold px-2.5 py-0.5 rounded-full">
                          {sub.lessonTitle}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900 mt-1">{sub.videoTitle}</h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                          sub.status === 'تأیید شده' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {sub.status}
                        </span>
                        <span className="text-xs text-slate-400">{sub.submittedAt}</span>
                      </div>
                    </div>

                    {sub.coachFeedback && (
                      <div className="bg-cyan-50/60 p-4 rounded-2xl border border-cyan-100 space-y-1">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#00B4D8]">
                          <Sparkles className="w-4 h-4" />
                          <span>بازخورد تخصصی مربی:</span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">{sub.coachFeedback}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                      <span>هنرجو: {sub.studentName}</span>
                      <span className="text-amber-600 font-bold">پاداش دریافتی: +{sub.xpEarned} XP</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. PRICING TAB */}
          {activeTab === 'pricing' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="bg-cyan-100 text-[#00B4D8] text-xs font-bold px-3 py-1 rounded-full">
                  پلن‌های اشتراک آکادمی
                </span>
                <h3 className="text-xl md:text-2xl font-black text-slate-900">بهترین مسیر یادگیری را انتخاب کنید</h3>
                <p className="text-xs text-slate-500">با اشتراک در پلن‌های ماهانه یا چندماهه، به تمام دوره‌ها و بررسی نامحدود مربیان دسترسی داشته باشید.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {PRICING_PLANS.map(plan => (
                  <div key={plan.id} className={`bg-white rounded-3xl border p-6 md:p-8 shadow-sm flex flex-col justify-between relative transition hover:shadow-md ${
                    plan.popular ? 'border-[#00B4D8] ring-2 ring-[#00B4D8]/20' : 'border-slate-200'
                  }`}>
                    {plan.popular && (
                      <span className="absolute -top-3 right-8 bg-[#00B4D8] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow">
                        محبوب‌ترین انتخاب والدین
                      </span>
                    )}

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-base font-black text-slate-900">{plan.name}</h4>
                        <p className="text-xs text-slate-500 mt-1">{plan.description}</p>
                      </div>

                      <div className="py-4 border-y border-slate-100">
                        <span className="text-2xl md:text-3xl font-black text-slate-900">
                          {(plan.price ?? 0).toLocaleString('fa-IR')}
                        </span>
                        <span className="text-xs text-slate-400 mr-1.5">تومان / {plan.period}</span>
                      </div>

                      <div className="space-y-2.5">
                        {plan.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-[#00B4D8] shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-8">
                      <button
                        onClick={() => showToast(`اشتراک ${plan.name} با موفقیت فعال شد!`)}
                        className={`w-full py-3.5 rounded-2xl text-xs font-bold transition shadow-sm ${
                          plan.popular ? 'bg-[#00B4D8] hover:bg-cyan-600 text-white' : 'bg-[#1E293B] hover:bg-slate-800 text-white'
                        }`}
                      >
                        انتخاب و خرید اشتراک
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. AI COACH TAB */}
          {activeTab === 'aicoach' && <AiCoachView />}

        </div>
      </main>

      {/* COURSE DETAIL & VIDEO MODAL */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fadeIn">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <div className="flex items-center gap-3">
                <img src={selectedCourse.image} alt="" className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">{selectedCourse.title}</h3>
                  <p className="text-[11px] text-[#00B4D8]">مدرس: {selectedCourse.instructor}</p>
                </div>
              </div>
              <button
                onClick={() => { setSelectedCourse(null); setSelectedLesson(null); }}
                className="w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold transition"
              >
                ✕
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              {/* Video Player placeholder / active */}
              <div className="bg-slate-900 rounded-3xl aspect-video relative overflow-hidden shadow-lg flex items-center justify-center text-white">
                {selectedLesson ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3 bg-slate-950/80">
                    <span className="bg-[#00B4D8] text-white text-xs font-bold px-3 py-1 rounded-full">
                      درس {selectedLesson.order}: {selectedLesson.title}
                    </span>
                    <video controls src={selectedLesson.videoUrl} className="w-full max-h-56 rounded-xl shadow-md" />
                    <button
                      onClick={() => handleLessonComplete(selectedCourse.id, selectedLesson.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow"
                    >
                      تکمیل این درس و دریافت امتیاز ✓
                    </button>
                  </div>
                ) : (
                  <div className="text-center space-y-2 p-6">
                    <Play className="w-12 h-12 text-[#00B4D8] mx-auto fill-[#00B4D8]" />
                    <h4 className="text-sm font-bold">برای شروع یادگیری، یکی از درس‌های زیر را انتخاب کنید</h4>
                  </div>
                )}
              </div>

              {/* Lessons list */}
              <div className="space-y-3">
                <h4 className="text-xs font-black text-slate-900">سرفصل‌های آموزشی دوره ({selectedCourse.lessons.length} درس)</h4>
                <div className="space-y-2">
                  {selectedCourse.lessons.map(lesson => (
                    <div
                      key={lesson.id}
                      onClick={() => setSelectedLesson(lesson)}
                      className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition ${
                        selectedLesson?.id === lesson.id ? 'bg-cyan-50 border-[#00B4D8]' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                          lesson.isCompleted ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {lesson.isCompleted ? '✓' : lesson.order}
                        </div>
                        <div>
                          <h5 className="text-xs font-extrabold text-slate-900">{lesson.title}</h5>
                          <p className="text-[10px] text-slate-400">مدت زمان: {lesson.duration}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#00B4D8]">مشاهده ویدیو ←</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBMIT PRACTICE MODAL */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl animate-fadeIn space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-sm font-extrabold text-slate-900">ارسال ویدیوی تمرین جدید</h3>
              <button onClick={() => setIsSubmitModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleAddSubmission} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">عنوان درس یا تمرین</label>
                <select
                  value={newSubLessonTitle}
                  onChange={(e) => setNewSubLessonTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#00B4D8]"
                >
                  <option value="آزمون عملی تعادل اولیه">آزمون عملی تعادل اولیه</option>
                  <option value="آشنایی با ترمز پاشنه">آشنایی با ترمز پاشنه</option>
                  <option value="تکنیک پیشرفته T-Stop">تکنیک پیشرفته T-Stop</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">عنوان یا توضیحات ویدیو</label>
                <input
                  type="text"
                  required
                  value={newSubVideoTitle}
                  onChange={(e) => setNewSubVideoTitle(e.target.value)}
                  placeholder="مثلاً: تمرین ترمز T-Stop در پارک نیاوران"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#00B4D8]"
                />
              </div>

              <div className="bg-cyan-50 p-4 rounded-2xl text-[11px] text-cyan-800 space-y-1">
                <p className="font-bold">💡 راهنمایی ارسال ویدیو:</p>
                <p>مربیان فدراسیون ظرف ۲۴ ساعت آینده ویدیوی شما را بررسی کرده و بازخورد صوتی و متنی ارسال خواهند کرد.</p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#00B4D8] hover:bg-cyan-600 text-white transition shadow"
                >
                  ارسال برای مربی
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
