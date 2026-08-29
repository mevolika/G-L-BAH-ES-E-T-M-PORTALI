import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { AiAssistantModal } from "./components/AiAssistantModal";
import { AuthModal } from "./components/auth/AuthModal";
import { WelcomeAuthScreen } from "./components/auth/WelcomeAuthScreen";
import { StudentPortal } from "./components/student/StudentPortal";
import { AdminAnalyticsView } from "./components/admin/AdminAnalyticsView";
import { ChildDevelopmentView } from "./components/views/ChildDevelopmentView";
import { QuranEducationView } from "./components/views/QuranEducationView";
import { TeacherConsultationView } from "./components/views/TeacherConsultationView";
import { MaterialsLibraryView } from "./components/views/MaterialsLibraryView";
import { ProgramsScheduleView } from "./components/views/ProgramsScheduleView";

import { 
  CategoryId, 
  NavCategory, 
  UserRole,
  MeetingNote, 
  ConsultationTopic, 
  MaterialItem, 
  ScheduleEntry,
  TeacherPost
} from "./types";

import { 
  PORTAL_CATEGORIES, 
  INITIAL_AGE_MILESTONES, 
  INITIAL_ACTIVITY_PLANS, 
  INITIAL_MEETING_NOTES, 
  INITIAL_TAJWEED_RULES, 
  INITIAL_HAFIZ_PROGRAMS, 
  INITIAL_CONSULTATIONS, 
  INITIAL_MATERIALS, 
  INITIAL_SCHEDULE, 
  INITIAL_ANNUAL_EVENTS 
} from "./data/portalData";

import { loadTeacherPosts, saveTeacherPosts } from "./data/teacherPostsData";
import { getCurrentSession, logoutUser } from "./lib/portalService";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("cocuk-gelisimi");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Auth state
  const [currentRole, setCurrentRole] = useState<UserRole>("guest");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<"teacher" | "student_login" | "student_register">("teacher");

  // AI Assistant State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | undefined>(undefined);

  // Dynamic Persistent State with localStorage support
  const [teacherPosts, setTeacherPosts] = useState<TeacherPost[]>(() => {
    return loadTeacherPosts();
  });

  const [meetingNotes, setMeetingNotes] = useState<MeetingNote[]>(() => {
    const saved = localStorage.getItem("gb_meeting_notes");
    return saved ? JSON.parse(saved) : INITIAL_MEETING_NOTES;
  });

  const [consultations, setConsultations] = useState<ConsultationTopic[]>(() => {
    const saved = localStorage.getItem("gb_consultations");
    return saved ? JSON.parse(saved) : INITIAL_CONSULTATIONS;
  });

  const [materials, setMaterials] = useState<MaterialItem[]>(() => {
    const saved = localStorage.getItem("gb_materials");
    return saved ? JSON.parse(saved) : INITIAL_MATERIALS;
  });

  const [schedules, setSchedules] = useState<ScheduleEntry[]>(() => {
    const saved = localStorage.getItem("gb_schedules");
    return saved ? JSON.parse(saved) : INITIAL_SCHEDULE;
  });

  // Load session on startup
  useEffect(() => {
    const session = getCurrentSession();
    if (session.role && session.role !== "guest") {
      setCurrentRole(session.role);
      setCurrentUser(session.user);
    }
  }, []);

  // Save teacher posts to localStorage
  useEffect(() => {
    saveTeacherPosts(teacherPosts);
  }, [teacherPosts]);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem("gb_meeting_notes", JSON.stringify(meetingNotes));
  }, [meetingNotes]);

  useEffect(() => {
    localStorage.setItem("gb_consultations", JSON.stringify(consultations));
  }, [consultations]);

  useEffect(() => {
    localStorage.setItem("gb_materials", JSON.stringify(materials));
  }, [materials]);

  useEffect(() => {
    localStorage.setItem("gb_schedules", JSON.stringify(schedules));
  }, [schedules]);

  const currentCategoryObj = PORTAL_CATEGORIES.find(c => c.id === activeCategory) || PORTAL_CATEGORIES[0];

  const handleOpenAi = (prompt?: string) => {
    setAiInitialPrompt(prompt);
    setIsAiOpen(true);
  };

  const handleOpenAuthModal = (mode: "teacher" | "student_login" | "student_register" = "teacher") => {
    setAuthInitialMode(mode);
    setIsAuthOpen(true);
  };

  const handleLoginSuccess = (role: UserRole, user: any) => {
    setCurrentRole(role);
    setCurrentUser(user);
    if (role === "teacher") {
      setActiveCategory("yonetici-analitik");
    }
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentRole("guest");
    setCurrentUser(null);
    setActiveCategory("cocuk-gelisimi");
  };

  const handleAddTeacherPost = (post: TeacherPost) => {
    setTeacherPosts(prev => [post, ...prev]);
    confetti({ particleCount: 40, spread: 65, origin: { y: 0.7 } });
  };

  const handleLikeTeacherPost = (postId: string) => {
    setTeacherPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const nextLiked = !p.likedByMe;
        return {
          ...p,
          likedByMe: nextLiked,
          likesCount: nextLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1)
        };
      }
      return p;
    }));
  };

  const handleAddTeacherPostComment = (postId: string, commentText: string, authorName?: string) => {
    setTeacherPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: `c-${Date.now()}`,
              authorName: authorName || (currentRole === "teacher" ? "Merve Öğretmen" : "Zümre Öğretmeni"),
              authorRole: "Gül Bahçesi Zümre Üyesi",
              authorAvatarEmoji: "🌸",
              content: commentText,
              createdAt: "Az önce"
            }
          ]
        };
      }
      return p;
    }));
    confetti({ particleCount: 20, spread: 45, origin: { y: 0.8 } });
  };

  const handleDeleteTeacherPost = (postId: string) => {
    setTeacherPosts(prev => prev.filter(p => p.id !== postId));
  };

  const handleAddMeetingNote = (note: MeetingNote) => {
    setMeetingNotes(prev => [note, ...prev]);
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
  };

  const handleAddConsultation = (topic: ConsultationTopic) => {
    setConsultations(prev => [topic, ...prev]);
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
  };

  const handleAddComment = (topicId: string, commentText: string) => {
    setConsultations(prev => prev.map(t => {
      if (t.id === topicId) {
        return {
          ...t,
          peerComments: [
            ...t.peerComments,
            {
              id: `c-${Date.now()}`,
              author: currentRole === "teacher" ? "GÜL BAHÇESİ (Öğretmen)" : "Siz (Öğretmen)",
              role: "Gül Bahçesi Zümre Üyesi",
              comment: commentText,
              date: "Az önce",
              likes: 1
            }
          ]
        };
      }
      return t;
    }));
  };

  const handleSaveToMaterials = (title: string, content: string, category: string) => {
    const newMaterial: MaterialItem = {
      id: `mat-${Date.now()}`,
      title: title || "Yapay Zeka Destekli Gül Bahçesi Planı",
      category: "calisma-kagidi",
      ageGroup: "Tüm Yaş Grupları",
      description: `Gül Bahçesi Asistanı tarafından ${new Date().toLocaleDateString("tr-TR")} tarihinde üretilen özel pedagojik materyal.`,
      downloadsCount: 1,
      featured: true,
      contentDetails: {
        instructions: "A4 boyutunda yazdırarak sınıfta veya zümre toplantısında uygulayınız.",
        items: ["Giriş Aşaması", "Uygulama Adımları", "Ölçme Değerlendirme"],
        printableText: content
      }
    };

    setMaterials(prev => [newMaterial, ...prev]);
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.7 } });
  };

  const handleAddScheduleEntry = (entry: ScheduleEntry) => {
    setSchedules(prev => [...prev, entry]);
    confetti({ particleCount: 25, spread: 50, origin: { y: 0.8 } });
  };

  const handleDeleteScheduleEntry = (id: string) => {
    setSchedules(prev => prev.filter(s => s.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  // If student is logged in, show student portal directly
  if (currentRole === "student" && currentUser) {
    return (
      <StudentPortal
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenTeacherLogin={() => handleOpenAuthModal("teacher")}
      />
    );
  }

  // If not logged in (guest), show the Welcome & Login/Register Screen first
  if (currentRole === "guest" || !currentUser) {
    return (
      <WelcomeAuthScreen
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50/40 via-white to-rose-50/30 text-slate-800 flex flex-col lg:flex-row antialiased font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Sidebar Navigation */}
      <Sidebar
        activeCategory={activeCategory}
        onSelectCategory={(id) => {
          setActiveCategory(id);
          setSearchQuery("");
        }}
        onOpenAiWithPrompt={handleOpenAi}
        currentRole={currentRole}
        currentUser={currentUser}
        onOpenAuthModal={handleOpenAuthModal}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          currentCategory={currentCategoryObj}
          onOpenAi={handleOpenAi}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onPrint={handlePrint}
          currentRole={currentRole}
          currentUser={currentUser}
          onOpenAuthModal={handleOpenAuthModal}
          onLogout={handleLogout}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeCategory === "cocuk-gelisimi" && (
            <ChildDevelopmentView
              milestones={INITIAL_AGE_MILESTONES}
              activityPlans={INITIAL_ACTIVITY_PLANS}
              meetingNotes={meetingNotes.filter(m => m.category === "cocuk-gelisimi")}
              teacherPosts={teacherPosts}
              onAddTeacherPost={handleAddTeacherPost}
              onLikeTeacherPost={handleLikeTeacherPost}
              onAddTeacherPostComment={handleAddTeacherPostComment}
              onDeleteTeacherPost={handleDeleteTeacherPost}
              onOpenAiWithPrompt={handleOpenAi}
              onAddMeetingNote={handleAddMeetingNote}
              searchQuery={searchQuery}
            />
          )}

          {activeCategory === "kuran-kerim" && (
            <QuranEducationView
              tajweedRules={INITIAL_TAJWEED_RULES}
              hafizSchedules={INITIAL_HAFIZ_PROGRAMS}
              teacherPosts={teacherPosts}
              onAddTeacherPost={handleAddTeacherPost}
              onLikeTeacherPost={handleLikeTeacherPost}
              onAddTeacherPostComment={handleAddTeacherPostComment}
              onDeleteTeacherPost={handleDeleteTeacherPost}
              onOpenAiWithPrompt={handleOpenAi}
              searchQuery={searchQuery}
            />
          )}

          {activeCategory === "ogretmen-istisare" && (
            <TeacherConsultationView
              consultations={consultations}
              teacherPosts={teacherPosts}
              onAddTeacherPost={handleAddTeacherPost}
              onLikeTeacherPost={handleLikeTeacherPost}
              onAddTeacherPostComment={handleAddTeacherPostComment}
              onDeleteTeacherPost={handleDeleteTeacherPost}
              onOpenAiWithPrompt={handleOpenAi}
              onAddConsultation={handleAddConsultation}
              onAddComment={handleAddComment}
              searchQuery={searchQuery}
            />
          )}

          {activeCategory === "ders-materyalleri" && (
            <MaterialsLibraryView
              materials={materials}
              onOpenAiWithPrompt={handleOpenAi}
              searchQuery={searchQuery}
            />
          )}

          {activeCategory === "programlar" && (
            <ProgramsScheduleView
              scheduleEntries={schedules}
              annualEvents={INITIAL_ANNUAL_EVENTS}
              onOpenAiWithPrompt={handleOpenAi}
              onAddScheduleEntry={handleAddScheduleEntry}
              onDeleteScheduleEntry={handleDeleteScheduleEntry}
              searchQuery={searchQuery}
            />
          )}

          {activeCategory === "yonetici-analitik" && (
            <AdminAnalyticsView />
          )}
        </main>
      </div>

      {/* AI Assistant Modal */}
      <AiAssistantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        currentCategory={currentCategoryObj}
        initialPrompt={aiInitialPrompt}
        onSaveToMaterials={handleSaveToMaterials}
      />

      {/* Auth Modal for Teacher/Student Login & Register */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        initialMode={authInitialMode}
      />

    </div>
  );
}
