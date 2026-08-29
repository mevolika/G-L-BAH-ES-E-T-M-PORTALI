import React, { useState, useRef } from "react";
import { 
  Plus, 
  UploadCloud, 
  FileText, 
  File, 
  FileCode, 
  Image as ImageIcon, 
  Music, 
  Archive, 
  Download, 
  Heart, 
  MessageSquare, 
  Share2, 
  Trash2, 
  CheckCircle2, 
  Sparkles, 
  Search, 
  Filter, 
  Paperclip, 
  X, 
  Pin,
  Send,
  ExternalLink,
  BookOpen,
  UserCheck,
  FolderDown
} from "lucide-react";
import { TeacherPost, TeacherSharedFile, TeacherPostCategory } from "../../types";

interface TeacherShareFeedProps {
  section: TeacherPostCategory;
  posts: TeacherPost[];
  onAddPost: (post: TeacherPost) => void;
  onLikePost: (postId: string) => void;
  onAddComment: (postId: string, commentText: string, authorName?: string) => void;
  onDeletePost?: (postId: string) => void;
  onOpenAiWithPrompt: (prompt: string) => void;
  title?: string;
  subtitle?: string;
  themeColor?: "rose" | "emerald" | "blue";
}

export const TeacherShareFeed: React.FC<TeacherShareFeedProps> = ({
  section,
  posts,
  onAddPost,
  onLikePost,
  onAddComment,
  onDeletePost,
  onOpenAiWithPrompt,
  title,
  subtitle,
  themeColor = "rose",
}) => {
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [onlyWithFiles, setOnlyWithFiles] = useState(false);
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  // Composer Form State
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [postCategoryTag, setPostCategoryTag] = useState("Ders Planı & Form");
  const [customCategoryTag, setCustomCategoryTag] = useState("");
  const [authorName, setAuthorName] = useState("Merve Öğretmen");
  const [authorRole, setAuthorRole] = useState("Zümre Öğretmeni");
  const [authorAvatarEmoji, setAuthorAvatarEmoji] = useState("🌸");
  const [attachedFiles, setAttachedFiles] = useState<TeacherSharedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Section specific details
  const getSectionTitle = () => {
    if (title) return title;
    switch (section) {
      case "cocuk-gelisimi":
        return "🌸 Çocuk Gelişimi Öğretmen Paylaşımları & Dosya Havuzu";
      case "kuran-kerim":
        return "📖 Kur'an-ı Kerim Öğretmen Paylaşımları & Tecvid Dosyaları";
      case "ogretmen-istisare":
        return "👩‍🏫 Öğretmen İstişare & Zümre Dosya Paylaşım Alanı";
      default:
        return "📁 Öğretmen Paylaşımları & Dosya Ekleme Alanı";
    }
  };

  const getSectionSubtitle = () => {
    if (subtitle) return subtitle;
    switch (section) {
      case "cocuk-gelisimi":
        return "Gelişim etkinlikleri, gözlem formları, duyusal atölye planları ve pedagojik dokümanları zümrenizle paylaşın.";
      case "kuran-kerim":
        return "Renkli tecvid şablonları, ses talimleri, hafızlık ezber çizelgeleri ve ders notlarını meslektaşlarınızla paylaşın.";
      case "ogretmen-istisare":
        return "Sınıf yönetimi yönergeleri, veli bültenleri, vaka raporları ve toplantı dokümanlarını istişareye açın.";
      default:
        return "Zümre öğretmenleri ile ders notu, ödev ve dosya paylaşım alanı.";
    }
  };

  // Color mappings
  const themeClasses = {
    rose: {
      primary: "bg-rose-600 hover:bg-rose-700 text-white",
      primaryLight: "bg-rose-50 text-rose-700 border-rose-200",
      accent: "text-rose-600",
      border: "border-rose-200",
      ring: "focus:ring-rose-500/20 focus:border-rose-400",
      badge: "bg-rose-100 text-rose-800",
      pinned: "bg-rose-50/70 border-rose-300",
    },
    emerald: {
      primary: "bg-emerald-600 hover:bg-emerald-700 text-white",
      primaryLight: "bg-emerald-50 text-emerald-800 border-emerald-200",
      accent: "text-emerald-600",
      border: "border-emerald-200",
      ring: "focus:ring-emerald-500/20 focus:border-emerald-400",
      badge: "bg-emerald-100 text-emerald-800",
      pinned: "bg-emerald-50/70 border-emerald-300",
    },
    blue: {
      primary: "bg-blue-600 hover:bg-blue-700 text-white",
      primaryLight: "bg-blue-50 text-blue-800 border-blue-200",
      accent: "text-blue-600",
      border: "border-blue-200",
      ring: "focus:ring-blue-500/20 focus:border-blue-400",
      badge: "bg-blue-100 text-blue-800",
      pinned: "bg-blue-50/70 border-blue-300",
    },
  }[themeColor];

  // Filtering
  const sectionPosts = posts.filter(p => p.section === section);
  
  // Collect all available tags in this section
  const availableTags = Array.from(new Set(sectionPosts.map(p => p.categoryTag))).filter(Boolean);

  const filteredPosts = sectionPosts.filter(p => {
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.files.some(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTag = selectedTag === "all" || p.categoryTag === selectedTag;
    const matchesFileCondition = !onlyWithFiles || p.files.length > 0;

    return matchesSearch && matchesTag && matchesFileCondition;
  });

  // Calculate totals
  const totalFilesCount = sectionPosts.reduce((acc, p) => acc + p.files.length, 0);

  // File Upload Handlers
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      processFiles(Array.from(e.dataTransfer.files));
    }
  };

  const processFiles = (files: File[]) => {
    files.forEach(file => {
      const extension = file.name.split(".").pop()?.toLowerCase() || "";
      let type: TeacherSharedFile["type"] = "document";

      if (["pdf"].includes(extension)) type = "pdf";
      else if (["doc", "docx", "odt", "rtf"].includes(extension)) type = "word";
      else if (["xls", "xlsx", "csv"].includes(extension)) type = "excel";
      else if (["ppt", "pptx"].includes(extension)) type = "powerpoint";
      else if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(extension)) type = "image";
      else if (["mp3", "wav", "m4a", "ogg", "aac"].includes(extension)) type = "audio";
      else if (["zip", "rar", "7z", "tar"].includes(extension)) type = "archive";

      const sizeStr = file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;

      const reader = new FileReader();
      reader.onload = () => {
        const newFile: TeacherSharedFile = {
          id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          name: file.name,
          size: sizeStr,
          type,
          dataUrl: reader.result as string,
          downloadCount: 0,
        };

        setAttachedFiles(prev => [...prev, newFile]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeAttachedFile = (fileId: string) => {
    setAttachedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postContent.trim()) return;

    const finalTag = customCategoryTag.trim() ? customCategoryTag.trim() : postCategoryTag;

    const newPost: TeacherPost = {
      id: `post-${Date.now()}`,
      section,
      authorName: authorName.trim() || "Öğretmen",
      authorRole: authorRole.trim() || "Zümre Üyesi",
      authorAvatarEmoji: authorAvatarEmoji || "🌸",
      title: postTitle.trim(),
      content: postContent.trim(),
      categoryTag: finalTag,
      createdAt: "Az önce",
      files: attachedFiles,
      likesCount: 0,
      likedByMe: false,
      comments: [],
      isPinned: false,
    };

    onAddPost(newPost);

    // Reset Form
    setPostTitle("");
    setPostContent("");
    setCustomCategoryTag("");
    setAttachedFiles([]);
    setIsComposerOpen(false);

    // Show Toast
    setSuccessToast("🌸 Paylaşımınız ve eklediğiniz dosyalar başarıyla zümreye eklendi!");
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const handleDownloadFile = (file: TeacherSharedFile) => {
    if (file.dataUrl) {
      const link = document.createElement("a");
      link.href = file.dataUrl;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Create a rich, printable styled dummy/educational document Blob for preseeded files
      const content = `=====================================================
🌸 GÜL BAHÇESİ ANAOKULU & İLKOKULU EĞİTİM PORTALI
Doküman: ${file.name}
Kategori: ${section}
Tarih: ${new Date().toLocaleDateString("tr-TR")}
=====================================================

Bu doküman Gül Bahçesi Öğretmen Zümresi tarafından paylaşılmıştır.
Dosya Türü: ${file.type.toUpperCase()}
Boyut: ${file.size}

Öğretmen Notları & Pedagojik Açıklamalar:
- Sınıf içi uygulamada öğrencilerin aktif katılımını sağlayınız.
- İhtiyaç duyduğunuzda yapay zeka asistanından ders planı uyarlaması talep edebilirsiniz.

Hayırlı ve bereketli dersler dileriz.
🌹 Gül Bahçesi Zümre Kurulu
=====================================================`;

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name.endsWith(".txt") ? file.name : `${file.name}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = commentInputs[postId]?.trim();
    if (!commentText) return;

    onAddComment(postId, commentText, authorName);
    setCommentInputs(prev => ({ ...prev, [postId]: "" }));
  };

  // Helper icon for file types
  const renderFileIcon = (type: TeacherSharedFile["type"]) => {
    switch (type) {
      case "pdf":
        return <FileText className="w-5 h-5 text-rose-600 shrink-0" />;
      case "word":
        return <File className="w-5 h-5 text-blue-600 shrink-0" />;
      case "excel":
        return <FileCode className="w-5 h-5 text-emerald-600 shrink-0" />;
      case "powerpoint":
        return <File className="w-5 h-5 text-amber-600 shrink-0" />;
      case "image":
        return <ImageIcon className="w-5 h-5 text-purple-600 shrink-0" />;
      case "audio":
        return <Music className="w-5 h-5 text-teal-600 shrink-0" />;
      case "archive":
        return <Archive className="w-5 h-5 text-indigo-600 shrink-0" />;
      default:
        return <FileText className="w-5 h-5 text-slate-600 shrink-0" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Notification */}
      {successToast && (
        <div className="bg-emerald-600 text-white px-4 py-3 rounded-2xl shadow-lg flex items-center justify-between text-xs sm:text-sm font-bold animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-200" />
            <span>{successToast}</span>
          </div>
          <button onClick={() => setSuccessToast(null)} className="text-white hover:text-emerald-200">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header & Quick Action Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${themeClasses.primaryLight}`}>
                Öğretmen Paylaşım & Dosya Alanı
              </span>
              <span className="text-xs text-slate-400 font-medium">
                • {sectionPosts.length} Paylaşım • {totalFilesCount} Dosya
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
              {getSectionTitle()}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {getSectionSubtitle()}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsComposerOpen(!isComposerOpen)}
              className={`px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer shadow-xs ${themeClasses.primary}`}
            >
              {isComposerOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Formu Kapat</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Yeni Paylaşım & Dosya Ekle</span>
                </>
              )}
            </button>

            <button
              onClick={() => onOpenAiWithPrompt(`Bu ${section} zümresi için öğretmenlerin kullanabileceği yeni bir ders materyali, çalışma kağıdı yönergesi ve sınıf içi uygulama rehberi taslağı oluştur.`)}
              className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="hidden sm:inline">AI Materyal Üret</span>
            </button>
          </div>
        </div>

        {/* Composer Modal / Drawer */}
        {isComposerOpen && (
          <form 
            onSubmit={handleCreatePost}
            className="mt-4 p-5 sm:p-6 bg-slate-50/80 rounded-3xl border border-slate-200 shadow-sm space-y-4 animate-in fade-in"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h4 className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                <UploadCloud className={`w-5 h-5 ${themeClasses.accent}`} />
                <span>Zümreye Yeni Paylaşım & Dosya Ekle</span>
              </h4>
              <span className="text-xs text-slate-400">PDF, Word, Excel, Görsel veya Ses</span>
            </div>

            {/* Author details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Öğretmen Adı</label>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Örn: Merve Öğretmen"
                  className={`w-full p-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl ${themeClasses.ring}`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Görevi / Branşı</label>
                <input
                  type="text"
                  required
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  placeholder="Örn: Zümre Başkanı / Okul Öncesi"
                  className={`w-full p-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl ${themeClasses.ring}`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Çiçek Rozeti</label>
                <div className="flex items-center gap-1.5 bg-white p-1.5 border border-slate-200 rounded-xl">
                  {["🌸", "🌹", "🌷", "🌼", "🧕", "👩‍🏫", "⭐"].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setAuthorAvatarEmoji(emoji)}
                      className={`text-lg p-1 rounded-lg transition-all ${
                        authorAvatarEmoji === emoji ? "bg-slate-100 scale-125 shadow-2xs" : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Post Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Paylaşım Başlığı</label>
              <input
                type="text"
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Örn: 4-5 Yaş 'Duygu ve Değerler Çiçeği' Haftalık Etkinlik Şablonu ve Formu"
                className={`w-full p-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl ${themeClasses.ring}`}
              />
            </div>

            {/* Category Tag Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Kategori / Etiket</label>
                <select
                  value={postCategoryTag}
                  onChange={(e) => setPostCategoryTag(e.target.value)}
                  className={`w-full p-2.5 text-xs bg-white border border-slate-200 rounded-xl ${themeClasses.ring}`}
                >
                  <option value="Ders Planı & Form">📋 Ders Planı & Form</option>
                  <option value="Tecvid Materyali">📖 Tecvid Materyali & Şablon</option>
                  <option value="Oyun & Atölye">🎨 Oyun & Atölye Rehberi</option>
                  <option value="Ezber Çizelgesi">⭐ Ezber & Hafızlık Çizelgesi</option>
                  <option value="Sınıf Yönetimi">👩‍🏫 Sınıf Yönetimi & Vaka</option>
                  <option value="Veli İletişimi">📱 Veli İletişimi & Bülten</option>
                  <option value="Çalışma Kağıdı">📝 Yazdırılabilir Çalışma Kağıdı</option>
                  <option value="Özel">✨ Diğer / Özel Etiket</option>
                </select>
              </div>

              {postCategoryTag === "Özel" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Özel Etiket Adı</label>
                  <input
                    type="text"
                    value={customCategoryTag}
                    onChange={(e) => setCustomCategoryTag(e.target.value)}
                    placeholder="Örn: Drama Senaryosu, Boyama Şablonu"
                    className={`w-full p-2.5 text-xs bg-white border border-slate-200 rounded-xl ${themeClasses.ring}`}
                  />
                </div>
              )}
            </div>

            {/* Post Content */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Açıklama, Notlar veya Uygulama Tavsiyeleri
              </label>
              <textarea
                rows={3}
                required
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="Bu materyalin veya ders notunun sınıfta nasıl uygulanacağını, hedeflerini ve meslektaşlarınıza önerilerinizi yazınız..."
                className={`w-full p-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl ${themeClasses.ring}`}
              />
            </div>

            {/* File Upload Dropzone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Dosya Ekle (PDF, Word, Excel, Resim, Ses, Sunum)
              </label>
              
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-4 sm:p-6 text-center cursor-pointer transition-all ${
                  isDragging
                    ? "border-rose-500 bg-rose-50"
                    : "border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  multiple
                  className="hidden"
                />
                <div className="flex flex-col items-center justify-center gap-1.5">
                  <UploadCloud className={`w-8 h-8 ${isDragging ? "text-rose-600" : "text-slate-400"}`} />
                  <p className="text-xs sm:text-sm font-bold text-slate-700">
                    Dosyaları buraya sürükleyip bırakın veya <span className={themeClasses.accent}>Gözatın</span>
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Tüm formatlar desteklenir (PDF, DOCX, XLSX, PPTX, JPG, PNG, MP3, ZIP)
                  </p>
                </div>
              </div>

              {/* Attached Files List in Composer */}
              {attachedFiles.length > 0 && (
                <div className="mt-3 space-y-2">
                  <span className="text-xs font-bold text-slate-700">Eklenen Dosyalar ({attachedFiles.length}):</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {attachedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between p-2.5 bg-white border border-slate-200 rounded-xl text-xs shadow-2xs"
                      >
                        <div className="flex items-center gap-2 min-w-0 pr-2">
                          {renderFileIcon(file.type)}
                          <div className="min-w-0">
                            <p className="font-bold text-slate-800 truncate">{file.name}</p>
                            <p className="text-[10px] text-slate-400">{file.size} • {file.type.toUpperCase()}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeAttachedFile(file.id)}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded-lg"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setIsComposerOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-xl"
              >
                Vazgeç
              </button>

              <button
                type="submit"
                className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center gap-2 cursor-pointer ${themeClasses.primary}`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Zümreye Paylaş ({attachedFiles.length} Dosya)</span>
              </button>
            </div>
          </form>
        )}

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Paylaşımlarda veya dosya isimlerinde ara..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400/20 focus:border-slate-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Tag Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setSelectedTag("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedTag === "all"
                  ? "bg-slate-800 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Tüm Paylaşımlar
            </button>

            {availableTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedTag === tag
                    ? "bg-slate-800 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tag}
              </button>
            ))}

            <button
              onClick={() => setOnlyWithFiles(!onlyWithFiles)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${
                onlyWithFiles
                  ? "bg-amber-600 text-white"
                  : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
              }`}
            >
              <Paperclip className="w-3 h-3" />
              <span>Sadece Dosyalılar</span>
            </button>
          </div>
        </div>

      </div>

      {/* Posts List Feed */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center space-y-3">
            <span className="text-4xl">📁</span>
            <h4 className="font-extrabold text-base text-slate-800">Aramanıza uygun paylaşım bulunamadı</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Farklı bir arama terimi deneyebilir veya ilk paylaşımı ve ders dokümanını siz ekleyebilirsiniz.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedTag("all");
                setOnlyWithFiles(false);
                setIsComposerOpen(true);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold shadow-xs inline-flex items-center gap-2 cursor-pointer ${themeClasses.primary}`}
            >
              <Plus className="w-4 h-4" />
              <span>Hemen Paylaşım Yap</span>
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => {
            const isCommentBoxOpen = activeCommentPostId === post.id;
            return (
              <div
                key={post.id}
                className={`bg-white rounded-3xl p-6 border shadow-xs transition-all space-y-4 ${
                  post.isPinned ? themeClasses.pinned : "border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Post Top Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl p-1.5 bg-slate-100 rounded-2xl flex items-center justify-center shadow-2xs">
                      {post.authorAvatarEmoji || "🌸"}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-sm sm:text-base text-slate-900">
                          {post.authorName}
                        </h4>
                        <span className="text-xs text-slate-400 font-medium">• {post.createdAt}</span>
                        {post.isPinned && (
                          <span className="flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                            <Pin className="w-3 h-3" /> Sabitlendi
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{post.authorRole}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${themeClasses.badge}`}>
                      {post.categoryTag}
                    </span>

                    {onDeletePost && (
                      <button
                        onClick={() => onDeletePost(post.id)}
                        className="text-slate-300 hover:text-rose-600 p-1 rounded-lg transition-all"
                        title="Paylaşımı Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Title and Content */}
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {post.content}
                  </p>
                </div>

                {/* Attached Files Section (Rich Cards) */}
                {post.files && post.files.length > 0 && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span className="flex items-center gap-1.5">
                        <Paperclip className="w-3.5 h-3.5 text-slate-500" />
                        <span>Ekli Zümre Dosyaları ({post.files.length})</span>
                      </span>
                      <span className="text-[11px] text-slate-400">Tek tıkla indir veya yazdır</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {post.files.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center justify-between p-3 bg-white border border-slate-200 hover:border-rose-300 rounded-xl transition-all shadow-2xs group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <div className="p-2 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">
                              {renderFileIcon(file.type)}
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-900 truncate group-hover:text-rose-700 transition-colors">
                                {file.name}
                              </p>
                              <p className="text-[10px] text-slate-400">
                                {file.size} • {file.type.toUpperCase()}
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => handleDownloadFile(file)}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-rose-600 text-slate-700 hover:text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs shrink-0"
                            title="Dosyayı İndir"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>İndir</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Post Footer & Social Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                  
                  {/* Likes and Comments Counters */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onLikePost(post.id)}
                      className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        post.likedByMe
                          ? "bg-rose-50 text-rose-600 border border-rose-200 shadow-2xs"
                          : "bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 border border-slate-200"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${post.likedByMe ? "fill-rose-600 text-rose-600" : ""}`} />
                      <span>{post.likesCount} Beğeni</span>
                    </button>

                    <button
                      onClick={() => setActiveCommentPostId(isCommentBoxOpen ? null : post.id)}
                      className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{post.comments.length} Yorum</span>
                    </button>
                  </div>

                  {/* AI Quick prompt for this post */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenAiWithPrompt(`"${post.title}" başlıklı öğretmen paylaşımını ve içerikteki materyali incele. Bu ders için sınıf içi 3 farklı oyunlaştırılmış etkinlik varyasyonu ve veli bilgilendirme notu hazırla. Detay: ${post.content}`)}
                      className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>AI ile İncele & Çeşitlendir</span>
                    </button>
                  </div>
                </div>

                {/* Comments Section */}
                {isCommentBoxOpen && (
                  <div className="pt-3 border-t border-slate-100 space-y-3 animate-in fade-in">
                    {post.comments.length > 0 && (
                      <div className="space-y-2">
                        {post.comments.map((comment) => (
                          <div key={comment.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-xs space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                                <span>{comment.authorAvatarEmoji || "🌸"}</span>
                                <span>{comment.authorName}</span>
                                <span className="text-[10px] text-slate-400 font-normal">({comment.authorRole})</span>
                              </span>
                              <span className="text-[10px] text-slate-400">{comment.createdAt}</span>
                            </div>
                            <p className="text-slate-700 leading-relaxed pl-6">{comment.content}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* New Comment Input */}
                    <form onSubmit={(e) => handleCommentSubmit(post.id, e)} className="flex gap-2">
                      <input
                        type="text"
                        value={commentInputs[post.id] || ""}
                        onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                        placeholder="Meslektaşınıza bir teşekkür veya deneyim notu yazınız..."
                        className="flex-1 p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300"
                      />
                      <button
                        type="submit"
                        disabled={!commentInputs[post.id]?.trim()}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-900 disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Gönder</span>
                      </button>
                    </form>
                  </div>
                )}

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
