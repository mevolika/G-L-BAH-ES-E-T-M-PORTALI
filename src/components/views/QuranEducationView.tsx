import React, { useState } from "react";
import { 
  Sparkles, 
  BookOpen, 
  Scroll, 
  Award, 
  HelpCircle, 
  Printer, 
  CheckCircle2, 
  Clock, 
  Music, 
  Volume2,
  Calendar,
  Layers,
  Paperclip,
  UploadCloud,
  FolderDown
} from "lucide-react";
import { TajweedRule, HafizSchedule, TeacherPost } from "../../types";
import { TeacherShareFeed } from "../common/TeacherShareFeed";

interface QuranEducationViewProps {
  tajweedRules: TajweedRule[];
  hafizSchedules: HafizSchedule[];
  teacherPosts?: TeacherPost[];
  onAddTeacherPost?: (post: TeacherPost) => void;
  onLikeTeacherPost?: (postId: string) => void;
  onAddTeacherPostComment?: (postId: string, comment: string, authorName?: string) => void;
  onDeleteTeacherPost?: (postId: string) => void;
  onOpenAiWithPrompt: (prompt: string) => void;
  searchQuery: string;
}

export const QuranEducationView: React.FC<QuranEducationViewProps> = ({
  tajweedRules,
  hafizSchedules,
  teacherPosts = [],
  onAddTeacherPost = () => {},
  onLikeTeacherPost = () => {},
  onAddTeacherPostComment = () => {},
  onDeleteTeacherPost = () => {},
  onOpenAiWithPrompt,
  searchQuery,
}) => {
  const [activeTab, setActiveTab] = useState<"tecvid" | "hafizlik" | "mahrec" | "degerlendirme" | "share">("tecvid");
  const [selectedTajweed, setSelectedTajweed] = useState<TajweedRule>(tajweedRules[0]);
  const [selectedHafiz, setSelectedHafiz] = useState<HafizSchedule>(hafizSchedules[0]);

  const filteredTajweed = tajweedRules.filter(r =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.arabicName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePrintTajweed = (rule: TajweedRule) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${rule.name} - Gül Bahçesi Tecvid Kartı</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Amiri&display=swap');
            body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; }
            .header { text-align: center; border-bottom: 2px solid #059669; padding-bottom: 15px; margin-bottom: 20px; }
            .arabic-title { font-family: 'Amiri', serif; font-size: 36px; color: #065f46; margin: 5px 0; direction: rtl; }
            .rhyme-box { background: #ecfdf5; border-left: 4px solid #10b981; padding: 15px; border-radius: 8px; margin: 15px 0; font-style: italic; }
            .example-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
            .example-table th, .example-table td { border: 1px solid #cbd5e1; padding: 10px; text-align: center; }
            .example-table th { background: #f8fafc; color: #334155; }
            .arabic-word { font-family: 'Amiri', serif; font-size: 28px; color: #047857; direction: rtl; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>📖 Gül Bahçesi Kur'an-ı Kerim Zümresi</h2>
            <h1>${rule.name}</h1>
            <div class="arabic-title">${rule.arabicName}</div>
          </div>
          <div>
            <h3>📌 Kural Tanımı:</h3>
            <p>${rule.definition}</p>
          </div>
          <div class="rhyme-box">
            <strong>🎵 Akılda Kalıcı Tekerleme:</strong><br>
            "${rule.rhyme}"
          </div>
          <div>
            <h3>🎯 Nasıl Uygulanır?</h3>
            <p>${rule.howToApply}</p>
          </div>
          <div>
            <h3>📖 Örnek Kelimeler:</h3>
            <table class="example-table">
              <tr>
                <th>Arapça Metin</th>
                <th>Okunuş</th>
                <th>Açıklama</th>
              </tr>
              ${rule.examples.map(ex => `
                <tr>
                  <td class="arabic-word">${ex.arabic}</td>
                  <td><strong>${ex.transcription}</strong></td>
                  <td>${ex.explanation}</td>
                </tr>
              `).join("")}
            </table>
          </div>
          <div style="margin-top: 25px;">
            <h3>💡 Sınıf İçi Etkinlik Önerisi:</h3>
            <p>${rule.activityIdea}</p>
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
      
      {/* Top Emerald Hero Banner */}
      <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8 text-9xl pointer-events-none font-['Amiri',serif]">
          📖
        </div>
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-emerald-100 border border-white/20">
            <span>📖 Kur'an-ı Kerim ve Tecvid Zümresi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Tecvid Kuralları, Hafızlık Takip ve Mahreç Talimi
          </h2>
          <p className="text-emerald-100 text-sm leading-relaxed">
            Kur'an-ı Kerim eğitiminde görsel tecvid şablonları, Osmanlı usulü hafızlık takip programları ve çocuklara özel tekerlemeli öğretim metotları.
          </p>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveTab("share")}
              className="px-4 py-2 bg-white hover:bg-emerald-50 text-emerald-800 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-emerald-600" />
              <span>📖 Zümreyle Tecvid & Ders Dosyası Paylaş</span>
            </button>
            <button
              onClick={() => onOpenAiWithPrompt("Tecvid kurallarından Medd-i Muttasıl ve Munfasıl farkını 6-8 yaş çocuklara öğretecek resimli çalışma kağıdı yönergesi ve hikaye üret")}
              className="px-4 py-2 bg-emerald-800/80 hover:bg-emerald-900 text-white rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>Tecvid Etkinlik Kağıdı Üret</span>
            </button>
            <button
              onClick={() => onOpenAiWithPrompt("Amme cüzü ezberleyen bir öğrenci için haftalık 3 aşamalı (Ham-Has-Pişirme) hafızlık takip çizelgesi hazırla")}
              className="px-4 py-2 bg-emerald-800/80 hover:bg-emerald-900 text-white rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Scroll className="w-4 h-4" />
              <span>Hafızlık Takip Çizelgesi</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-rose-100 pb-2">
        <button
          onClick={() => setActiveTab("share")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "share"
              ? "bg-emerald-700 text-white shadow-xs"
              : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200"
          }`}
        >
          <Paperclip className="w-4 h-4" />
          <span>📖 Öğretmen Paylaşımları & Tecvid Dosyaları ({teacherPosts.filter(p => p.section === "kuran-kerim").length})</span>
        </button>

        <button
          onClick={() => setActiveTab("tecvid")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "tecvid"
              ? "bg-emerald-700 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Tecvid Kuralları & Ders Planları ({filteredTajweed.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("hafizlik")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "hafizlik"
              ? "bg-emerald-700 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200"
          }`}
        >
          <Scroll className="w-4 h-4" />
          <span>Hafızlık & Ezber Takip Programları</span>
        </button>

        <button
          onClick={() => setActiveTab("mahrec")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "mahrec"
              ? "bg-emerald-700 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200"
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>Mahreç & Harf Talimi Rehberi</span>
        </button>

        <button
          onClick={() => setActiveTab("degerlendirme")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "degerlendirme"
              ? "bg-emerald-700 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200"
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Zümre Değerlendirme & Takdir Karnesi</span>
        </button>
      </div>

      {/* TAB 1: Tecvid Kuralları */}
      {activeTab === "tecvid" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* List of Tajweed Rules */}
          <div className="space-y-3 lg:col-span-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Tecvid Kural Kütüphanesi
            </span>
            <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
              {filteredTajweed.map((rule) => {
                const isSelected = selectedTajweed?.id === rule.id;
                return (
                  <div
                    key={rule.id}
                    onClick={() => setSelectedTajweed(rule)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400/20 shadow-xs"
                        : "bg-white border-slate-200 hover:border-emerald-200"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-emerald-800 font-['Amiri',serif] text-base">
                        {rule.arabicName}
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                        Tecvid
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-slate-900">{rule.name}</h4>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {rule.definition}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tajweed Detail Card */}
          <div className="lg:col-span-2">
            {selectedTajweed && (
              <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-xs space-y-6">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-100 pb-4">
                  <div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                      Gül Bahçesi Tecvid Standartları
                    </span>
                    <div className="flex items-baseline gap-3 mt-1.5">
                      <h3 className="text-xl font-extrabold text-slate-900">
                        {selectedTajweed.name}
                      </h3>
                      <span className="text-2xl font-bold text-emerald-700 font-['Amiri',serif] direction-rtl">
                        {selectedTajweed.arabicName}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handlePrintTajweed(selectedTajweed)}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Yazdır / Kart Çıkar</span>
                  </button>
                </div>

                {/* Definition & Rhyme */}
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      📖 Kural Tanımı ve Hükmü
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {selectedTajweed.definition}
                    </p>
                  </div>

                  {/* Tekerleme / Akılda Kalıcı Şiir */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 space-y-1">
                    <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <Music className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Çocuklar İçin Akılda Kalıcı Tekerleme / Kodlama</span>
                    </span>
                    <p className="text-sm font-semibold text-emerald-800 italic">
                      "{selectedTajweed.rhyme}"
                    </p>
                  </div>
                </div>

                {/* Examples Table */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    🌸 Kur'an-ı Kerim'den Örnek Kelimeler
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedTajweed.examples.map((ex, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1.5 hover:bg-emerald-50/50 hover:border-emerald-200 transition-all">
                        <span className="text-2xl font-bold text-emerald-700 font-['Amiri',serif] block direction-rtl">
                          {ex.arabic}
                        </span>
                        <div className="text-xs font-bold text-slate-800">{ex.transcription}</div>
                        <p className="text-[11px] text-slate-500">{ex.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Mistakes & Classroom Activity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-1">
                    <span className="text-xs font-bold text-rose-800">⚠️ En Çok Yapılan Hata:</span>
                    <p className="text-xs text-rose-700">{selectedTajweed.commonMistakes}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-1">
                    <span className="text-xs font-bold text-amber-900">🎯 Sınıf İçi Oyun Önerisi:</span>
                    <p className="text-xs text-amber-800">{selectedTajweed.activityIdea}</p>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Hafızlık Programları */}
      {activeTab === "hafizlik" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hafizSchedules.map((prog) => {
              const isSelected = selectedHafiz?.id === prog.id;
              return (
                <div
                  key={prog.id}
                  onClick={() => setSelectedHafiz(prog)}
                  className={`p-5 rounded-3xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white border-emerald-300 ring-2 ring-emerald-400/20 shadow-md"
                      : "bg-white border-slate-200 hover:border-emerald-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      {prog.targetAudience}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">Osmanlı Usulü</span>
                  </div>
                  <h4 className="font-extrabold text-base text-slate-900">{prog.stageName}</h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium">
                    🎯 Haftalık Hedef: <strong className="text-emerald-700">{prog.weeklyTarget}</strong>
                  </p>
                </div>
              );
            })}
          </div>

          {/* Selected Hafiz Schedule Details */}
          {selectedHafiz && (
            <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-xs space-y-6">
              <div className="border-b border-emerald-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900">{selectedHafiz.stageName}</h3>
                  <p className="text-xs text-slate-500">Günlük saatlik disiplin ve ezber sağlamlaştırma metodolojisi.</p>
                </div>
                <button
                  onClick={() => onOpenAiWithPrompt(`${selectedHafiz.stageName} için öğrencinin velisine haftalık takip ettirilecek 5 günlük detaylı çizelge şablonu oluştur`)}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Özel Çizelge Oluştur</span>
                </button>
              </div>

              {/* Daily Routine Steps */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  ⏰ Günlük Hafızlık ve Ezber Rutini
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedHafiz.dailyRoutine.map((rout, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold shrink-0">
                        {rout.time}
                      </span>
                      <p className="text-xs text-slate-800 font-medium">{rout.activity}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Repetition Technique & Motivation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-1.5">
                  <h5 className="text-xs font-bold text-emerald-900 uppercase">
                    🔁 Ezber Pişirme ve Tekrar Tekniği
                  </h5>
                  <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                    {selectedHafiz.repetitionTechnique}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-1.5">
                  <h5 className="text-xs font-bold text-amber-900 uppercase">
                    👑 Öğrenci Motivasyon ve Ödül Sistemi
                  </h5>
                  <p className="text-xs text-amber-800 leading-relaxed font-medium">
                    {selectedHafiz.motivationTip}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Mahreç & Harf Talimi */}
      {activeTab === "mahrec" && (
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-100 pb-3">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Harflerin Çıkış Yerleri (Maharic-i Huruf) ve Ayna Egzersizleri
              </h3>
              <p className="text-xs text-slate-500">
                Boğaz, dil, dudak ve geniz harflerinin çocuklara ayna ve dokunma yoluyla öğretilmesi.
              </p>
            </div>

            <button
              onClick={() => onOpenAiWithPrompt("Boğaz harfleri (Ha, Hı, Ayn, Gayn, Hemze, He) için çocukların kolayca ayırt edebileceği ses hikayeleri ve ayna egzersizleri rehberi hazırla")}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mahreç Egzersizi Üret</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Boğaz Harfleri */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 text-xs font-bold">
                1. Boğaz Bölgesi (Halk)
              </span>
              <div className="text-2xl font-['Amiri',serif] text-emerald-700 direction-rtl">
                ء هـ ع ح غ خ
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Boğazın altından (Hemze, He), ortasından (Ayn, Ha) ve üstünden (Gayn, Hı) çıkan harfler.
              </p>
              <div className="text-[11px] font-semibold text-emerald-800 bg-white p-2 rounded-lg border border-emerald-100">
                İpucu: 'Ha' için sıcak çayı üfler gibi, 'Hı' için boğazda fındık kabuğu çıtırtısı gibi anlatılır.
              </div>
            </div>

            {/* Dudak Harfleri */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="px-2.5 py-1 rounded-md bg-blue-100 text-blue-800 text-xs font-bold">
                2. Dudak Bölgesi (Şefeteyn)
              </span>
              <div className="text-2xl font-['Amiri',serif] text-blue-700 direction-rtl">
                ب م و ف
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dudakların birbirine kapanması (Be, Mim), yuvarlanması (Vav) ve ön dişlerin alt dudağa dokunması (Fe).
              </p>
              <div className="text-[11px] font-semibold text-blue-800 bg-white p-2 rounded-lg border border-blue-100">
                İpucu: Balon patlatma ve gülümseme egzersizleriyle dudak kasları çalıştırılır.
              </div>
            </div>

            {/* Dil ve Damak Harfleri */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-bold">
                3. Dil ve Damak (Lisan)
              </span>
              <div className="text-2xl font-['Amiri',serif] text-amber-700 direction-rtl">
                ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dilin kökü, ortası, yanları ve ucu ile ön dişler arasındaki 18 temel harf.
              </p>
              <div className="text-[11px] font-semibold text-amber-800 bg-white p-2 rounded-lg border border-amber-100">
                İpucu: Peltek harfler (Se, Ze, Zı) için dilin ucu ön dişlerin arasına tatlı bir arı gibi konar.
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 4: Değerlendirme Raporları */}
      {activeTab === "degerlendirme" && (
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-100 pb-3">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Aylık Kur'an & Tecvid Gelişim Karnesi ve Raporlama
              </h3>
              <p className="text-xs text-slate-500">
                Öğrencilerin harf tanıma, mahreç doğruluğu, tecvid uygulaması ve derse katılım ölçeği.
              </p>
            </div>

            <button
              onClick={() => onOpenAiWithPrompt("Kur'an-ı Kerim dersi için 5 maddelik veli bilgilendirme değerlendirme kriterleri ve gelişim karnesi metni yaz")}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gelişim Raporu Taslağı Al</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase">Örnek Zümre Ölçme & Değerlendirme Kriterleri:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs">
                <strong className="text-emerald-700 block mb-1">1. Harf & Harekeler</strong>
                Harfleri sesli ve cezimli olarak karıştırmadan ayırt edebilme (%25).
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs">
                <strong className="text-emerald-700 block mb-1">2. Mahreç Doğruluğu</strong>
                Peltek, kalın ve ince harflerin çıkış yerlerine riayet (%25).
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs">
                <strong className="text-emerald-700 block mb-1">3. Tecvid Uygulaması</strong>
                Medd, ihfa, iklab ve kalkale kurallarını okuyuşta tatbik (%30).
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs">
                <strong className="text-emerald-700 block mb-1">4. Ahlak & Gayret</strong>
                Ders disiplini, sevgiyle dinleme ve ev tekrarı istikrarı (%20).
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Öğretmen Paylaşımları & Dosya Alanı */}
      {activeTab === "share" && (
        <TeacherShareFeed
          section="kuran-kerim"
          posts={teacherPosts}
          onAddPost={onAddTeacherPost}
          onLikePost={onLikeTeacherPost}
          onAddComment={onAddTeacherPostComment}
          onDeletePost={onDeleteTeacherPost}
          onOpenAiWithPrompt={onOpenAiWithPrompt}
          themeColor="emerald"
        />
      )}

    </div>
  );
};
