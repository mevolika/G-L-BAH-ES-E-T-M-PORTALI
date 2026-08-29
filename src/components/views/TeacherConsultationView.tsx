import React, { useState } from "react";
import { 
  Sparkles, 
  Users, 
  MessageSquare, 
  HeartHandshake, 
  ThumbsUp, 
  Plus, 
  ShieldAlert, 
  PhoneCall, 
  BookOpen, 
  Send,
  UserCheck,
  Lightbulb,
  Paperclip,
  UploadCloud,
  FolderDown
} from "lucide-react";
import { ConsultationTopic, TeacherPost } from "../../types";
import { TeacherShareFeed } from "../common/TeacherShareFeed";

interface TeacherConsultationViewProps {
  consultations: ConsultationTopic[];
  teacherPosts?: TeacherPost[];
  onAddTeacherPost?: (post: TeacherPost) => void;
  onLikeTeacherPost?: (postId: string) => void;
  onAddTeacherPostComment?: (postId: string, comment: string, authorName?: string) => void;
  onDeleteTeacherPost?: (postId: string) => void;
  onOpenAiWithPrompt: (prompt: string) => void;
  onAddConsultation: (topic: ConsultationTopic) => void;
  onAddComment: (topicId: string, comment: string) => void;
  searchQuery: string;
}

export const TeacherConsultationView: React.FC<TeacherConsultationViewProps> = ({
  consultations,
  teacherPosts = [],
  onAddTeacherPost = () => {},
  onLikeTeacherPost = () => {},
  onAddTeacherPostComment = () => {},
  onDeleteTeacherPost = () => {},
  onOpenAiWithPrompt,
  onAddConsultation,
  onAddComment,
  searchQuery,
}) => {
  const [activeTab, setActiveTab] = useState<"board" | "management" | "parent" | "share">("board");
  const [selectedTopic, setSelectedTopic] = useState<ConsultationTopic>(consultations[0]);
  const [isAskingQuestion, setIsAskingQuestion] = useState(false);
  const [commentInput, setCommentInput] = useState("");

  // New Consultation Form State
  const [newTitle, setNewTitle] = useState("");
  const [newProblem, setNewProblem] = useState("");
  const [newCategory, setNewCategory] = useState<"sinif-yonetimi" | "veli-iletisimi" | "ozel-durumlar" | "motivasyon">("sinif-yonetimi");
  const [newTags, setNewTags] = useState("");

  const filteredConsultations = consultations.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.problem.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newProblem) return;

    const topic: ConsultationTopic = {
      id: `cons-${Date.now()}`,
      title: newTitle,
      author: "Gül Bahçesi Öğretmeni",
      role: "Zümre Üyesi",
      date: "Az önce",
      category: newCategory,
      problem: newProblem,
      expertAdvice: "Zümre başkanları ve yapay zeka tarafından inceleniyor...",
      peerComments: [],
      tags: newTags.split(",").map(t => t.trim()).filter(Boolean),
    };

    onAddConsultation(topic);
    setSelectedTopic(topic);
    setNewTitle("");
    setNewProblem("");
    setNewTags("");
    setIsAskingQuestion(false);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim() || !selectedTopic) return;

    onAddComment(selectedTopic.id, commentInput.trim());
    setCommentInput("");
  };

  return (
    <div className="space-y-6">
      
      {/* Top Blue-Rose Hero Banner */}
      <div className="bg-gradient-to-br from-blue-600 via-indigo-700 to-rose-700 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8 text-9xl pointer-events-none">
          👩‍🏫
        </div>
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-blue-100 border border-white/20">
            <span>👩‍🏫 Öğretmen İstişare & Mesleki Dayanışma Alanı</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Sınıf Yönetimi, Mesleki Sorunlar ve Veli İletişimi
          </h2>
          <p className="text-blue-100 text-sm leading-relaxed">
            Eğitimde karşılaşılan zorlukları birlikte aşalım. Zümre arkadaşlarınızla tecrübe paylaşın, uzman pedagojik ve yapay zeka analizleriyle sınıfınızda huzuru sağlayın.
          </p>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveTab("share")}
              className="px-4 py-2 bg-white hover:bg-blue-50 text-blue-800 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-blue-600" />
              <span>📎 Zümreyle Dosya & Doküman Paylaş</span>
            </button>
            <button
              onClick={() => onOpenAiWithPrompt("Sınıfta birbiriyle sürekli çatışan iki öğrencinin barışmasını ve empati kurmasını sağlayacak 'Barış Köşesi' yöntemi ve diyalog senaryosu yaz")}
              className="px-4 py-2 bg-blue-800/80 hover:bg-blue-900 text-white rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-blue-200" />
              <span>Vaka Analizi & Çözüm İste</span>
            </button>
            <button
              onClick={() => setIsAskingQuestion(!isAskingQuestion)}
              className="px-4 py-2 bg-blue-800/80 hover:bg-blue-900 text-white rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Yeni İstişare Başlığı Aç</span>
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
              ? "bg-blue-600 text-white shadow-xs"
              : "bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200"
          }`}
        >
          <Paperclip className="w-4 h-4" />
          <span>📎 Zümre Paylaşımları & Dosya Ekleme ({teacherPosts.filter(p => p.section === "ogretmen-istisare").length})</span>
        </button>

        <button
          onClick={() => setActiveTab("board")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "board"
              ? "bg-blue-600 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-800 border border-slate-200"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>İstişare & Paylaşım Panosu ({filteredConsultations.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("management")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "management"
              ? "bg-blue-600 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-800 border border-slate-200"
          }`}
        >
          <Lightbulb className="w-4 h-4" />
          <span>Sınıf Yönetimi & Pozitif Disiplin Kılavuzu</span>
        </button>

        <button
          onClick={() => setActiveTab("parent")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTab === "parent"
              ? "bg-blue-600 text-white shadow-xs"
              : "bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-800 border border-slate-200"
          }`}
        >
          <PhoneCall className="w-4 h-4" />
          <span>Veli İletişimi ve Görüşme Şablonları</span>
        </button>
      </div>

      {/* TAB 1: İstişare Panosu */}
      {activeTab === "board" && (
        <div className="space-y-6">
          
          {/* Ask Question Form */}
          {isAskingQuestion && (
            <form onSubmit={handleCreateTopic} className="bg-white p-6 rounded-3xl border border-blue-200 shadow-sm space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>Zümreye & Gül Bahçesi Öğretmenlerine Danış</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setIsAskingQuestion(false)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  ✕ Kapat
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">İstişare Konusu / Başlık</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Serbest etkinlik saatinde kural tanımayan öğrenciler için öneri"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                  >
                    <option value="sinif-yonetimi">Sınıf Yönetimi & Odaklanma</option>
                    <option value="veli-iletisimi">Veli İletişimi</option>
                    <option value="ozel-durumlar">Özel Pedagojik Durumlar</option>
                    <option value="motivasyon">Motivasyon & Ödüllendirme</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Etiketler (Virgülle ayırın)</label>
                  <input
                    type="text"
                    placeholder="Örn: 4 Yaş, Kural Eğitimi, Akran İletişimi"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Karşılaştığınız Vaka / Durum Detayı</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Sınıfınızda veya öğrencide gözlemlediğiniz durumu, denediğiniz yöntemleri ve ihtiyacınız olan desteği açıklayınız..."
                  value={newProblem}
                  onChange={(e) => setNewProblem(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAskingQuestion(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs"
                >
                  İstişareyi Paylaş
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left list of Topics */}
            <div className="space-y-3 lg:col-span-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Açık İstişare Başlıkları
              </span>
              <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
                {filteredConsultations.map((topic) => {
                  const isSelected = selectedTopic?.id === topic.id;
                  return (
                    <div
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-blue-50 border-blue-300 ring-2 ring-blue-400/20 shadow-xs"
                          : "bg-white border-slate-200 hover:border-blue-200"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-md">
                          {topic.role}
                        </span>
                        <span className="text-[11px] text-slate-400">{topic.date}</span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 line-clamp-1">{topic.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1">{topic.problem}</p>
                      
                      <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          {topic.peerComments.length} Yorum
                        </span>
                        <span>•</span>
                        <span>{topic.author}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Topic Details & Discussion */}
            <div className="lg:col-span-2">
              {selectedTopic && (
                <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs space-y-6">
                  
                  {/* Topic Header */}
                  <div className="border-b border-blue-100 pb-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                          {selectedTopic.category}
                        </span>
                        <span className="text-xs text-slate-400">• {selectedTopic.date}</span>
                      </div>

                      <button
                        onClick={() => onOpenAiWithPrompt(`"${selectedTopic.title}" başlıklı öğretmen istişare vakası için Gül Bahçesi pedagojik çerçevesinde detaylı çözüm adımları, sınıf içi oyun ve veli iletişim notu hazırla. Vaka: ${selectedTopic.problem}`)}
                        className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                        <span>Yapay Zeka Pedagojik Analizi</span>
                      </button>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      {selectedTopic.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Paylaşan: <strong>{selectedTopic.author}</strong> ({selectedTopic.role})
                    </p>
                  </div>

                  {/* Problem Description */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      🔍 Vaka Açıklaması:
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                      {selectedTopic.problem}
                    </p>
                  </div>

                  {/* AI Analysis / Expert Advice */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border border-rose-200/80 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900">
                      <Sparkles className="w-4 h-4 text-rose-600" />
                      <span>Gül Bahçesi Zümre Rehberliği & Pedagojik Çözüm</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                      {selectedTopic.aiAnalysis || selectedTopic.expertAdvice}
                    </p>
                  </div>

                  {/* Peer Comments */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                      <span>Meslektaş Yorumları & Deneyim Paylaşımları ({selectedTopic.peerComments.length})</span>
                    </h4>

                    <div className="space-y-2.5">
                      {selectedTopic.peerComments.map((com) => (
                        <div key={com.id} className="p-3.5 rounded-2xl bg-blue-50/40 border border-blue-100 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-800 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                              {com.author} ({com.role})
                            </span>
                            <span className="text-[11px] text-slate-400">{com.date}</span>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">{com.comment}</p>
                        </div>
                      ))}
                    </div>

                    {/* Post Comment Input */}
                    <form onSubmit={handlePostComment} className="flex gap-2 pt-2">
                      <input
                        type="text"
                        placeholder="Bu konudaki deneyim veya tavsiyenizi yazınız..."
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        className="flex-1 p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                      />
                      <button
                        type="submit"
                        disabled={!commentInput.trim()}
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-xs cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Yanıtla</span>
                      </button>
                    </form>
                  </div>

                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: Sınıf Yönetimi Rehberi */}
      {activeTab === "management" && (
        <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-100 pb-3">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Sınıf Yönetimi & Pozitif Disiplin Altın Kuralları
              </h3>
              <p className="text-xs text-slate-500">
                Bağırmadan, ceza vermeden ve sevgi dilini koruyarak sınıf içi uyum oluşturma metotları.
              </p>
            </div>

            <button
              onClick={() => onOpenAiWithPrompt("Okul öncesi sınıfta 'Bağırmadan Dikkat Toplama ve Pozitif Sınır Koyma' rehberi ile 5 pratik kural senaryosu hazırla")}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pozitif Kural Şablonu Al</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2.5">
              <span className="text-2xl">🤫</span>
              <h4 className="font-bold text-sm text-rose-900">1. Ses Seviyesi Şarkısı</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Öğretmen sesini yükseltmek yerine fısıltı tonuna geçer: <em>'Beni duyan burnuna dokunsun, beni duyan çiçeğe dönüşsün.'</em> Çocuklar merakla fısıltıya odaklanır.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2.5">
              <span className="text-2xl">⏳</span>
              <h4 className="font-bold text-sm text-amber-900">2. Geçiş Rutinleri & Kum Saati</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Bir etkinlikten diğerine geçerken aniden 'toplanın' demek yerine 3 dakika kala eğlenceli bir toplanma ilahisi veya kum saati başlatılır.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2.5">
              <span className="text-2xl">⭐</span>
              <h4 className="font-bold text-sm text-emerald-900">3. Görünmeyen İyilikleri Takdir</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Olumsuz davranışı büyüterek dikkat çekmek yerine, sakince sırasını bekleyen veya arkadaşına yardım eden çocuğu tüm sınıfa örnek göstererek ödüllendirin.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: Veli İletişimi */}
      {activeTab === "parent" && (
        <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-100 pb-3">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Veli İletişimi Kılavuzu & Şablon Mesajlar
              </h3>
              <p className="text-xs text-slate-500">
                Haftalık bültenler, birebir veli görüşmesi taktikleri ve hassas konularda nezaketli bilgilendirme dilleri.
              </p>
            </div>

            <button
              onClick={() => onOpenAiWithPrompt("Okul öncesi öğretmeni için velilere gönderilecek 'Ekran Süresi ve Evde Değerler Eğitimi' konulu nazik ve motive edici haftalık bülten metni yaz")}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Veli Bülteni Metni Üret</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-blue-700 uppercase">📱 WhatsApp Bilgilendirme Şablonu:</span>
              <p className="text-xs text-slate-700 italic bg-white p-3 rounded-xl border border-slate-100">
                "Kıymetli Gül Bahçesi Velimiz, bugün yavrularımızla 'Paylaşma ve Nezaket' çiçeğimizi büyüttük. Evde akşam sohbetinde çocuğunuza 'Bugün arkadaşına nasıl yardım ettin?' sorusunu yönlendirmenizi rica ederiz. Sevgi ve dualarımızla..."
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-rose-700 uppercase">🛡️ Hassas Durum Bildirimi (Sandviç Metodu):</span>
              <p className="text-xs text-slate-700 italic bg-white p-3 rounded-xl border border-slate-100">
                1. Önce öğrencinin güçlü ve sevilen yönünü övün.<br/>
                2. Ardından geliştirilmesi gereken davranışı ortak bir hedef gibi aktarın ('birlikte destek olalım').<br/>
                3. Sevgi ve inanç dolu bir cümleyle görüşmeyi tamamlayın.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Öğretmen Paylaşımları & Dosya Alanı */}
      {activeTab === "share" && (
        <TeacherShareFeed
          section="ogretmen-istisare"
          posts={teacherPosts}
          onAddPost={onAddTeacherPost}
          onLikePost={onLikeTeacherPost}
          onAddComment={onAddTeacherPostComment}
          onDeletePost={onDeleteTeacherPost}
          onOpenAiWithPrompt={onOpenAiWithPrompt}
          themeColor="blue"
        />
      )}

    </div>
  );
};
