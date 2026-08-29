import React, { useState } from "react";
import { 
  Sparkles, 
  CalendarDays, 
  Clock, 
  Printer, 
  Plus, 
  Calendar, 
  Layers, 
  UserCheck, 
  BookOpen, 
  Trash2,
  Filter
} from "lucide-react";
import { ScheduleEntry, AnnualEvent } from "../../types";

interface ProgramsScheduleViewProps {
  scheduleEntries: ScheduleEntry[];
  annualEvents: AnnualEvent[];
  onOpenAiWithPrompt: (prompt: string) => void;
  onAddScheduleEntry: (entry: ScheduleEntry) => void;
  onDeleteScheduleEntry: (id: string) => void;
  searchQuery: string;
}

export const ProgramsScheduleView: React.FC<ProgramsScheduleViewProps> = ({
  scheduleEntries,
  annualEvents,
  onOpenAiWithPrompt,
  onAddScheduleEntry,
  onDeleteScheduleEntry,
  searchQuery,
}) => {
  const [activeTab, setActiveTab] = useState<"weekly" | "annual" | "meetings">("weekly");
  const [isAddingEntry, setIsAddingEntry] = useState(false);

  // New Schedule Entry Form State
  const [newDay, setNewDay] = useState<"Pazartesi" | "Salı" | "Çarşamba" | "Perşembe" | "Cuma">("Pazartesi");
  const [newTime, setNewTime] = useState("09:00 - 09:45");
  const [newCourse, setNewCourse] = useState("");
  const [newGroup, setNewGroup] = useState("Gül Grubu (5 Yaş)");
  const [newTeacher, setNewTeacher] = useState("Zümre Öğretmeni");
  const [newRoom, setNewRoom] = useState("Gül Sınıfı");

  const days: ("Pazartesi" | "Salı" | "Çarşamba" | "Perşembe" | "Cuma")[] = [
    "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"
  ];

  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse) return;

    const entry: ScheduleEntry = {
      id: `sch-${Date.now()}`,
      day: newDay,
      timeSlot: newTime,
      courseName: newCourse,
      gradeOrGroup: newGroup,
      teacher: newTeacher,
      classroom: newRoom,
      color: "bg-rose-50 border-rose-200 text-rose-800"
    };

    onAddScheduleEntry(entry);
    setNewCourse("");
    setIsAddingEntry(false);
  };

  const handlePrintWeekly = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Gül Bahçesi Haftalık Ders Programı</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; padding: 30px; color: #1e293b; }
            h1 { color: #e11d48; text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
            th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; vertical-align: top; }
            th { background: #ffe4e6; color: #9f1239; font-weight: bold; }
            .item { background: #f8fafc; border: 1px solid #e2e8f0; padding: 6px; border-radius: 6px; margin-bottom: 5px; }
          </style>
        </head>
        <body>
          <h1>🌹 Gül Bahçesi Öğretmen Portalı - Haftalık Ders Programı</h1>
          <p style="text-align: center; color: #64748b;">2026-2027 Eğitim Öğretim Yılı</p>
          <table>
            <tr>
              ${days.map(d => `<th>${d}</th>`).join("")}
            </tr>
            <tr>
              ${days.map(d => {
                const dayItems = scheduleEntries.filter(s => s.day === d);
                return `
                  <td>
                    ${dayItems.map(item => `
                      <div class="item">
                        <strong>${item.timeSlot}</strong><br>
                        <strong>${item.courseName}</strong><br>
                        <small>${item.gradeOrGroup} - ${item.teacher}</small>
                      </div>
                    `).join("")}
                  </td>
                `;
              }).join("")}
            </tr>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 250);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Purple Hero Banner */}
      <div className="bg-gradient-to-br from-purple-600 via-rose-600 to-rose-700 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8 text-9xl pointer-events-none">
          📅
        </div>
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-purple-100 border border-white/20">
            <span>📅 Gül Bahçesi Program & Takvim Yönetimi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Haftalık Ders Programı, Zümre Takvimi ve Yıllık Planlar
          </h2>
          <p className="text-purple-100 text-sm leading-relaxed">
            Ders saatlerini, nöbet çizelgelerini, zümre toplantı tarihlerini ve manevi gün/kandil etkinliklerini tek merkezden koordine edin.
          </p>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={() => onOpenAiWithPrompt("Okul öncesi 4-6 yaş grubu için 25 saatlik haftalık dengeli bir eğitim programı şablonu oluştur (Kur'an, Değerler, Oyun, Sanat, Ritim)")}
              className="px-4 py-2 bg-white hover:bg-purple-50 text-purple-800 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Yapay Zeka ile Haftalık Program Üret</span>
            </button>
            <button
              onClick={handlePrintWeekly}
              className="px-4 py-2 bg-purple-800/80 hover:bg-purple-900 text-white rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Haftalık Programı Yazdır</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-rose-100 pb-2">
        <button
          onClick={() => setActiveTab("weekly")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "weekly"
              ? "bg-purple-700 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-purple-50 hover:text-purple-800 border border-slate-200"
          }`}
        >
          <CalendarDays className="w-4 h-4" />
          <span>Haftalık Ders & Etkinlik Programı</span>
        </button>

        <button
          onClick={() => setActiveTab("annual")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "annual"
              ? "bg-purple-700 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-purple-50 hover:text-purple-800 border border-slate-200"
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Yıllık Etkinlik & Dini Günler Takvimi</span>
        </button>
      </div>

      {/* TAB 1: Haftalık Ders Programı */}
      {activeTab === "weekly" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-purple-100">
            <div>
              <h3 className="font-bold text-base text-slate-900">2026-2027 Haftalık Ders & Saat Dağılımı</h3>
              <p className="text-xs text-slate-500">Sınıf, öğretmen ve salon bazında haftalık ders blokları.</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAddingEntry(!isAddingEntry)}
                className="px-3.5 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAddingEntry ? "Formu Kapat" : "Yeni Ders / Etkinlik Ekle"}</span>
              </button>

              <button
                onClick={handlePrintWeekly}
                className="px-3.5 py-2 bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Yazdır</span>
              </button>
            </div>
          </div>

          {/* Add Entry Form */}
          {isAddingEntry && (
            <form onSubmit={handleCreateSchedule} className="bg-white p-6 rounded-3xl border border-purple-200 shadow-sm space-y-4 animate-in fade-in">
              <h4 className="font-bold text-sm text-slate-900">Program Blok Kaydı</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Gün</label>
                  <select
                    value={newDay}
                    onChange={(e: any) => setNewDay(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {days.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Saat Dilimi</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Ders / Etkinlik Adı</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: 📖 Kur'an-ı Kerim & Tecvid"
                    value={newCourse}
                    onChange={(e) => setNewCourse(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Grup / Sınıf</label>
                  <input
                    type="text"
                    value={newGroup}
                    onChange={(e) => setNewGroup(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Öğretmen</label>
                  <input
                    type="text"
                    value={newTeacher}
                    onChange={(e) => setNewTeacher(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Derslik / Salon</label>
                  <input
                    type="text"
                    value={newRoom}
                    onChange={(e) => setNewRoom(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingEntry(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-purple-700 hover:bg-purple-800 text-white rounded-xl shadow-xs"
                >
                  Programa Ekle
                </button>
              </div>
            </form>
          )}

          {/* 5 Days Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {days.map((day) => {
              const dayItems = scheduleEntries.filter(s => s.day === day);
              return (
                <div key={day} className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
                  <div className="p-2.5 rounded-xl bg-purple-50 text-purple-900 font-extrabold text-center text-xs tracking-wider uppercase border border-purple-100">
                    {day}
                  </div>

                  <div className="space-y-2.5 min-h-[300px]">
                    {dayItems.length === 0 ? (
                      <div className="text-center text-[11px] text-slate-400 py-8 italic">
                        Ders planlanmadı
                      </div>
                    ) : (
                      dayItems.map((item) => (
                        <div
                          key={item.id}
                          className={`p-3 rounded-2xl border text-left space-y-1.5 transition-all relative group shadow-2xs ${item.color || "bg-slate-50 border-slate-200 text-slate-800"}`}
                        >
                          <button
                            onClick={() => onDeleteScheduleEntry(item.id)}
                            title="Dersi Sil"
                            className="absolute top-2 right-2 text-slate-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <div className="flex items-center gap-1 text-[10px] font-bold opacity-75">
                            <Clock className="w-3 h-3" />
                            <span>{item.timeSlot}</span>
                          </div>

                          <h5 className="font-extrabold text-xs leading-tight">{item.courseName}</h5>

                          <div className="text-[10px] opacity-90 pt-1 border-t border-current/10">
                            <div>{item.gradeOrGroup}</div>
                            <div className="font-medium">{item.teacher} • {item.classroom}</div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Yıllık Etkinlik Takvimi */}
      {activeTab === "annual" && (
        <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-100 pb-3">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                2026-2027 Yıllık Etkinlik & Dini Günler Çizelgesi
              </h3>
              <p className="text-xs text-slate-500">Mevlid, Ramazan, Kandiller ve Zümre Çalıştayları Takvimi.</p>
            </div>

            <button
              onClick={() => onOpenAiWithPrompt("Gül Bahçesi için tüm eğitim yılı boyunca ay ay uygulanacak Değerler Eğitimi Temaları ve Dini Günler etkinlik rehberi hazırla")}
              className="px-3.5 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Yıllık Temaları Yapay Zeka ile Genişlet</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {annualEvents.map((ev) => (
              <div key={ev.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 hover:bg-purple-50/40 hover:border-purple-200 transition-all">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-purple-100 text-purple-800 text-xs font-bold">
                    {ev.month}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">{ev.dateRange}</span>
                </div>

                <h4 className="font-bold text-sm text-slate-900">{ev.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{ev.description}</p>

                <div className="pt-2 text-[11px] font-medium text-purple-900 flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5 text-purple-600" />
                  <span>Hedef: {ev.targetGroup}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
