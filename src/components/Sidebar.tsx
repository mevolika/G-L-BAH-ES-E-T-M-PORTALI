import React from "react";
import { 
  Flower2, 
  BookOpenCheck, 
  Users, 
  FolderGit2, 
  CalendarDays,
  Sparkles,
  BarChart3,
  Bot,
  LogIn,
  LogOut,
  ShieldCheck,
  Smile
} from "lucide-react";
import { CategoryId, UserRole } from "../types";
import { PORTAL_CATEGORIES } from "../data/portalData";

interface SidebarProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  onOpenAiWithPrompt: (prompt?: string) => void;
  currentRole: UserRole;
  currentUser: any;
  onOpenAuthModal: (mode?: "teacher" | "student_login" | "student_register") => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenAiWithPrompt,
  currentRole,
  currentUser,
  onOpenAuthModal,
  onLogout,
}) => {
  const getIcon = (id: CategoryId) => {
    switch (id) {
      case "cocuk-gelisimi":
        return <Flower2 className="w-5 h-5 text-rose-500" />;
      case "kuran-kerim":
        return <BookOpenCheck className="w-5 h-5 text-emerald-600" />;
      case "ogretmen-istisare":
        return <Users className="w-5 h-5 text-blue-600" />;
      case "ders-materyalleri":
        return <FolderGit2 className="w-5 h-5 text-amber-600" />;
      case "programlar":
        return <CalendarDays className="w-5 h-5 text-purple-600" />;
      case "yonetici-analitik":
        return <BarChart3 className="w-5 h-5 text-rose-700" />;
      default:
        return <Flower2 className="w-5 h-5 text-rose-500" />;
    }
  };

  return (
    <aside className="w-full lg:w-72 bg-white border-r border-rose-100 flex flex-col justify-between shrink-0 min-h-screen">
      <div>
        {/* Brand Logo & Portal Header */}
        <div className="p-5 border-b border-rose-100/80 bg-gradient-to-b from-rose-50/50 to-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-800 to-rose-600 flex items-center justify-center text-white text-xl shadow-sm shadow-rose-200">
                🌹
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                  Gül Bahçesi
                  <span className="text-xs font-normal text-rose-700 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded-md">
                    Portal
                  </span>
                </h2>
                <p className="text-xs text-slate-500 font-medium">Öğretmen & Öğrenci Alanı</p>
              </div>
            </div>
          </div>

          {/* User Auth Status Banner */}
          <div className="mt-3.5 pt-3 border-t border-rose-100/60">
            {currentRole === "teacher" ? (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-rose-800" />
                  <div>
                    <p className="text-xs font-bold text-rose-950">GÜL BAHÇESİ</p>
                    <p className="text-[10px] text-rose-700 font-medium">Yönetici Öğretmen</p>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  title="Çıkış Yap"
                  className="p-1.5 rounded-lg hover:bg-rose-100 text-rose-700 transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : currentRole === "student" ? (
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smile className="w-4 h-4 text-amber-700" />
                  <div>
                    <p className="text-xs font-bold text-amber-950">{currentUser?.username}</p>
                    <p className="text-[10px] text-amber-700 font-medium">Kayıtlı Öğrenci 🌸</p>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  title="Çıkış Yap"
                  className="p-1.5 rounded-lg hover:bg-amber-100 text-amber-700 transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => onOpenAuthModal("teacher")}
                  className="px-2.5 py-1.5 bg-rose-800 hover:bg-rose-900 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1 shadow-sm transition cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Öğretmen</span>
                </button>
                <button
                  onClick={() => onOpenAuthModal("student_login")}
                  className="px-2.5 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-900 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <Smile className="w-3.5 h-3.5" />
                  <span>Öğrenci Giriş</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Categories Section */}
        <div className="p-3.5">
          <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Zümre & Çalışma Alanları</span>
            <span className="text-[10px] bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded font-semibold">
              {PORTAL_CATEGORIES.length} Kategori
            </span>
          </div>

          <nav className="space-y-1.5 mt-1">
            {PORTAL_CATEGORIES.map((cat, index) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`sidebar-nav-btn-${cat.id}`}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`w-full text-left p-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-between group cursor-pointer ${
                    isActive
                      ? "bg-rose-50 text-rose-900 border border-rose-200 shadow-xs ring-1 ring-rose-300/40"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg transition-transform group-hover:scale-105 ${
                        isActive
                          ? "bg-white shadow-xs border border-rose-200"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {getIcon(cat.id)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs">{cat.emoji}</span>
                        <span className={`text-sm ${isActive ? "font-bold text-rose-900" : "font-medium text-slate-800"}`}>
                          {cat.shortName}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 font-normal">
                        {cat.id === "cocuk-gelisimi" && "Gelişim, plan ve oyunlar"}
                        {cat.id === "kuran-kerim" && "Tecvid, hafızlık, mahreç"}
                        {cat.id === "ogretmen-istisare" && "Sınıf yönetimi, istişare"}
                        {cat.id === "ders-materyalleri" && "Çalışma kağıtları, şablon"}
                        {cat.id === "programlar" && "Haftalık ve yıllık planlar"}
                        {cat.id === "yonetici-analitik" && "Öğrenci tıklama & mesaj takibi"}
                      </p>
                    </div>
                  </div>

                  {cat.badge && (
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-rose-200/80 text-rose-800"
                          : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                      }`}
                    >
                      {index + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* AI Assistant Quick Assistance Card in Sidebar */}
      <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-rose-800 via-rose-700 to-rose-900 text-white shadow-md relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-white/10 blur-md pointer-events-none"></div>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 rounded-lg bg-white/20 backdrop-blur-xs">
            <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-rose-100">
            Gül Bahçesi Yapay Zeka
          </span>
        </div>

        <p className="text-xs text-rose-100 font-normal leading-relaxed mb-3">
          Zümre toplantı notu, tecvid etkinlik kağıdı veya sınıf yönetim planı üretmek için asistanı başlatın.
        </p>

        <button
          id="sidebar-ai-quick-btn"
          onClick={() => onOpenAiWithPrompt()}
          className="w-full py-2 px-3 bg-white hover:bg-rose-50 text-rose-800 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
        >
          <Bot className="w-3.5 h-3.5 text-rose-700" />
          <span>Asistana Soru Sor / Plan Üret</span>
        </button>
      </div>
    </aside>
  );
};
