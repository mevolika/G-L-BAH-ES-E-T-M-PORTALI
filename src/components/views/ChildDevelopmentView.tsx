import React, { useState } from "react";
import { 
  Sparkles, 
  Baby, 
  Puzzle, 
  FileText, 
  Gamepad2, 
  CheckCircle2, 
  Clock, 
  Users, 
  Printer, 
  Plus, 
  Calendar,
  ChevronRight,
  BookOpen,
  Award,
  Filter,
  Paperclip,
  UploadCloud,
  FolderDown
} from "lucide-react";
import { AgeMilestone, ActivityPlan, MeetingNote, TeacherPost } from "../../types";
import { TeacherShareFeed } from "../common/TeacherShareFeed";

interface ChildDevelopmentViewProps {
  milestones: AgeMilestone[];
  activityPlans: ActivityPlan[];
  meetingNotes: MeetingNote[];
  teacherPosts?: TeacherPost[];
  onAddTeacherPost?: (post: TeacherPost) => void;
  onLikeTeacherPost?: (postId: string) => void;
  onAddTeacherPostComment?: (postId: string, comment: string, authorName?: string) => void;
  onDeleteTeacherPost?: (postId: string) => void;
  onOpenAiWithPrompt: (prompt: string) => void;
  onAddMeetingNote: (note: MeetingNote) => void;
  searchQuery: string;
}

export const ChildDevelopmentView: React.FC<ChildDevelopmentViewProps> = ({
  milestones,
  activityPlans,
  meetingNotes,
  teacherPosts = [],
  onAddTeacherPost = () => {},
  onLikeTeacherPost = () => {},
  onAddTeacherPostComment = () => {},
  onDeleteTeacherPost = () => {},
  onOpenAiWithPrompt,
  onAddMeetingNote,
  searchQuery,
}) => {
  const [activeTab, setActiveTab] = useState<"milestones" | "plans" | "meetings" | "games" | "share">("milestones");
  const [selectedMilestoneAge, setSelectedMilestoneAge] = useState<string>(milestones[0]?.ageGroup || "");
  const [selectedPlan, setSelectedPlan] = useState<ActivityPlan | null>(activityPlans[0] || null);
  const [isAddingMeeting, setIsAddingMeeting] = useState(false);

  // New Meeting Form State
  const [newMeetingTitle, setNewMeetingTitle] = useState("");
  const [newMeetingAgenda, setNewMeetingAgenda] = useState("");
  const [newMeetingDecisions, setNewMeetingDecisions] = useState("");

  const currentMilestone = milestones.find(m => m.ageGroup === selectedMilestoneAge) || milestones[0];

  const filteredPlans = activityPlans.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.targetAge.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.goals.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredMeetings = meetingNotes.filter(m =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.agenda.some(a => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
    m.decisions.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleCreateMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMeetingTitle) return;

    const newNote: MeetingNote = {
      id: `meet-${Date.now()}`,
      category: "cocuk-gelisimi",
      title: newMeetingTitle,
      date: new Date().toLocaleDateString("tr-TR"),
      term: "2026-2027 Güz Dönemi",
      participants: ["Zümre Öğretmenleri"],
      agenda: newMeetingAgenda.split("\n").filter(l => l.trim()),
      decisions: newMeetingDecisions.split("\n").filter(l => l.trim()),
      actionItems: [
        { task: "Gündem maddelerinin uygulanması", assignee: "Zümre Kurulu", deadline: "Gelecek Hafta" }
      ]
    };

    onAddMeetingNote(newNote);
    setNewMeetingTitle("");
    setNewMeetingAgenda("");
    setNewMeetingDecisions("");
    setIsAddingMeeting(false);
  };

  const handlePrintPlan = (plan: ActivityPlan) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${plan.title} - Gül Bahçesi Etkinlik Planı</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; padding: 30px; color: #1e293b; line-height: 1.6; }
            .header { text-align: center; border-bottom: 2px solid #f43f5e; padding-bottom: 15px; margin-bottom: 20px; }
            h1 { color: #e11d48; margin-bottom: 5px; }
            .meta { background: #fff1f2; padding: 10px 15px; border-radius: 8px; margin-bottom: 20px; }
            .section { margin-bottom: 20px; }
            h3 { color: #9f1239; border-bottom: 1px solid #fecdd3; padding-bottom: 5px; }
            ul { padding-left: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>🌸 Gül Bahçesi Çocuk Gelişimi Zümresi</h2>
            <h1>${plan.title}</h1>
            <p><strong>Hedef Yaş:</strong> ${plan.targetAge} | <strong>Süre:</strong> ${plan.duration}</p>
          </div>
          <div class="section">
            <h3>🎯 Kazanım ve Hedefler</h3>
            <ul>${plan.goals.map(g => `<li>${g}</li>`).join("")}</ul>
          </div>
          <div class="section">
            <h3>🎨 Gerekli Materyaller</h3>
            <ul>${plan.materials.map(m => `<li>${m}</li>`).join("")}</ul>
          </div>
          <div class="section">
            <h3>⏳ Uygulama Adımları</h3>
            <p><strong>1. Giriş:</strong> ${plan.steps.intro}</p>
            <p><strong>2. Gelişme:</strong> ${plan.steps.main}</p>
            <p><strong>3. Sonuç & Değerlendirme:</strong> ${plan.steps.conclusion}</p>
          </div>
          <div class="section">
            <h3>💡 Öğretmene Pedagojik Notlar</h3>
            <p>${plan.teacherNotes}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 250);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-br from-rose-500 via-rose-600 to-rose-700 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8 text-9xl pointer-events-none">
          🌸
        </div>
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-rose-100 border border-white/20">
            <span>🌸 Gül Bahçesi Çocuk Gelişimi Alanı</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Gelişim Dönemleri, Etkinlikler ve Zümre Notları
          </h2>
          <p className="text-rose-100 text-sm leading-relaxed">
            3-6 yaş gruplarına ve ilkokul hazırlığa özel bilişsel, motor ve ahlaki gelişim basamaklarını inceleyin, zengin etkinlik planlarını uygulayın.
          </p>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveTab("share")}
              className="px-4 py-2 bg-white hover:bg-rose-50 text-rose-700 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-rose-600" />
              <span>🌸 Zümreyle Dosya & Not Paylaş</span>
            </button>
            <button
              onClick={() => onOpenAiWithPrompt("3-6 yaş grubu için değerler eğitimi odaklı 40 dakikalık özgün bir oyun planı hazırla")}
              className="px-4 py-2 bg-rose-700/80 hover:bg-rose-800 text-white rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-rose-200" />
              <span>Yapay Zeka ile Yeni Plan Üret</span>
            </button>
            <button
              onClick={() => onOpenAiWithPrompt("Çocuk Gelişimi Zümresi için aylık toplantı gündem maddeleri ve karar tutanağı taslağı yaz")}
              className="px-4 py-2 bg-rose-700/80 hover:bg-rose-800 text-white rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Zümre Tutanağı Oluştur</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-rose-100 pb-2">
        <button
          onClick={() => setActiveTab("share")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "share"
              ? "bg-rose-600 text-white shadow-xs"
              : "bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200"
          }`}
        >
          <Paperclip className="w-4 h-4" />
          <span>🌸 Öğretmen Paylaşımları & Dosyalar ({teacherPosts.filter(p => p.section === "cocuk-gelisimi").length})</span>
        </button>

        <button
          onClick={() => setActiveTab("milestones")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "milestones"
              ? "bg-rose-600 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-rose-50 hover:text-rose-700 border border-slate-200"
          }`}
        >
          <Baby className="w-4 h-4" />
          <span>Gelişim Dönemleri (3-6 Yaş)</span>
        </button>

        <button
          onClick={() => setActiveTab("plans")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "plans"
              ? "bg-rose-600 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-rose-50 hover:text-rose-700 border border-slate-200"
          }`}
        >
          <Puzzle className="w-4 h-4" />
          <span>Etkinlik Planları ({filteredPlans.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("meetings")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "meetings"
              ? "bg-rose-600 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-rose-50 hover:text-rose-700 border border-slate-200"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Zümre Toplantı Notları ({filteredMeetings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("games")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "games"
              ? "bg-rose-600 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-rose-50 hover:text-rose-700 border border-slate-200"
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          <span>Oyun Tabanlı Öğrenme & Dikkat</span>
        </button>
      </div>

      {/* TAB 1: Gelişim Dönemleri */}
      {activeTab === "milestones" && (
        <div className="space-y-6">
          {/* Age Selection Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {milestones.map((m) => {
              const isSelected = selectedMilestoneAge === m.ageGroup;
              return (
                <button
                  key={m.ageGroup}
                  onClick={() => setSelectedMilestoneAge(m.ageGroup)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-rose-50 border-rose-300 ring-2 ring-rose-400/20 shadow-xs"
                      : "bg-white border-slate-200 hover:border-rose-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800">
                      {m.ageGroup.split(" ")[0]} {m.ageGroup.split(" ")[1]}
                    </span>
                    <span className="text-lg">🌸</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-800">{m.ageGroup}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">{m.title}</p>
                </button>
              );
            })}
          </div>

          {/* Current Milestone Detail Grid */}
          {currentMilestone && (
            <div className="bg-white rounded-3xl p-6 border border-rose-100 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      {currentMilestone.ageGroup}
                    </h3>
                    <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                      Gelişim Profili
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {currentMilestone.description}
                  </p>
                </div>

                <button
                  onClick={() => onOpenAiWithPrompt(`${currentMilestone.ageGroup} için sınıf içi davranış gözlem formu ve haftalık etkinlik önerileri listesi hazırla`)}
                  className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                  <span>Bu Yaşa Özel Plan Üret</span>
                </button>
              </div>

              {/* 4 Pillars of Development */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Motor Skills */}
                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60 space-y-2.5">
                  <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                    <span className="p-1 rounded-md bg-amber-100">🏃</span>
                    <span>Motor & Fiziksel Beceriler</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {currentMilestone.motorSkills.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cognitive Skills */}
                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/60 space-y-2.5">
                  <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                    <span className="p-1 rounded-md bg-blue-100">🧠</span>
                    <span>Bilişsel & Mantıksal Gelişim</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {currentMilestone.cognitiveSkills.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social-Emotional */}
                <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/60 space-y-2.5">
                  <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
                    <span className="p-1 rounded-md bg-rose-100">💖</span>
                    <span>Sosyal & Duygusal Farkındalık</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {currentMilestone.socialEmotional.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Language Skills */}
                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/60 space-y-2.5">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                    <span className="p-1 rounded-md bg-emerald-100">💬</span>
                    <span>Dil, Konuşma ve Ahlaki İfade</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {currentMilestone.languageSkills.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Recommended Activities for this age */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  🎯 Bu Dönem İçin Önerilen Gül Bahçesi Atölyeleri
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentMilestone.recommendedActivities.map((act, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-xs font-semibold text-rose-800 shadow-2xs"
                    >
                      {act}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Etkinlik Planları */}
      {activeTab === "plans" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Plans List */}
          <div className="space-y-3 lg:col-span-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Hazır Etkinlik Planları
              </span>
              <button
                onClick={() => onOpenAiWithPrompt("Okul öncesi için değerler eğitimi veya motor beceri odaklı yeni bir etkinlik planı hazırla")}
                className="text-xs text-rose-600 hover:text-rose-800 font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Plan Üret</span>
              </button>
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {filteredPlans.map((plan) => {
                const isSelected = selectedPlan?.id === plan.id;
                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-rose-50 border-rose-300 ring-2 ring-rose-400/20 shadow-xs"
                        : "bg-white border-slate-200 hover:border-rose-200"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-700">
                        {plan.targetAge}
                      </span>
                      <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {plan.duration}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-slate-800 line-clamp-1">{plan.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                      {plan.goals[0]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Plan Detail Viewer */}
          <div className="lg:col-span-2">
            {selectedPlan ? (
              <div className="bg-white rounded-3xl p-6 border border-rose-100 shadow-xs space-y-6">
                
                {/* Plan Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-100 pb-4">
                  <div>
                    <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                      {selectedPlan.targetAge} • {selectedPlan.duration}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1.5">
                      {selectedPlan.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => handlePrintPlan(selectedPlan)}
                    className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 hover:border-rose-200 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 shadow-2xs"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Planı Yazdır / PDF</span>
                  </button>
                </div>

                {/* Goals & Materials */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200/60 space-y-2">
                    <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
                      🎯 Kazanım ve Hedefler
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {selectedPlan.goals.map((g, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-rose-600 font-bold">•</span>
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/60 space-y-2">
                    <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                      🎨 Gerekli Materyaller
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {selectedPlan.materials.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-amber-600 font-bold">•</span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 3 Step Flow */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    ⏳ Etkinlik Uygulama Aşamaları
                  </h4>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-xs font-bold text-rose-600">1. Giriş & Merak Uyandırma</span>
                    <p className="text-xs text-slate-700 leading-relaxed">{selectedPlan.steps.intro}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-xs font-bold text-emerald-600">2. Gelişme & Oyun Uygulaması</span>
                    <p className="text-xs text-slate-700 leading-relaxed">{selectedPlan.steps.main}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-xs font-bold text-blue-600">3. Sonuç & Değerlendirme</span>
                    <p className="text-xs text-slate-700 leading-relaxed">{selectedPlan.steps.conclusion}</p>
                  </div>
                </div>

                {/* Teacher Note */}
                <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200/60 space-y-1">
                  <span className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                    💡 Öğretmene Pedagojik İpucu
                  </span>
                  <p className="text-xs text-purple-800 leading-relaxed">{selectedPlan.teacherNotes}</p>
                </div>

              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center text-slate-400">
                Lütfen detayını görmek istediğiniz planı seçiniz.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Zümre Toplantı Notları */}
      {activeTab === "meetings" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-rose-100">
            <div>
              <h3 className="font-bold text-base text-slate-900">Zümre Toplantı Kayıtları ve Kararlar</h3>
              <p className="text-xs text-slate-500">Zümre toplantı gündemleri, alınan kararlar ve görev dağılımları.</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAddingMeeting(!isAddingMeeting)}
                className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAddingMeeting ? "Formu Kapat" : "Yeni Toplantı Notu Ekle"}</span>
              </button>

              <button
                onClick={() => onOpenAiWithPrompt("Gül Bahçesi Çocuk Gelişimi Zümresi 2. Dönem Toplantı Tutanağı için pedagojik gündem ve karar taslakları üret")}
                className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                <span>Yapay Zeka ile Tutanak Yaz</span>
              </button>
            </div>
          </div>

          {/* Add Meeting Form */}
          {isAddingMeeting && (
            <form onSubmit={handleCreateMeeting} className="bg-white p-6 rounded-3xl border border-rose-200 shadow-sm space-y-4 animate-in fade-in">
              <h4 className="font-bold text-sm text-slate-900">Yeni Zümre Toplantı Notu Kaydı</h4>
              
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Toplantı Başlığı</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: 2026 Güz 3. Çocuk Gelişimi Zümre Toplantısı"
                  value={newMeetingTitle}
                  onChange={(e) => setNewMeetingTitle(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Gündem Maddeleri (Her satıra bir madde)</label>
                  <textarea
                    rows={3}
                    placeholder="1. Uyum haftası raporu&#10;2. Yeni materyal temini"
                    value={newMeetingAgenda}
                    onChange={(e) => setNewMeetingAgenda(e.target.value)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Alınan Kararlar (Her satıra bir karar)</label>
                  <textarea
                    rows={3}
                    placeholder="1. Her sınıfa duyusal kum havuzu eklenmesi&#10;2. Veli bülteni hazırlanması"
                    value={newMeetingDecisions}
                    onChange={(e) => setNewMeetingDecisions(e.target.value)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingMeeting(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs"
                >
                  Kaydet ve Zümreye Ekle
                </button>
              </div>
            </form>
          )}

          {/* Meeting Notes Cards */}
          <div className="space-y-4">
            {filteredMeetings.map((note) => (
              <div key={note.id} className="bg-white rounded-3xl p-6 border border-rose-100 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">
                        {note.term}
                      </span>
                      <span className="text-xs text-slate-400">• {note.date}</span>
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900 mt-1">{note.title}</h4>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Users className="w-3.5 h-3.5 text-rose-500" />
                    <span>Katılımcılar: {note.participants.join(", ")}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Agenda */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      📌 Toplantı Gündemi
                    </h5>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {note.agenda.map((ag, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-rose-600 font-bold">{idx + 1}.</span>
                          <span>{ag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Decisions */}
                  <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2">
                    <h5 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                      ✅ Alınan Zümre Kararları
                    </h5>
                    <ul className="space-y-1.5 text-xs text-emerald-900">
                      {note.decisions.map((dec, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{dec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action items */}
                {note.actionItems && note.actionItems.length > 0 && (
                  <div className="p-3 bg-rose-50/40 rounded-2xl border border-rose-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-rose-900">Görev Dağılımı:</span>
                    <div className="flex flex-wrap gap-2">
                      {note.actionItems.map((act, i) => (
                        <span key={i} className="bg-white px-2.5 py-1 rounded-lg border border-rose-200 text-slate-700 text-[11px]">
                          <strong>{act.assignee}:</strong> {act.task} (Son: {act.deadline})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Oyun Tabanlı Öğrenme */}
      {activeTab === "games" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-rose-100 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-100 pb-3">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  Oyun Tabanlı Öğrenme ve Dikkat Egzersizleri Kılavuzu
                </h3>
                <p className="text-xs text-slate-500">
                  Sınıfta dikkat dağınıklığını önleyen, akran bağını güçlendiren pedagojik oyunlar.
                </p>
              </div>

              <button
                onClick={() => onOpenAiWithPrompt("Okul öncesi sınıflarda dikkati toplamak için kullanılacak 3 adet ritmik tekerlemeli oyun senaryosu yaz")}
                className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Yapay Zekadan Yeni Oyun İste</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Game 1 */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-rose-50 to-white border border-rose-200 space-y-3">
                <span className="text-2xl">🌹</span>
                <h4 className="font-bold text-sm text-slate-900">1. Gül Bahçesi Heykelleri</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Öğretmen ritim çubuğunu çaldıkça çocuklar sevinçle bahçede yürür. Ritim durduğunda herkes en güzel gül heykeli gibi donar ve derin bir nefes alıp 'Elhamdülillah' der.
                </p>
                <div className="pt-1 text-[11px] font-semibold text-rose-700 bg-rose-100/50 p-2 rounded-lg">
                  Kazanım: Özdenetim, odaklanma ve işitsel dikkat.
                </div>
              </div>

              {/* Game 2 */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-amber-50 to-white border border-amber-200 space-y-3">
                <span className="text-2xl">🧺</span>
                <h4 className="font-bold text-sm text-slate-900">2. Sihirli İyilik Sepeti</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Ortadaki sepet müzik eşliğinde elden ele dolaşır. Müzik durduğunda sepet kimde kalırsa, yanındaki arkadaşına güzel bir iltifat veya teşekkür hediyesi (çiçek kartı) sunar.
                </p>
                <div className="pt-1 text-[11px] font-semibold text-amber-800 bg-amber-100/50 p-2 rounded-lg">
                  Kazanım: Nezaket dili, paylaşma ve akran sevgisi.
                </div>
              </div>

              {/* Game 3 */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-emerald-50 to-white border border-emerald-200 space-y-3">
                <span className="text-2xl">🔍</span>
                <h4 className="font-bold text-sm text-slate-900">3. Harf ve Renk Dedektifleri</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Öğretmen bir büyüteç kartı kaldırır ve 'Sınıfta gül kokulu kırmızı nesneleri kim bulacak?' veya 'Elif harfiyle başlayan oyuncağı bulun' der.
                </p>
                <div className="pt-1 text-[11px] font-semibold text-emerald-800 bg-emerald-100/50 p-2 rounded-lg">
                  Kazanım: Görsel ayırt etme, hızlı düşünme ve işbirliği.
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Öğretmen Paylaşımları & Dosya Alanı */}
      {activeTab === "share" && (
        <TeacherShareFeed
          section="cocuk-gelisimi"
          posts={teacherPosts}
          onAddPost={onAddTeacherPost}
          onLikePost={onLikeTeacherPost}
          onAddComment={onAddTeacherPostComment}
          onDeletePost={onDeleteTeacherPost}
          onOpenAiWithPrompt={onOpenAiWithPrompt}
          themeColor="rose"
        />
      )}

    </div>
  );
};
