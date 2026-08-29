import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, 
  User, 
  Sparkles, 
  KeyRound, 
  ArrowRight, 
  ShieldCheck, 
  X, 
  Heart,
  Flower2,
  Smile,
  AlertCircle
} from "lucide-react";
import confetti from "canvas-confetti";
import { loginTeacher, loginStudent, registerStudent } from "../../lib/portalService";
import { StudentUser } from "../../types";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (role: "teacher" | "student", user: any) => void;
  initialMode?: "teacher" | "student_login" | "student_register";
}

const AVATAR_OPTIONS: Array<{ id: "rose" | "tulip" | "daisy" | "violet" | "sunflower" | "star"; label: string; icon: string }> = [
  { id: "rose", label: "Kırmızı Gül", icon: "🌹" },
  { id: "tulip", label: "Tatlı Lale", icon: "🌷" },
  { id: "daisy", label: "Neşeli Papatya", icon: "🌼" },
  { id: "violet", label: "Menekşe", icon: "🌸" },
  { id: "sunflower", label: "Günebakan", icon: "🌻" },
  { id: "star", label: "Yıldız", icon: "⭐" },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  initialMode = "teacher",
}) => {
  const [tab, setTab] = useState<"teacher" | "student_login" | "student_register">(initialMode);
  
  // Teacher form
  const [teacherUsername, setTeacherUsername] = useState("GÜL BAHÇESİ");
  const [teacherPassword, setTeacherPassword] = useState("");
  
  // Student form
  const [studentUsername, setStudentUsername] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState<"rose" | "tulip" | "daisy" | "violet" | "sunflower" | "star">("rose");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  if (!isOpen) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#881337", "#be123c", "#f43f5e", "#fda4af", "#fbbf24"],
    });
  };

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
          onClose();
        }, 800);
      } else {
        setErrorMessage(res.message);
      }
    } catch (err: any) {
      setErrorMessage("Bir hata oluştu: " + (err.message || "Giriş yapılamadı"));
    } finally {
      setLoading(false);
    }
  };

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const res = await loginStudent(studentUsername, studentPassword);
      if (res.success && res.user) {
        setSuccessMessage(res.message);
        triggerConfetti();
        setTimeout(() => {
          onLoginSuccess("student", res.user);
          onClose();
        }, 800);
      } else {
        setErrorMessage(res.message);
      }
    } catch (err: any) {
      setErrorMessage("Giriş yapılamadı: " + (err.message || "Hata"));
    } finally {
      setLoading(false);
    }
  };

  const handleStudentRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const res = await registerStudent(studentUsername, studentPassword, selectedAvatar);
      if (res.success) {
        triggerConfetti();
        const registeredName = studentUsername.trim().toLowerCase();
        setStudentPassword("");
        setTab("student_login");
        setStudentUsername(registeredName);
        setSuccessMessage(`🌸 Tebrikler! "${registeredName}" kaydınız başarıyla oluşturuldu. Şimdi belirlediğiniz şifrenizle giriş yapınız.`);
      } else {
        setErrorMessage(res.message);
      }
    } catch (err: any) {
      setErrorMessage("Kayıt oluşturulamadı: " + (err.message || "Hata"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-md bg-gradient-to-b from-white via-rose-50/40 to-rose-100/30 rounded-3xl shadow-2xl border border-rose-200/80 overflow-hidden"
      >
        {/* Decorative Top Rose Ribbon */}
        <div className="h-3 bg-gradient-to-r from-rose-700 via-rose-800 to-rose-900" />

        {/* Close Button */}
        <button
          id="btn-close-auth-modal"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-rose-700 hover:text-rose-900 hover:bg-rose-100/80 transition-colors"
          aria-label="Kapat"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          {/* Header Title */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-800 to-rose-600 text-white shadow-lg shadow-rose-900/20 mb-3">
              <Flower2 className="w-8 h-8 animate-pulse text-rose-100" />
            </div>
            <h2 className="text-2xl font-bold text-rose-950 font-serif">
              Gül Bahçesi Portal
            </h2>
            <p className="text-sm text-rose-700 font-medium mt-1">
              Öğretmen & Öğrenci Güvenli Giriş Kapısı 🌹
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-rose-100/70 rounded-2xl mb-6 border border-rose-200/60">
            <button
              id="tab-teacher-login"
              type="button"
              onClick={() => { setTab("teacher"); setErrorMessage(""); setSuccessMessage(""); }}
              className={`py-2 px-2 text-xs font-semibold rounded-xl transition-all flex flex-col items-center gap-1 ${
                tab === "teacher"
                  ? "bg-rose-800 text-white shadow-md shadow-rose-900/20"
                  : "text-rose-800 hover:bg-rose-200/50"
              }`}
            >
              <span>👩‍🏫 Öğretmen</span>
              <span className="text-[10px] opacity-80">Yönetici</span>
            </button>

            <button
              id="tab-student-login"
              type="button"
              onClick={() => { setTab("student_login"); setErrorMessage(""); setSuccessMessage(""); }}
              className={`py-2 px-2 text-xs font-semibold rounded-xl transition-all flex flex-col items-center gap-1 ${
                tab === "student_login"
                  ? "bg-rose-800 text-white shadow-md shadow-rose-900/20"
                  : "text-rose-800 hover:bg-rose-200/50"
              }`}
            >
              <span>🌸 Öğrenci</span>
              <span className="text-[10px] opacity-80">Giriş Yap</span>
            </button>

            <button
              id="tab-student-register"
              type="button"
              onClick={() => { setTab("student_register"); setErrorMessage(""); setSuccessMessage(""); }}
              className={`py-2 px-2 text-xs font-semibold rounded-xl transition-all flex flex-col items-center gap-1 ${
                tab === "student_register"
                  ? "bg-rose-800 text-white shadow-md shadow-rose-900/20"
                  : "text-rose-800 hover:bg-rose-200/50"
              }`}
            >
              <span>✨ Yeni Kayıt</span>
              <span className="text-[10px] opacity-80">Öğrenci Ol</span>
            </button>
          </div>

          {/* Feedback messages */}
          <AnimatePresence>
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-medium flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </motion.div>
            )}
            {successMessage && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-medium flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{successMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* TAB 1: TEACHER / ADMIN LOGIN */}
          {tab === "teacher" && (
            <form onSubmit={handleTeacherSubmit} className="space-y-4">
              <div className="p-3 bg-rose-50/80 border border-rose-200/70 rounded-xl text-xs text-rose-900 leading-relaxed">
                <p className="font-semibold flex items-center gap-1.5 text-rose-800 mb-1">
                  <ShieldCheck className="w-4 h-4 text-rose-700" />
                  Yönetici & Öğretmen Portalı
                </p>
                Giriş yaparak öğrenci tıklama/analitik raporlarını, gelen özel mesajları ve zümre içeriklerini yönetebilirsiniz.
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1.5">
                  Kullanıcı Adı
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
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-rose-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40 focus:border-rose-700 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1.5">
                  Öğretmen Şifresi
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                  <input
                    id="input-teacher-password"
                    type="password"
                    required
                    value={teacherPassword}
                    onChange={(e) => setTeacherPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-rose-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40 focus:border-rose-700 transition"
                  />
                </div>
              </div>

              <button
                id="btn-teacher-login-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white font-semibold rounded-xl text-sm shadow-md shadow-rose-900/20 flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-70 cursor-pointer"
              >
                {loading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Öğretmen Paneline Giriş</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* TAB 2: STUDENT LOGIN */}
          {tab === "student_login" && (
            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div className="p-3 bg-amber-50/80 border border-amber-200/70 rounded-xl text-xs text-amber-900 leading-relaxed">
                <p className="font-semibold flex items-center gap-1.5 text-amber-800 mb-1">
                  <Smile className="w-4 h-4 text-amber-700" />
                  Gül Bahçesi Küçük Öğrenci Girişi
                </p>
                Sadece öğretmeninizin veya sizin belirlediğiniz kullanıcı adını ve şifreyi giriniz.
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1.5">
                  Öğrenci Kodu / Adı
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                  <input
                    id="input-student-username"
                    type="text"
                    required
                    value={studentUsername}
                    onChange={(e) => setStudentUsername(e.target.value)}
                    placeholder="Örn: ayse_gul veya ali123"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-rose-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40 focus:border-rose-700 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1.5">
                  Şifreniz
                </label>
                <div className="relative">
                  <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                  <input
                    id="input-student-password"
                    type="password"
                    required
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-rose-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40 focus:border-rose-700 transition"
                  />
                </div>
              </div>

              <button
                id="btn-student-login-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white font-semibold rounded-xl text-sm shadow-md shadow-rose-900/20 flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-70 cursor-pointer"
              >
                {loading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Bahçeye Gir & Oyna 🌸</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* TAB 3: STUDENT REGISTRATION (NO PERSONAL INFO!) */}
          {tab === "student_register" && (
            <form onSubmit={handleStudentRegister} className="space-y-4">
              <div className="p-3 bg-rose-50 border border-rose-200/80 rounded-xl text-xs text-rose-900 leading-relaxed">
                <p className="font-semibold flex items-center gap-1.5 text-rose-800 mb-1">
                  <Heart className="w-4 h-4 text-rose-600 fill-rose-600" />
                  Kişisel Bilgi İstemeyen Güvenli Kayıt
                </p>
                Okul öncesi çocuklarımızın mahremiyeti için isim, soyisim, telefon veya e-posta istenmez. Sadece sevimli bir takma kod belirleyin!
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1.5">
                  Öğrenci Kodu / Takma İsim
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                  <input
                    id="input-register-username"
                    type="text"
                    required
                    value={studentUsername}
                    onChange={(e) => setStudentUsername(e.target.value)}
                    placeholder="Örn: minik_lale veya gul_ogrenci"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-rose-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40 focus:border-rose-700 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1.5">
                  Şifre Belirle
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                  <input
                    id="input-register-password"
                    type="password"
                    required
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    placeholder="Hatırlayabileceğin bir şifre"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-rose-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40 focus:border-rose-700 transition"
                  />
                </div>
              </div>

              {/* Avatar Selection */}
              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1.5">
                  Çiçek Rozetini Seç 🌸
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {AVATAR_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedAvatar(opt.id)}
                      className={`p-2 rounded-xl text-xl flex items-center justify-center transition border ${
                        selectedAvatar === opt.id
                          ? "bg-rose-800 text-white border-rose-900 scale-110 shadow-md ring-2 ring-rose-400"
                          : "bg-white text-slate-800 border-rose-200 hover:bg-rose-100/60"
                      }`}
                      title={opt.label}
                    >
                      {opt.icon}
                    </button>
                  ))}
                </div>
              </div>

              <button
                id="btn-register-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white font-semibold rounded-xl text-sm shadow-md shadow-rose-900/20 flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-70 cursor-pointer"
              >
                {loading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Kaydı Tamamla & Rozeti Al ✨</span>
                    <Sparkles className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Quick Teacher Credentials Helper */}
          <div className="mt-6 pt-4 border-t border-rose-200/60 flex items-center justify-between text-[11px] text-rose-800/80">
            <span>Yönetici Kullanıcı Adı: <strong className="text-rose-950">GÜL BAHÇESİ</strong></span>
            <button
              type="button"
              onClick={() => {
                setTab("teacher");
                setTeacherUsername("GÜL BAHÇESİ");
                setTeacherPassword("mervesarıhasan53");
              }}
              className="text-rose-800 hover:text-rose-950 underline font-medium cursor-pointer"
            >
              Bilgileri Doldur
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
