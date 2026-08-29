import React from "react";
import { 
  Sparkles, 
  Printer, 
  Search, 
  Database,
  LogIn,
  ShieldCheck,
  Smile,
  LogOut
} from "lucide-react";
import { NavCategory, UserRole } from "../types";

interface HeaderProps {
  currentCategory: NavCategory;
  onOpenAi: (initialPrompt?: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onPrint: () => void;
  currentRole: UserRole;
  currentUser: any;
  onOpenAuthModal: (mode?: "teacher" | "student_login" | "student_register") => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentCategory,
  onOpenAi,
  searchQuery,
  onSearchChange,
  onPrint,
  currentRole,
  currentUser,
  onOpenAuthModal,
  onLogout,
}) => {
  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-rose-100 sticky top-0 z-30 px-4 sm:px-6 py-3.5 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Left Side: Category Title & Breadcrumb */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <span className="text-2xl p-2 rounded-xl bg-rose-50 border border-rose-100 shadow-xs">
              {currentCategory.emoji}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-rose-700 uppercase tracking-wider bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                  Gül Bahçesi Portalı
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Supabase DB
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight">
                {currentCategory.name}
              </h1>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-2">
            <button
              id="mobile-ai-trigger-btn"
              onClick={() => onOpenAi()}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-rose-800 hover:bg-rose-900 text-white rounded-xl text-xs font-semibold shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Asistan</span>
            </button>
          </div>
        </div>

        {/* Right Side: Global Search, Role Controls & AI Assistant Button */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="global-search-input"
              type="text"
              placeholder="Materyal, kural veya plan ara..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400 transition-all placeholder:text-slate-400 text-slate-700"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>

          {/* Print Button */}
          <button
            id="print-page-btn"
            onClick={onPrint}
            title="Bu Sayfayı Yazdır veya PDF Olarak Kaydet"
            className="flex items-center gap-1.5 px-3 py-1.5 text-slate-600 hover:text-rose-800 bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Yazdır</span>
          </button>

          {/* Auth Button for quick modal open */}
          {currentRole === "guest" && (
            <button
              id="btn-header-login"
              onClick={() => onOpenAuthModal("teacher")}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-rose-700" />
              <span>Giriş Yap</span>
            </button>
          )}

          {/* Main AI Assistant Trigger Button */}
          <button
            id="header-open-ai-assistant-btn"
            onClick={() => onOpenAi()}
            className="relative flex items-center gap-2 px-3.5 py-1.5 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>Gül Bahçesi Asistanı</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute -top-0.5 -right-0.5"></span>
          </button>
        </div>

      </div>
    </header>
  );
};
