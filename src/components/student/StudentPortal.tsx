import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Gamepad2, 
  BookOpen, 
  CheckCircle2, 
  Send, 
  Sparkles, 
  Star, 
  Volume2, 
  Palette, 
  Lock, 
  MessageSquareHeart, 
  RefreshCw,
  Heart,
  Award,
  Flower2,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";
import { 
  getHomeworks, 
  completeHomework, 
  getCompletedHomeworkIds, 
  sendStudentMessage, 
  getStudentMessages, 
  logStudentActivity,
  INITIAL_TOOLS
} from "../../lib/portalService";
import { StudentUser, HomeworkItem, StudentMessage } from "../../types";

interface StudentPortalProps {
  currentUser: StudentUser;
  onLogout: () => void;
  onOpenTeacherLogin?: () => void;
}

const AVATAR_ICONS: Record<string, string> = {
  rose: "🌹",
  tulip: "🌷",
  daisy: "🌼",
  violet: "🌸",
  sunflower: "🌻",
  star: "⭐",
};

export const StudentPortal: React.FC<StudentPortalProps> = ({ currentUser, onLogout }) => {
  const [activeTab, setActiveTab] = useState<"games" | "homework" | "stories" | "messages">("games");
  
  // Homeworks state
  const [homeworks, setHomeworks] = useState<HomeworkItem[]>([]);
  const [completedHwIds, setCompletedHwIds] = useState<string[]>([]);
  const [loadingHw, setLoadingHw] = useState(false);

  // Messaging state
  const [messageText, setMessageText] = useState("");
  const [messageCode, setMessageCode] = useState("");
  const [sendLoading, setSendLoading] = useState(false);
  const [msgNotice, setMsgNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [myMessages, setMyMessages] = useState<StudentMessage[]>([]);
  const [queryCode, setQueryCode] = useState("");

  // Letter memory game state
  const [gameCards, setGameCards] = useState<Array<{ id: number; letter: string; icon: string; flipped: boolean; matched: boolean }>>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  // Active coloring tool
  const [selectedColor, setSelectedColor] = useState("#be123c");

  // Load homeworks and messages
  useEffect(() => {
    loadHomeworkData();
    loadMyMessages();
    initMemoryGame();
    // Log student visit
    logStudentActivity(currentUser.username, "view", "student_portal", "Öğrenci Portalı Ana Sayfasını Açtı 🌸", "portal");
  }, [currentUser.username]);

  const loadHomeworkData = async () => {
    setLoadingHw(true);
    try {
      const hwList = await getHomeworks();
      const completed = await getCompletedHomeworkIds(currentUser.username);
      setHomeworks(hwList);
      setCompletedHwIds(completed);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingHw(false);
    }
  };

  const loadMyMessages = async (code?: string) => {
    try {
      const msgs = await getStudentMessages(currentUser.username, code);
      setMyMessages(msgs);
    } catch (e) {
      console.error(e);
    }
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#881337", "#f43f5e", "#fbbf24", "#34d399", "#60a5fa"],
    });
  };

  // Handle Memory Game
  const initMemoryGame = () => {
    const pairs = [
      { letter: "ا", icon: "🌱" },
      { letter: "ب", icon: "🌹" },
      { letter: "ت", icon: "🌷" },
      { letter: "ث", icon: "🌻" },
    ];
    const cards = [...pairs, ...pairs]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({
        id: index,
        letter: item.letter,
        icon: item.icon,
        flipped: false,
        matched: false,
      }));
    setGameCards(cards);
    setSelectedCards([]);
  };

  const handleCardClick = (id: number) => {
    if (selectedCards.length === 2) return;
    const card = gameCards.find(c => c.id === id);
    if (!card || card.flipped || card.matched) return;

    const newCards = gameCards.map(c => c.id === id ? { ...c, flipped: true } : c);
    setGameCards(newCards);

    const newSelected = [...selectedCards, id];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      const card1 = newCards.find(c => c.id === newSelected[0])!;
      const card2 = newCards.find(c => c.id === newSelected[1])!;

      if (card1.letter === card2.letter) {
        // Matched!
        setTimeout(() => {
          setGameCards(prev => prev.map(c => 
            c.id === card1.id || c.id === card2.id ? { ...c, matched: true } : c
          ));
          setSelectedCards([]);
          setScore(s => s + 10);
          triggerCelebration();
          logStudentActivity(
            currentUser.username, 
            "game_played", 
            "memory-match", 
            `Harf Eşleştirdi: ${card1.letter} 🌹`, 
            "oyun"
          );
        }, 500);
      } else {
        // Not matched
        setTimeout(() => {
          setGameCards(prev => prev.map(c => 
            c.id === card1.id || c.id === card2.id ? { ...c, flipped: false } : c
          ));
          setSelectedCards([]);
        }, 900);
      }
    }
  };

  // Complete Homework Handler
  const handleCompleteHomework = async (hw: HomeworkItem) => {
    if (completedHwIds.includes(hw.id)) return;
    await completeHomework(currentUser.username, hw.id, hw.title);
    setCompletedHwIds(prev => [...prev, hw.id]);
    triggerCelebration();
  };

  // Send Message Handler
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsgNotice(null);
    setSendLoading(true);

    try {
      const res = await sendStudentMessage(currentUser.username, messageCode, messageText);
      if (res.success) {
        setMsgNotice({ type: "success", text: res.message });
        setMessageText("");
        triggerCelebration();
        loadMyMessages();
      } else {
        setMsgNotice({ type: "error", text: res.message });
      }
    } catch (e: any) {
      setMsgNotice({ type: "error", text: e.message || "Mesaj iletilemedi" });
    } finally {
      setSendLoading(false);
    }
  };

  return (
    <div id="student-portal-root" className="min-h-screen bg-gradient-to-b from-rose-50 via-rose-100/40 to-rose-200/50 pb-16">
      {/* Top Playful Bar for Kids */}
      <header className="bg-gradient-to-r from-rose-900 via-rose-800 to-rose-950 text-white shadow-lg shadow-rose-950/20 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-2xl shadow-inner">
              {AVATAR_ICONS[currentUser.avatar] || "🌹"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg text-rose-50">
                  {currentUser.username}
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-rose-700/80 border border-rose-500/40 text-[11px] font-medium text-rose-200">
                  Gül Bahçesi Öğrencisi
                </span>
              </div>
              <p className="text-xs text-rose-200/80">
                Bugün Gül Bahçesi'nde harika şeyler öğreneceksin! 🌸
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Stars counter */}
            <div className="flex items-center gap-1.5 bg-amber-400/20 border border-amber-300/40 px-3 py-1.5 rounded-xl text-amber-200 text-xs font-bold shadow-inner">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 animate-bounce" />
              <span>{10 + completedHwIds.length * 5 + score} Yıldız Puanı</span>
            </div>

            <button
              id="btn-student-logout"
              onClick={onLogout}
              className="px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-rose-100 rounded-xl border border-white/15 transition cursor-pointer"
            >
              Çıkış Yap
            </button>
          </div>
        </div>
      </header>

      {/* Main Student Hub Container */}
      <main className="max-w-6xl mx-auto px-4 pt-6">
        {/* Navigation Tabs - Preschool playful styling */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <button
            id="tab-student-games"
            onClick={() => {
              setActiveTab("games");
              logStudentActivity(currentUser.username, "click", "tab_games", "Oyunlar Sekmesini Açtı 🎮", "oyun");
            }}
            className={`p-4 rounded-2xl border transition-all flex items-center gap-3 text-left cursor-pointer ${
              activeTab === "games"
                ? "bg-rose-800 text-white border-rose-900 shadow-lg shadow-rose-900/20 scale-[1.02]"
                : "bg-white text-rose-950 border-rose-200 hover:bg-rose-50"
            }`}
          >
            <div className={`p-2.5 rounded-xl ${activeTab === "games" ? "bg-white/20 text-white" : "bg-rose-100 text-rose-800"}`}>
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-sm">Oyunlar & Harfler</p>
              <p className={`text-xs ${activeTab === "games" ? "text-rose-200" : "text-rose-600"}`}>Eğlen & Keşfet</p>
            </div>
          </button>

          <button
            id="tab-student-homework"
            onClick={() => {
              setActiveTab("homework");
              logStudentActivity(currentUser.username, "click", "tab_homework", "Ödevler Sekmesini Açtı 📝", "odev");
            }}
            className={`p-4 rounded-2xl border transition-all flex items-center gap-3 text-left cursor-pointer ${
              activeTab === "homework"
                ? "bg-rose-800 text-white border-rose-900 shadow-lg shadow-rose-900/20 scale-[1.02]"
                : "bg-white text-rose-950 border-rose-200 hover:bg-rose-50"
            }`}
          >
            <div className={`p-2.5 rounded-xl ${activeTab === "homework" ? "bg-white/20 text-white" : "bg-rose-100 text-rose-800"}`}>
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-sm">Ödev & Görevlerim</p>
              <p className={`text-xs ${activeTab === "homework" ? "text-rose-200" : "text-rose-600"}`}>
                {completedHwIds.length} / {homeworks.length} Tamamlandı
              </p>
            </div>
          </button>

          <button
            id="tab-student-stories"
            onClick={() => {
              setActiveTab("stories");
              logStudentActivity(currentUser.username, "click", "tab_stories", "Ders Araçları & Hikayeler Sekmesini Açtı 📚", "materyal");
            }}
            className={`p-4 rounded-2xl border transition-all flex items-center gap-3 text-left cursor-pointer ${
              activeTab === "stories"
                ? "bg-rose-800 text-white border-rose-900 shadow-lg shadow-rose-900/20 scale-[1.02]"
                : "bg-white text-rose-950 border-rose-200 hover:bg-rose-50"
            }`}
          >
            <div className={`p-2.5 rounded-xl ${activeTab === "stories" ? "bg-white/20 text-white" : "bg-rose-100 text-rose-800"}`}>
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-sm">Hikaye & Dersler</p>
              <p className={`text-xs ${activeTab === "stories" ? "text-rose-200" : "text-rose-600"}`}>Sesli & Resimli</p>
            </div>
          </button>

          <button
            id="tab-student-messages"
            onClick={() => {
              setActiveTab("messages");
              logStudentActivity(currentUser.username, "click", "tab_messages", "Öğretmenine Mektup Sekmesini Açtı 💌", "mesaj");
            }}
            className={`p-4 rounded-2xl border transition-all flex items-center gap-3 text-left cursor-pointer ${
              activeTab === "messages"
                ? "bg-rose-800 text-white border-rose-900 shadow-lg shadow-rose-900/20 scale-[1.02]"
                : "bg-white text-rose-950 border-rose-200 hover:bg-rose-50"
            }`}
          >
            <div className={`p-2.5 rounded-xl ${activeTab === "messages" ? "bg-white/20 text-white" : "bg-rose-100 text-rose-800"}`}>
              <MessageSquareHeart className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-sm">Öğretmenime Mektup</p>
              <p className={`text-xs ${activeTab === "messages" ? "text-rose-200" : "text-rose-600"}`}>Gizli & Özel 💌</p>
            </div>
          </button>
        </div>

        {/* TAB 1: INTERACTIVE GAMES */}
        {activeTab === "games" && (
          <div className="space-y-6">
            {/* Memory card game */}
            <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-rose-950 font-serif flex items-center gap-2">
                    <span>🌹 Gül Bahçesi Harf Eşleştirmece</span>
                  </h2>
                  <p className="text-xs text-rose-700 mt-0.5">
                    Kartlara tıkla, aynı Arapça harf çiçeğini bul ve puanları topla!
                  </p>
                </div>
                <button
                  onClick={initMemoryGame}
                  className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Yeniden Karıştır
                </button>
              </div>

              <div className="grid grid-cols-4 gap-3 max-w-lg mx-auto py-4">
                {gameCards.map((card) => (
                  <button
                    key={card.id}
                    onClick={() => handleCardClick(card.id)}
                    className={`h-24 rounded-2xl font-bold text-2xl flex flex-col items-center justify-center transition-all duration-300 transform border ${
                      card.matched
                        ? "bg-emerald-100 text-emerald-800 border-emerald-300 shadow-inner scale-95"
                        : card.flipped
                        ? "bg-rose-800 text-white border-rose-900 shadow-md scale-105"
                        : "bg-gradient-to-br from-rose-100 to-rose-200 text-rose-700 border-rose-300 hover:scale-105 shadow-sm"
                    }`}
                  >
                    {card.flipped || card.matched ? (
                      <>
                        <span className="text-3xl font-serif">{card.letter}</span>
                        <span className="text-xs">{card.icon}</span>
                      </>
                    ) : (
                      <span className="text-3xl">🌹</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick interactive coloring palette */}
            <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-md">
              <h3 className="text-lg font-bold text-rose-950 mb-3 flex items-center gap-2">
                <Palette className="w-5 h-5 text-rose-700" />
                <span>Neşeli Gül Boyama & Renk Seçici</span>
              </h3>
              <p className="text-xs text-slate-600 mb-4">
                Aşağıdaki renklerden birini seçerek Gül Bahçesi çiçeğini boyayabilirsin:
              </p>
              
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {[
                  { name: "Bordo Gül", hex: "#881337" },
                  { name: "Pembe Gül", hex: "#f43f5e" },
                  { name: "Güneş Sarısı", hex: "#fbbf24" },
                  { name: "Bahçe Yeşili", hex: "#10b981" },
                  { name: "Gökyüzü Mavisi", hex: "#3b82f6" },
                  { name: "Lavanta Moru", hex: "#8b5cf6" },
                ].map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => {
                      setSelectedColor(color.hex);
                      logStudentActivity(currentUser.username, "click", "color-select", `Renk Seçti: ${color.name}`, "boyama");
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition ${
                      selectedColor === color.hex ? "ring-2 ring-rose-600 scale-105 shadow-md" : "border-slate-200"
                    }`}
                    style={{ backgroundColor: color.hex + "15", color: color.hex }}
                  >
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: color.hex }} />
                    {color.name}
                  </button>
                ))}
              </div>

              {/* Big Interactive Rose Visual */}
              <div className="p-8 rounded-2xl bg-rose-50/50 border border-rose-100 flex flex-col items-center justify-center text-center">
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="w-32 h-32 rounded-full flex items-center justify-center text-6xl shadow-xl mb-3 cursor-pointer"
                  style={{ backgroundColor: selectedColor + "25", borderColor: selectedColor, borderWidth: 3 }}
                  onClick={() => {
                    triggerCelebration();
                    logStudentActivity(currentUser.username, "click", "rose-tap", "Boyalı Güle Dokundu 🌹", "etkinlik");
                  }}
                >
                  🌹
                </motion.div>
                <p className="text-sm font-semibold text-rose-950">
                  Gül Bahçesi Çiçeğin Canlandı! (Dokun ve Işıltıları Gör)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HOMEWORKS */}
        {activeTab === "homework" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-md mb-4">
              <h2 className="text-xl font-bold text-rose-950 font-serif mb-1">
                📝 Öğretmenimin Sevgi Dolu Ödevleri
              </h2>
              <p className="text-xs text-rose-700">
                Tamamladığın her ödev için yıldız puanı kazanacaksın ve öğretmenin bunu görebilecek! 🌟
              </p>
            </div>

            {loadingHw ? (
              <div className="text-center py-12 text-rose-800">
                <div className="inline-block w-6 h-6 border-2 border-rose-800 border-t-transparent rounded-full animate-spin mb-2" />
                <p className="text-xs">Ödevler yükleniyor...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {homeworks.map((hw) => {
                  const isDone = completedHwIds.includes(hw.id);
                  return (
                    <div
                      key={hw.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isDone
                          ? "bg-emerald-50/70 border-emerald-200 shadow-sm"
                          : "bg-white border-rose-200 shadow-md hover:border-rose-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-semibold">
                          {hw.due_date}
                        </span>
                        <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>+{hw.stars} Yıldız</span>
                        </div>
                      </div>

                      <h3 className="font-bold text-rose-950 text-base mb-1.5">
                        {hw.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        {hw.description}
                      </p>

                      <button
                        onClick={() => handleCompleteHomework(hw)}
                        disabled={isDone}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                          isDone
                            ? "bg-emerald-600 text-white cursor-default"
                            : "bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white shadow-md shadow-rose-900/20 active:scale-[0.99] cursor-pointer"
                        }`}
                      >
                        {isDone ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Ödev Tamamlandı! Tebrikler 🌸</span>
                          </>
                        ) : (
                          <>
                            <Award className="w-4 h-4 text-amber-300" />
                            <span>Yaptım & Öğretmenime Bildir ✨</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: STORIES & LESSON MATERIALS */}
        {activeTab === "stories" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-md">
              <h2 className="text-xl font-bold text-rose-950 font-serif mb-1">
                📚 Ders Araçları & Gül Bahçesi Hikayeleri
              </h2>
              <p className="text-xs text-rose-700">
                Öğretmeninin hazırladığı sesli hikayeleri dinle ve tecvid kartlarını incele.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INITIAL_TOOLS.map((tool) => (
                <div
                  key={tool.id}
                  className="bg-white p-5 rounded-2xl border border-rose-200 shadow-md hover:shadow-lg transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-semibold">
                        {tool.age_group}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {tool.views_count} kez incelendi
                      </span>
                    </div>
                    <h3 className="font-bold text-rose-950 text-base mb-1.5">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {tool.description}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      triggerCelebration();
                      logStudentActivity(
                        currentUser.username, 
                        "click", 
                        tool.id, 
                        `Materyal Açtı: ${tool.title}`, 
                        "materyal"
                      );
                    }}
                    className="w-full py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-rose-700" />
                    <span>Şimdi Başlat / İncele 🎧</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PRIVATE MESSAGING TO TEACHER */}
        {activeTab === "messages" && (
          <div className="space-y-6">
            {/* Compose Message Box */}
            <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center">
                  <MessageSquareHeart className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-rose-950 font-serif">
                    💌 Öğretmenime Gizli Mektup Gönder
                  </h2>
                  <p className="text-xs text-rose-700">
                    Öğretmenine aklına takılanları veya sevgilerini yazabilirsin. Bu mektubu yalnızca öğretmenin görür! 🌹
                  </p>
                </div>
              </div>

              {msgNotice && (
                <div
                  className={`p-3 rounded-xl text-xs font-medium mb-4 ${
                    msgNotice.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {msgNotice.text}
                </div>
              )}

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-rose-900 mb-1">
                    Öğretmenine Mektubun
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Öğretmenim, bugün tecvid harflerini çok sevdim..."
                    className="w-full p-3 bg-rose-50/40 border border-rose-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40 focus:border-rose-700 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-rose-900 mb-1">
                    Mektup Şifren / Takip Kodu (Öğretmenin cevabını okumak için belirle)
                  </label>
                  <input
                    type="text"
                    required
                    value={messageCode}
                    onChange={(e) => setMessageCode(e.target.value)}
                    placeholder="Örn: gul123 veya canimogretmenim"
                    className="w-full p-2.5 bg-rose-50/40 border border-rose-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40 focus:border-rose-700 transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sendLoading}
                  className="w-full py-3 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white font-semibold rounded-xl text-xs shadow-md shadow-rose-900/20 flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {sendLoading ? (
                    <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Öğretmenime Güvercinle Uçur 🕊️</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* View Replies Box */}
            <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-rose-950 font-serif">
                    🌸 Gönderdiğin Mektuplar ve Öğretmeninin Cevapları
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Öğretmenin sana cevap yazdığında burada sevinçle okuyabilirsin.
                  </p>
                </div>
                <button
                  onClick={() => loadMyMessages(queryCode)}
                  className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Yenile
                </button>
              </div>

              {myMessages.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  Henüz öğretmenine bir mektup göndermedin. Yukarıdaki kutudan hemen yazabilirsin! 🌹
                </div>
              ) : (
                <div className="space-y-3">
                  {myMessages.map((msg) => (
                    <div key={msg.id} className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                        <span className="font-semibold text-rose-800">Şifre: {msg.message_code}</span>
                        <span>{new Date(msg.created_at).toLocaleDateString("tr-TR")}</span>
                      </div>
                      
                      <div className="bg-white p-3 rounded-xl border border-rose-100 text-xs text-slate-800 mb-3">
                        <span className="font-semibold text-rose-950 block mb-1">Senin Mesajın:</span>
                        {msg.message_text}
                      </div>

                      {msg.teacher_reply ? (
                        <div className="bg-rose-100/80 p-3 rounded-xl border border-rose-300/80 text-xs text-rose-950">
                          <span className="font-bold text-rose-900 flex items-center gap-1.5 mb-1">
                            <Heart className="w-3.5 h-3.5 text-rose-700 fill-rose-700" />
                            Öğretmeninin Cevabı:
                          </span>
                          <p className="leading-relaxed">{msg.teacher_reply}</p>
                        </div>
                      ) : (
                        <div className="text-[11px] text-amber-700 bg-amber-50 p-2 rounded-xl border border-amber-200 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                          <span>Öğretmenin mektubunu okuyor, yakında cevaplayacak! 🌸</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
