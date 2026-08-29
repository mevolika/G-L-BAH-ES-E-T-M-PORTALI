import React, { useState, useEffect } from "react";
import { 
  BarChart3, 
  Users, 
  MessageSquare, 
  Database, 
  CheckCircle, 
  Send, 
  PlusCircle, 
  Clock, 
  Search, 
  Copy, 
  Check, 
  Activity, 
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Award
} from "lucide-react";
import confetti from "canvas-confetti";
import { 
  getStudentActivityLogs, 
  getTeacherMessages, 
  replyToStudentMessage, 
  addHomework, 
  getHomeworks 
} from "../../lib/portalService";
import { SUPABASE_SQL_SCHEMA, SUPABASE_URL } from "../../lib/supabase";
import { StudentActivityLog, StudentMessage, HomeworkItem } from "../../types";

export const AdminAnalyticsView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<"logs" | "messages" | "homeworks" | "database">("logs");
  
  // Activity logs state
  const [logs, setLogs] = useState<StudentActivityLog[]>([]);
  const [logSearch, setLogSearch] = useState("");
  const [loadingLogs, setLoadingLogs] = useState(false);

  // Messages state
  const [messages, setMessages] = useState<StudentMessage[]>([]);
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  const [replyingId, setReplyingId] = useState<string | null>(null);

  // Homeworks state
  const [homeworks, setHomeworks] = useState<HomeworkItem[]>([]);
  const [newHwTitle, setNewHwTitle] = useState("");
  const [newHwDesc, setNewHwDesc] = useState("");
  const [newHwCategory, setNewHwCategory] = useState<"kuran" | "degerler" | "motor" | "oyun">("kuran");
  const [newHwDueDate, setNewHwDueDate] = useState("Cuma");
  const [newHwStars, setNewHwStars] = useState(5);
  const [hwNotice, setHwNotice] = useState<string | null>(null);

  // SQL Copy state
  const [copiedSql, setCopiedSql] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoadingLogs(true);
    try {
      const [logsData, msgsData, hwData] = await Promise.all([
        getStudentActivityLogs(),
        getTeacherMessages(),
        getHomeworks(),
      ]);
      setLogs(logsData);
      setMessages(msgsData);
      setHomeworks(hwData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingLogs(false);
    }
  };

  const handleReplySubmit = async (msgId: string) => {
    const replyText = replyInputs[msgId];
    if (!replyText) return;

    setReplyingId(msgId);
    try {
      const res = await replyToStudentMessage(msgId, replyText);
      if (res.success) {
        setMessages(prev => prev.map(m => m.id === msgId ? { ...m, teacher_reply: replyText, is_read: true } : m));
        setReplyInputs(prev => ({ ...prev, [msgId]: "" }));
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setReplyingId(null);
    }
  };

  const handleAddHomework = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHwTitle || !newHwDesc) return;

    const res = await addHomework({
      title: newHwTitle,
      description: newHwDesc,
      category: newHwCategory,
      age_group: "4-6 Yaş",
      due_date: newHwDueDate,
      stars: newHwStars,
      is_active: true,
    });

    if (res.success && res.item) {
      setHomeworks(prev => [res.item!, ...prev]);
      setNewHwTitle("");
      setNewHwDesc("");
      setHwNotice("Yeni ödev öğrencilere başarıyla eklendi! 🌹");
      setTimeout(() => setHwNotice(null), 3000);
      confetti({ particleCount: 40, spread: 60 });
    }
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  const filteredLogs = logs.filter(log => 
    log.student_username.toLowerCase().includes(logSearch.toLowerCase()) ||
    log.item_title.toLowerCase().includes(logSearch.toLowerCase()) ||
    log.category.toLowerCase().includes(logSearch.toLowerCase())
  );

  const uniqueStudents = Array.from(new Set(logs.map(l => l.student_username)));
  const unreadMessagesCount = messages.filter(m => !m.teacher_reply).length;

  return (
    <div id="admin-analytics-view" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-rose-950 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-rose-700/80 border border-rose-500/40 text-[11px] font-semibold text-rose-200">
                Öğretmen Yönetim & Analitik Merkezi
              </span>
              <span className="flex items-center gap-1 text-[11px] text-emerald-300 font-medium bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/40">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Supabase Canlı
              </span>
            </div>
            <h1 className="text-2xl font-bold font-serif text-rose-50">
              Gül Bahçesi Öğrenci Takip & Veritabanı Paneli
            </h1>
            <p className="text-xs text-rose-200/90 mt-1 max-w-xl">
              Öğrencilerin tıkladığı ders araçlarını, tamamlanan ödevleri ve gelen özel mektupları anlık olarak buradan takip edebilirsiniz.
            </p>
          </div>

          <button
            onClick={fetchData}
            className="self-start md:self-auto px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold flex items-center gap-2 border border-white/20 transition cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Verileri Yenile</span>
          </button>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
          <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-rose-200 text-xs mb-1">
              <span>Toplam Etkileşim</span>
              <Activity className="w-4 h-4 text-rose-300" />
            </div>
            <p className="text-2xl font-bold text-white">{logs.length}</p>
            <p className="text-[10px] text-rose-300">Tıklama ve görüntüleme</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-rose-200 text-xs mb-1">
              <span>Aktif Öğrenciler</span>
              <Users className="w-4 h-4 text-rose-300" />
            </div>
            <p className="text-2xl font-bold text-white">{uniqueStudents.length}</p>
            <p className="text-[10px] text-rose-300">Kayıtlı ve giriş yapan</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-rose-200 text-xs mb-1">
              <span>Gelen Mektuplar</span>
              <MessageSquare className="w-4 h-4 text-rose-300" />
            </div>
            <p className="text-2xl font-bold text-white">{messages.length}</p>
            <p className="text-[10px] text-amber-300 font-medium">
              {unreadMessagesCount > 0 ? `${unreadMessagesCount} cevap bekleyen` : "Hepsi cevaplandı"}
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-rose-200 text-xs mb-1">
              <span>Aktif Ödevler</span>
              <Award className="w-4 h-4 text-rose-300" />
            </div>
            <p className="text-2xl font-bold text-white">{homeworks.length}</p>
            <p className="text-[10px] text-rose-300">Yayınlanan görev</p>
          </div>
        </div>
      </div>

      {/* Sub navigation tabs */}
      <div className="flex flex-wrap gap-2 border-b border-rose-200 pb-3">
        <button
          onClick={() => setActiveSubTab("logs")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
            activeSubTab === "logs"
              ? "bg-rose-800 text-white shadow-md shadow-rose-900/20"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-rose-50"
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Canlı Öğrenci Tıklama Analitiği ({logs.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab("messages")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer relative ${
            activeSubTab === "messages"
              ? "bg-rose-800 text-white shadow-md shadow-rose-900/20"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-rose-50"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Öğrenci Mektup Kutusu</span>
          {unreadMessagesCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
              {unreadMessagesCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveSubTab("homeworks")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
            activeSubTab === "homeworks"
              ? "bg-rose-800 text-white shadow-md shadow-rose-900/20"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-rose-50"
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Ödev & Görev Yönetimi</span>
        </button>

        <button
          onClick={() => setActiveSubTab("database")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
            activeSubTab === "database"
              ? "bg-rose-800 text-white shadow-md shadow-rose-900/20"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-rose-50"
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Supabase SQL & Şema</span>
        </button>
      </div>

      {/* TAB 1: ACTIVITY LOGS */}
      {activeSubTab === "logs" && (
        <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-rose-950 font-serif">
                Canlı Öğrenci Etkinlik Akışı
              </h2>
              <p className="text-xs text-slate-500">
                Öğrencilerin sisteme girdiği andan itibaren hangi butona, oyuna ve ödeve tıkladığı anlık kaydedilir.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Öğrenci veya etkinlik ara..."
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40"
              />
            </div>
          </div>

          {loadingLogs ? (
            <div className="text-center py-12 text-rose-800">
              <div className="inline-block w-6 h-6 border-2 border-rose-800 border-t-transparent rounded-full animate-spin mb-2" />
              <p className="text-xs">Log kayıtları taranıyor...</p>
            </div>
          ) : filteredLogs.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              Arama kriterlerine uygun öğrenci aktivitesi bulunamadı.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-rose-100 bg-rose-50/50 text-rose-950 font-semibold">
                    <th className="py-3 px-3">Zaman</th>
                    <th className="py-3 px-3">Öğrenci Kodu</th>
                    <th className="py-3 px-3">Eylem Türü</th>
                    <th className="py-3 px-3">Etkinlik / Araç Başlığı</th>
                    <th className="py-3 px-3">Kategori</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-50">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-rose-50/30 transition">
                      <td className="py-3 px-3 text-slate-500 whitespace-nowrap">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {new Date(log.created_at).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-semibold text-rose-950">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-rose-100/70 text-rose-900">
                          🌸 {log.student_username}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full font-medium text-[10px] ${
                          log.action_type === "homework_done"
                            ? "bg-emerald-100 text-emerald-800"
                            : log.action_type === "game_played"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-blue-100 text-blue-800"
                        }`}>
                          {log.action_type === "homework_done" ? "Ödev Tamamlandı" : log.action_type === "game_played" ? "Oyun Oynandı" : "Tıklandı/Görüldü"}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-800 font-medium">
                        {log.item_title}
                      </td>
                      <td className="py-3 px-3 text-slate-500 capitalize">
                        {log.category}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MESSAGES INBOX */}
      {activeSubTab === "messages" && (
        <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-sm space-y-4">
          <div>
            <h2 className="text-lg font-bold text-rose-950 font-serif">
              💌 Öğrencilerden Gelen Gizli Mektuplar
            </h2>
            <p className="text-xs text-slate-500">
              Öğrencilerin yazdığı özel notlar sadece burada öğretmen tarafından okunabilir. Yanıt verdiğinizde öğrenci belirlediği şifreyle cevabı görür.
            </p>
          </div>

          {messages.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              Henüz öğrencilerden gelen mektup yok.
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-5 rounded-2xl border transition ${
                    msg.teacher_reply
                      ? "bg-slate-50/70 border-slate-200"
                      : "bg-rose-50/60 border-rose-300 shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-rose-950 px-2.5 py-1 bg-white rounded-lg border border-rose-200">
                        Öğrenci: {msg.student_username}
                      </span>
                      <span className="text-slate-500">
                        Takip Kodu: <strong className="text-slate-700">{msg.message_code}</strong>
                      </span>
                    </div>
                    <span className="text-slate-400 text-[11px]">
                      {new Date(msg.created_at).toLocaleString("tr-TR")}
                    </span>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-rose-100 text-xs text-slate-800 mb-4 leading-relaxed">
                    <p className="font-semibold text-rose-900 mb-1">Mektup İçeriği:</p>
                    {msg.message_text}
                  </div>

                  {msg.teacher_reply ? (
                    <div className="bg-emerald-50/80 p-3 rounded-xl border border-emerald-200 text-xs text-emerald-900">
                      <p className="font-bold mb-1 flex items-center gap-1.5 text-emerald-800">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        Verdiğiniz Cevap ({msg.replied_at ? new Date(msg.replied_at).toLocaleDateString("tr-TR") : "Gönderildi"}):
                      </p>
                      <p>{msg.teacher_reply}</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        placeholder="Öğrencinize sevgi dolu bir cevap yazın..."
                        value={replyInputs[msg.id] || ""}
                        onChange={(e) => setReplyInputs(prev => ({ ...prev, [msg.id]: e.target.value }))}
                        className="w-full p-2.5 bg-white border border-rose-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40"
                      />
                      <button
                        onClick={() => handleReplySubmit(msg.id)}
                        disabled={replyingId === msg.id || !replyInputs[msg.id]}
                        className="px-4 py-2 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition disabled:opacity-50 cursor-pointer"
                      >
                        {replyingId === msg.id ? (
                          <span className="inline-block w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Cevabı Öğrenciye İlet 🌹</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: HOMEWORK MANAGEMENT */}
      {activeSubTab === "homeworks" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Form */}
          <div className="lg:col-span-1 bg-white rounded-3xl p-6 border border-rose-200 shadow-sm">
            <h2 className="text-lg font-bold text-rose-950 font-serif mb-1">
              Yeni Ödev / Görev Ekle
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Öğrencilerin portalında görüntülenecek yeni bir eğlenceli görev tanımlayın.
            </p>

            {hwNotice && (
              <div className="p-3 mb-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-medium">
                {hwNotice}
              </div>
            )}

            <form onSubmit={handleAddHomework} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1">
                  Ödev Başlığı
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: 🌸 Fatiha Suresi Okuma & Çiçek Boyama"
                  value={newHwTitle}
                  onChange={(e) => setNewHwTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1">
                  Açıklama & Talimatlar
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Öğrencinin yapacağı adımları basitçe açıklayın..."
                  value={newHwDesc}
                  onChange={(e) => setNewHwDesc(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-rose-900 mb-1">
                    Kategori
                  </label>
                  <select
                    value={newHwCategory}
                    onChange={(e: any) => setNewHwCategory(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="kuran">Kur'an-ı Kerim</option>
                    <option value="degerler">Değerler Eğitimi</option>
                    <option value="motor">Gelişim & El Becerisi</option>
                    <option value="oyun">Oyun & Etkinlik</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-rose-900 mb-1">
                    Teslim / Gün
                  </label>
                  <input
                    type="text"
                    value={newHwDueDate}
                    onChange={(e) => setNewHwDueDate(e.target.value)}
                    placeholder="Cuma"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-900 mb-1">
                  Kazanılacak Yıldız Ödülü
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={newHwStars}
                  onChange={(e) => setNewHwStars(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-900 hover:to-rose-800 text-white rounded-xl text-xs font-semibold shadow-md shadow-rose-900/20 transition cursor-pointer"
              >
                Ödevi Yayınla 🌸
              </button>
            </form>
          </div>

          {/* List of current homeworks */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-base font-bold text-rose-950 font-serif">
              Yayınlanan Ödevler Listesi ({homeworks.length})
            </h3>
            <div className="space-y-3">
              {homeworks.map((hw) => (
                <div key={hw.id} className="p-4 rounded-2xl bg-white border border-rose-200 shadow-sm flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[10px] font-semibold">
                        {hw.due_date}
                      </span>
                      <span className="text-[10px] text-amber-600 font-bold">
                        ⭐ {hw.stars} Yıldız
                      </span>
                    </div>
                    <h4 className="font-bold text-rose-950 text-sm">{hw.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">{hw.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SUPABASE DATABASE STATUS & SQL */}
      {activeSubTab === "database" && (
        <div className="bg-white rounded-3xl p-6 border border-rose-200 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-rose-50/70 border border-rose-200 rounded-2xl">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rose-700" />
                <h3 className="font-bold text-rose-950 text-sm">Supabase Bağlantı Bilgisi</h3>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Proje URL: <code className="text-rose-800 font-mono">{SUPABASE_URL}</code>
              </p>
            </div>
            <button
              onClick={handleCopySql}
              className="px-4 py-2 bg-rose-800 hover:bg-rose-900 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              {copiedSql ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Kopyalandı!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Tüm SQL Kodunu Kopyala</span>
                </>
              )}
            </button>
          </div>

          <div>
            <h4 className="font-bold text-rose-950 text-sm mb-2">
              Supabase SQL Editor İçin Hazır Tablo & RLS Şeması:
            </h4>
            <p className="text-xs text-slate-500 mb-3">
              Aşağıdaki SQL betiğini Supabase panelinizdeki SQL Editor sekmesine yapıştırıp "RUN" butonuna basarak tüm tabloları ve güvenlik politikalarını tek seferde kurabilirsiniz.
            </p>
            <pre className="p-4 bg-slate-900 text-rose-100 rounded-2xl text-xs font-mono overflow-x-auto max-h-96 leading-relaxed border border-slate-800">
              {SUPABASE_SQL_SCHEMA}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
