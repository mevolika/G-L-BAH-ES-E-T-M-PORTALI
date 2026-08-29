import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, 
  User, 
  Sparkles, 
  KeyRound, 
  ArrowRight, 
  ShieldCheck, 
  Heart,
  Flower2,
  Smile,
  AlertCircle,
  CheckCircle2,
  BookOpenCheck,
  FolderGit2,
  CalendarDays,
  BarChart3,
  HelpCircle,
  Eye,
  EyeOff
} from "lucide-react";
import confetti from "canvas-confetti";
import { loginTeacher, loginStudent, registerStudent } from "../../lib/portalService";
import { UserRole } from "../../types";

interface WelcomeAuthScreenProps {
  onLoginSuccess: (role: UserRole, user: any) => void;
}

const AVATAR_OPTIONS: Array<{ id: "rose" | "tulip" | "daisy" | "violet" | "sunflower" | "star"; label: string; icon: string }> = [
  { id: "rose", label: "Kırmızı Gül", icon: "🌹" },
  { id: "tulip", label: "Tatlı Lale", icon: "🌷" },
  { id: "daisy", label: "Neşeli Papatya", icon: "🌼" },
  { id: "violet", label: "Menekşe", icon: "🌸" },
  { id: "sunflower", label: "Günebakan", icon: "🌻" },
  { id: "star", label: "Yıldız", icon: "⭐" },
];

export const WelcomeAuthScreen: React.FC<WelcomeAuthScreenProps> = ({ onLoginSuccess }) => {
  // Main Tab: "login" or "register"
  const [mainTab, setMainTab] = useState<"login" | "register">("login");
  
  // Under Login: "student" or "teacher"
  const [loginRole, setLoginRole] = useState<"student" | "teacher">("student");

  // Teacher Form State
  const [teacherUsername, setTeacherUsername] = useState("GÜL BAHÇESİ");
  const [teacherPassword, setTeacherPassword] = useState("");
  const [showTeacherPass, setShowTeacherPass] = useState(false);

  // Student Login Form State
  const [studentLoginUsername, setStudentLoginUsername] = useState("");
  const [studentLoginPassword, setStudentLoginPassword] = useState("");
  const [showStudentLoginPass, setShowStudentLoginPass] = useState(false);

  // Student Register Form State
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState<"rose" | "tulip" | "daisy" | "violet" | "sunflower" | "star">("rose");
  const [showRegPass, setShowRegPass] = useState(false);

  // Status & Feedback
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const studentPassInputRef = useRef<HTMLInputElement>(null);

  const triggerConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#881337", "#be123c", "#f43f5e", "#fda4af", "#fbbf24", "#34d399"],
    });
  };

  // Switch to Register
  const handleGoToRegister = () => {
    setErrorMessage("");
    setSuccessMessage("");
    setMainTab("register");
  };

  // Switch to Login
  const handleGoToLogin = (preferredRole: "student" | "teacher" = "student", prefillUser: string = "") => {
    setErrorMessage("");
    setMainTab("login");
    setLoginRole(preferredRole);
    if (prefillUser) {
      setStudentLoginUsername(prefillUser);
      setTimeout(() => {
        studentPassInputRef.current?.focus();
      }, 300);
    }
  };

  // Handle Teacher Login
  const handleTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const res = await loginTeacher(teacherUsername, teacherPassword);
      if (res.success) {
        setSuccessMessage(res.message);
        triggerConfetti();
        setTimeout(() => {
          onLoginSuccess("teacher", { username: "GÜL BAHÇESİ (Öğretmen)", role: "teacher" });
        }, 600);
      } else {
        setErrorMessage(res.message);
      }
    } catch (err: any) {
      setErrorMessage("Giriş yapılırken bir hata oluştu: " + (err.message || "Bağlantı hatası"));
    } finally {
      setLoading(false);
    }
  };

  // Handle Student Login
  const handleStudentLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const res = await loginStudent(studentLoginUsername, studentLoginPassword);
      if (res.success && res.user) {
        setSuccessMessage(res.message);
        triggerConfetti();
        setTimeout(() => {
          onLoginSuccess("student", res.user);
        }, 600);
      } else {
        setErrorMessage(res.message);
      }
    } catch (err: any) {
      setErrorMessage("Giriş yapılamadı: " + (err.message || "Hata"));
    } finally {
      setLoading(false);
    }
  };

  // Handle Student Registration -> Redirect to Login screen
  const handleStudentRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (regPassword !== regConfirmPassword) {
      setErrorMessage("Girdiğiniz şifreler birbiriyle uyuşmuyor. Lütfen aynı şifreyi tekrar yazınız.");
      return;
    }

    setLoading(true);

    try {
      const res = await registerStudent(regUsername, regPassword, selectedAvatar);
      if (res.success) {
        triggerConfetti();
        const createdUser = regUsername.trim().toLowerCase();
        
        // Clear registration password inputs
        setRegPassword("");
        setRegConfirmPassword("");
        
        // Switch back to Login screen and pre-fill the username
        setMainTab("login");
        setLoginRole("student");
        setStudentLoginUsername(createdUser);
        setStudentLoginPassword("");
        
        // Show prominent success notification on the login screen
        setSuccessMessage(`🌸 Tebrikler! "${createdUser}" kaydınız başarıyla oluşturuldu. Lütfen şimdi şifrenizi girerek giriş yapınız.`);
        
        setTimeout(() => {
          studentPassInputRef.current?.focus();
        }, 400);
      } else {
        setErrorMessage(res.message);
      }
    } catch (err: any) {
      setErrorMessage("Kayıt işlemi tamamlanamadı: " + (err.message || "Hata"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-950 via-rose-900 to-rose-950 text-white flex flex-col justify-between relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Background Floral & Glow Accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-rose-600/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-rose-700/25 blur-3xl pointer-events-none" />

      {/* Top Simple Brand Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 pt-6 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-500 to-rose-700 p-0.5 shadow-lg shadow-rose-950/50 flex items-center justify-center text-2xl border border-rose-400/30">
            🌹
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-white flex items-center gap-2">
              GÜL BAHÇESİ
              <span className="text-[11px] font-semibold bg-rose-800/80 text-rose-200 border border-rose-700 px-2 py-0.5 rounded-full">
                Portal
              </span>
            </span>
            <p className="text-xs text-rose-200/80 font-medium">Çocuk Gelişimi & Kuran-ı Kerim Eğitimi</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-xs text-rose-200/80 font-medium">
          <span className="flex items-center gap-1 bg-rose-900/60 border border-rose-800/60 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Supabase Güvenli Veritabanı
          </span>
        </div>
      </header>

      {/* Main Authentication Container */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 py-6 flex-1 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side: Welcome Info & Features Overview (Hidden on tiny screens) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-center space-y-6 text-rose-100 pr-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-800/60 border border-rose-700/60 text-xs font-semibold text-rose-200 w-fit">
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>2026 - 2027 Eğitim Dönemi</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl xl:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Gül Bahçesi Ailesine <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-rose-100 to-amber-200 font-serif">
                  Hoş Geldiniz 🌹
                </span>
              </h1>
              <p className="text-sm text-rose-200/90 leading-relaxed">
                Öğretmenlerimizin zümre planlaması yaptığı, öğrencilerimizin ise tecvid oyunları ve etkinliklerle neşeyle öğrendiği ortak eğitim kapısı.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                <div className="p-2 rounded-lg bg-rose-500/20 text-rose-300">
                  <Flower2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Çocuk Gelişimi & Zümre</h4>
                  <p className="text-[11px] text-rose-200/70">Aylık gelişim basamakları ve öğretmen istişareleri</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300">
                  <BookOpenCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Kuran-ı Kerim & Tecvid</h4>
                  <p className="text-[11px] text-rose-200/70">Harf eşleştirme, sesli hikayeler ve hafızlık takip</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Canlı Öğrenci Analitikleri</h4>
                  <p className="text-[11px] text-rose-200/70">Öğretmen paneline anlık düşen tıklama ve mektup takibi</p>
                </div>
              </div>
            </div>

            {/* Privacy Promise */}
            <div className="p-3 rounded-xl bg-rose-900/60 border border-rose-800/80 text-[11px] text-rose-200/80 flex items-start gap-2">
              <Heart className="w-4 h-4 text-rose-400 shrink-0 mt-0.5 fill-rose-400/30" />
              <span>
                <strong>Okul Öncesi Güvenliği:</strong> Öğrenci kayıtlarında isim, telefon veya e-posta istenmez. Tamamen güvenli ve çocuk dostudur.
              </span>
            </div>
          </div>

          {/* Right Side: Auth Card with Dual Tabs (GİRİŞ YAP / KAYIT OL) */}
          <div className="lg:col-span-7 w-full max-w-md mx-auto">
            <div className="bg-white text-slate-800 rounded-3xl shadow-2xl shadow-rose-950/80 border border-rose-100 overflow-hidden relative">
              
              {/* Card Top Banner with Primary Switcher */}
              <div className="p-4 sm:p-5 bg-gradient-to-r from-rose-50 via-white to-rose-50 border-b border-rose-100">
                {/* Main 2-Tab Switcher: Giriş Yap | Kayıt Ol */}
                <div className="grid grid-cols-2 p-1 bg-rose-100/80 rounded-2xl border border-rose-200">
                  <button
                    id="btn-tab-main-login"
                    type="button"
                    onClick={() => {
                      setMainTab("login");
                      setErrorMessage("");
                      setSuccessMessage("");
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      mainTab === "login"
                        ? "bg-rose-800 text-white shadow-md shadow-rose-900/20 scale-[1.02]"
                        : "text-rose-900 hover:bg-rose-200/60"
                    }`}
                  >
                    <User className="w-4 h-4" />
                    <span>GİRİŞ YAP</span>
                  </button>

                  <button
                    id="btn-tab-main-register"
                    type="button"
                    onClick={() => {
                      setMainTab("register");
                      setErrorMessage("");
                      setSuccessMessage("");
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      mainTab === "register"
                        ? "bg-rose-800 text-white shadow-md shadow-rose-900/20 scale-[1.02]"
                        : "text-rose-900 hover:bg-rose-200/60"
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>KAYIT OL</span>
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-7">
                
                {/* Alerts / Error & Success Feedback */}
                <AnimatePresence mode="wait">
                  {errorMessage && (
                    <motion.div
                      key="error-alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
                      <div className="flex-1">{errorMessage}</div>
                    </motion.div>
                  )}

                  {successMessage && (
                    <motion.div
                      key="success-alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-4 p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 text-xs font-semibold flex items-start gap-2.5 shadow-sm"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5 animate-bounce" />
                      <div className="flex-1 leading-relaxed">{successMessage}</div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ======================================================== */}
                {/* 1. GİRİŞ YAP VIEW (Öğrenci Girişi & Öğretmen Girişi)     */}
                {/* ======================================================== */}
                {mainTab === "login" && (
                  <div>
                    {/* Role selector sub-tabs inside Login */}
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Giriş Türü:
                      </span>
                      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                        <button
                          type="button"
                          id="btn-login-sub-student"
                          onClick={() => {
                            setLoginRole("student");
                            setErrorMessage("");
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                            loginRole === "student"
                              ? "bg-white text-rose-800 shadow-xs"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          <span>🌸 Öğrenci</span>
                        </button>
                        <button
                          type="button"
                          id="btn-login-sub-teacher"
                          onClick={() => {
                            setLoginRole("teacher");
                            setErrorMessage("");
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                            loginRole === "teacher"
                              ? "bg-white text-rose-800 shadow-xs"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-rose-700" />
                          <span>Öğretmen</span>
                        </button>
                      </div>
                    </div>

                    {/* SUB-VIEW 1A: ÖĞRENCİ GİRİŞİ */}
                    {loginRole === "student" && (
                      <form onSubmit={handleStudentLoginSubmit} className="space-y-4">
                        <div className="p-3 bg-amber-50/90 border border-amber-200/80 rounded-2xl flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-xl shrink-0">
                            🌸
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-amber-950">Öğrenci Giriş Ekranı</h4>
                            <p className="text-[11px] text-amber-800">
                              Kayıt olduğun kullanıcı adı ve şifren ile bahçeye girebilirsin!
                            </p>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Öğrenci Kodu / Kullanıcı Adı
                          </label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                            <input
                              id="input-login-student-username"
                              type="text"
                              required
                              value={studentLoginUsername}
                              onChange={(e) => setStudentLoginUsername(e.target.value)}
                              placeholder="Örn: minik_lale veya ahmet12"
                              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-600 transition"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Şifreniz
                          </label>
                          <div className="relative">
                            <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                            <input
                              ref={studentPassInputRef}
                              id="input-login-student-password"
                              type={showStudentLoginPass ? "text" : "password"}
                              required
                              value={studentLoginPassword}
                              onChange={(e) => setStudentLoginPassword(e.target.value)}
                              placeholder="Şifrenizi giriniz"
                              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-600 transition"
                            />
                            <button
                              type="button"
                              onClick={() => setShowStudentLoginPass(!showStudentLoginPass)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                            >
                              {showStudentLoginPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <button
                          id="btn-submit-student-login"
                          type="submit"
                          disabled={loading}
                          className="w-full py-3 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white font-bold rounded-xl text-sm shadow-md shadow-rose-900/20 flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                        >
                          {loading ? (
                            <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              <span>Bahçeye Giriş Yap 🌸</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>

                        {/* Switch to Register callout */}
                        <div className="pt-2 text-center border-t border-slate-100">
                          <p className="text-xs text-slate-600">
                            Henüz kayıtlı değil misiniz?{" "}
                            <button
                              type="button"
                              id="link-go-to-register"
                              onClick={handleGoToRegister}
                              className="text-rose-800 hover:text-rose-950 font-bold underline cursor-pointer"
                            >
                              Hemen Buradan Kayıt Olun ✨
                            </button>
                          </p>
                        </div>
                      </form>
                    )}

                    {/* SUB-VIEW 1B: ÖĞRETMEN GİRİŞİ */}
                    {loginRole === "teacher" && (
                      <form onSubmit={handleTeacherSubmit} className="space-y-4">
                        <div className="p-3 bg-rose-50 border border-rose-200/80 rounded-2xl flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center text-rose-800 shrink-0">
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-rose-950">Öğretmen & Yönetici Portalı</h4>
                            <p className="text-[11px] text-rose-800">
                              Zümre notları, öğrenci tıklama analitiği ve gizli mektupları yönetin.
                            </p>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Yönetici Kullanıcı Adı
                          </label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                            <input
                              id="input-teacher-username"
                              type="text"
                              required
                              value={teacherUsername}
                              onChange={(e) => setTeacherUsername(e.target.value)}
                              placeholder="GÜL BAHÇESİ"
                              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-600 transition"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Öğretmen Şifresi
                          </label>
                          <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                            <input
                              id="input-teacher-password"
                              type={showTeacherPass ? "text" : "password"}
                              required
                              value={teacherPassword}
                              onChange={(e) => setTeacherPassword(e.target.value)}
                              placeholder="Şifrenizi giriniz"
                              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-600 transition"
                            />
                            <button
                              type="button"
                              onClick={() => setShowTeacherPass(!showTeacherPass)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                            >
                              {showTeacherPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        {/* Auto-fill shortcut for convenience */}
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>Varsayılan: <strong className="text-rose-900">GÜL BAHÇESİ</strong></span>
                          <button
                            type="button"
                            onClick={() => {
                              setTeacherUsername("GÜL BAHÇESİ");
                              setTeacherPassword("mervesarıhasan53");
                            }}
                            className="text-rose-700 hover:text-rose-950 font-semibold underline cursor-pointer"
                          >
                            Öğretmen Bilgilerini Doldur
                          </button>
                        </div>

                        <button
                          id="btn-submit-teacher-login"
                          type="submit"
                          disabled={loading}
                          className="w-full py-3 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white font-bold rounded-xl text-sm shadow-md shadow-rose-900/20 flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                        >
                          {loading ? (
                            <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              <span>Öğretmen Paneline Giriş Yap</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* ======================================================== */}
                {/* 2. KAYIT OL VIEW (Yeni Öğrenci Kaydı)                     */}
                {/* ======================================================== */}
                {mainTab === "register" && (
                  <form onSubmit={handleStudentRegisterSubmit} className="space-y-4">
                    <div className="p-3 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200/90 rounded-2xl flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center text-xl shrink-0 mt-0.5">
                        ✨
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-rose-950 flex items-center gap-1.5">
                          Yeni Öğrenci Kayıt Formu
                        </h4>
                        <p className="text-[11px] text-rose-800 leading-relaxed mt-0.5">
                          Kayıt olduktan sonra <strong>Giriş Ekranına yönlendirileceksiniz</strong> ve belirlediğiniz şifreyle giriş yapabilirsiniz.
                        </p>
                      </div>
                    </div>

                    {/* Username / Code input */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Öğrenci Kodu / Takma İsim
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                        <input
                          id="input-register-student-username"
                          type="text"
                          required
                          value={regUsername}
                          onChange={(e) => setRegUsername(e.target.value)}
                          placeholder="Örn: minik_lale veya gul_ogrenci"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-600 transition"
                        />
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1">İsim, telefon veya e-posta gerekmez.</p>
                    </div>

                    {/* Password input */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Şifre Belirle
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                          <input
                            id="input-register-student-password"
                            type={showRegPass ? "text" : "password"}
                            required
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            placeholder="Şifreniz"
                            className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-600 transition"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Şifre Tekrar
                        </label>
                        <div className="relative">
                          <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                          <input
                            id="input-register-confirm-password"
                            type={showRegPass ? "text" : "password"}
                            required
                            value={regConfirmPassword}
                            onChange={(e) => setRegConfirmPassword(e.target.value)}
                            placeholder="Şifre tekrarı"
                            className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-600 transition"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Flower Avatar Picker */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Çiçek Rozetini Seç 🌸
                      </label>
                      <div className="grid grid-cols-6 gap-2">
                        {AVATAR_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedAvatar(opt.id)}
                            className={`p-2.5 rounded-xl text-xl flex items-center justify-center transition border cursor-pointer ${
                              selectedAvatar === opt.id
                                ? "bg-rose-800 text-white border-rose-900 scale-110 shadow-md ring-2 ring-rose-400"
                                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-rose-50"
                            }`}
                            title={opt.label}
                          >
                            {opt.icon}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      id="btn-submit-register-and-redirect"
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white font-bold rounded-xl text-sm shadow-md shadow-rose-900/20 flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                    >
                      {loading ? (
                        <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Kaydı Tamamla & Girişe Yönlen 🌸</span>
                          <Sparkles className="w-4 h-4 text-amber-300" />
                        </>
                      )}
                    </button>

                    {/* Switch to Login Link */}
                    <div className="pt-2 text-center border-t border-slate-100">
                      <p className="text-xs text-slate-600">
                        Zaten bir hesabınız var mı?{" "}
                        <button
                          type="button"
                          id="link-go-to-login"
                          onClick={() => handleGoToLogin("student")}
                          className="text-rose-800 hover:text-rose-950 font-bold underline cursor-pointer"
                        >
                          Giriş Ekranına Dön 🌸
                        </button>
                      </p>
                    </div>
                  </form>
                )}

              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Simple Footer */}
      <footer className="relative z-10 w-full text-center py-4 text-xs text-rose-300/70 border-t border-rose-900/50">
        <p>© 2026 Gül Bahçesi Çocuk Gelişimi & Kuran-ı Kerim Eğitim Portalı</p>
      </footer>
    </div>
  );
};
