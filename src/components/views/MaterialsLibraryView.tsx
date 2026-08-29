import React, { useState } from "react";
import { 
  Sparkles, 
  FolderGit2, 
  Download, 
  Printer, 
  Eye, 
  FileText, 
  Palette, 
  Award, 
  BookOpen, 
  Search, 
  PlusCircle, 
  Check,
  Filter
} from "lucide-react";
import { MaterialItem } from "../../types";

interface MaterialsLibraryViewProps {
  materials: MaterialItem[];
  onOpenAiWithPrompt: (prompt: string) => void;
  searchQuery: string;
}

export const MaterialsLibraryView: React.FC<MaterialsLibraryViewProps> = ({
  materials,
  onOpenAiWithPrompt,
  searchQuery,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [previewMaterial, setPreviewMaterial] = useState<MaterialItem | null>(null);

  const filteredMaterials = materials.filter(item => {
    const matchesCat = selectedFilter === "all" || item.category === selectedFilter;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ageGroup.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handlePrintMaterial = (item: MaterialItem) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${item.title} - Gül Bahçesi Materyali</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; }
            .header { text-align: center; border-bottom: 2px solid #e11d48; padding-bottom: 15px; margin-bottom: 25px; }
            h1 { color: #be123c; margin-bottom: 5px; }
            .badge { background: #ffe4e6; color: #9f1239; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: bold; }
            .box { border: 2px dashed #fda4af; padding: 25px; border-radius: 12px; margin: 20px 0; min-height: 300px; text-align: center; }
            .instructions { background: #f8fafc; border: 1px solid #cbd5e1; padding: 15px; border-radius: 8px; font-size: 13px; color: #475569; }
            .footer { margin-top: 40px; font-size: 12px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>🌹 Gül Bahçesi Öğretmen Portalı</h2>
            <h1>${item.title}</h1>
            <span class="badge">${item.ageGroup}</span>
          </div>

          <div class="instructions">
            <strong>📋 Öğretmen Yönergesi:</strong><br>
            ${item.contentDetails.instructions}
          </div>

          <div class="box">
            <h3>🎨 Materyal Uygulama Alanı</h3>
            <p>${item.description}</p>
            ${item.contentDetails.printableText ? `<div style="margin-top: 20px; font-size: 18px; font-weight: bold; color: #be123c;">${item.contentDetails.printableText.replace(/\n/g, "<br>")}</div>` : ""}
            <div style="margin-top: 50px; border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-around;">
              <div>Öğrenci Adı: ____________________</div>
              <div>Tarih: ____/____/2026</div>
              <div>Puan/Yıldız: ⭐⭐⭐⭐⭐</div>
            </div>
          </div>

          <div class="footer">
            Gül Bahçesi Öğretmen Portalı Materyal Arşivi © 2026
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 250);
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case "belge-sertifika":
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800">Sertifika & Belge</span>;
      case "tecvid-karti":
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800">Tecvid Kartı</span>;
      case "boyama":
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-pink-100 text-pink-800">Boyama & Çizgi</span>;
      case "degerler-hikayesi":
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-100 text-purple-800">Değerler Hikayesi</span>;
      default:
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 text-rose-800">Çalışma Kağıdı</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Amber-Rose Hero Banner */}
      <div className="bg-gradient-to-br from-amber-600 via-rose-600 to-rose-700 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8 text-9xl pointer-events-none">
          📚
        </div>
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-amber-100 border border-white/20">
            <span>📚 Gül Bahçesi Ders Materyalleri & Şablon Havuzu</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Yazdırılabilir Çalışma Kağıtları ve Görsel Şablonlar
          </h2>
          <p className="text-amber-100 text-sm leading-relaxed">
            Boyama sayfalarından tecvid hafıza kartlarına, başarı takdir belgelerinden ahlak hikayesi kartlarına kadar yüzlerce hazır ve yapay zeka ile anında üretilebilen materyal.
          </p>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={() => onOpenAiWithPrompt("Okul öncesi için 'Temizlik ve Düzen' konulu renkli boyama, eşleştirme ve öğretmen yönergesi içeren A4 çalışma kağıdı hazırla")}
              className="px-4 py-2 bg-white hover:bg-amber-50 text-rose-800 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-rose-600" />
              <span>Yapay Zeka ile Özel Materyal Üret</span>
            </button>
            <button
              onClick={() => onOpenAiWithPrompt("Kur'an-ı Kerim'e geçen öğrenciler için 'Kur'an Bülbülü Başarı Beratı' takdir belgesi ve tebrik metni oluştur")}
              className="px-4 py-2 bg-rose-800/80 hover:bg-rose-900 text-white rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Başarı Sertifikası Tasarla</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-rose-100 pb-2">
        {[
          { id: "all", label: "Tüm Materyaller", count: materials.length },
          { id: "calisma-kagidi", label: "Çalışma Kağıtları" },
          { id: "tecvid-karti", label: "Tecvid Kartları" },
          { id: "boyama", label: "Boyama & Çizgi" },
          { id: "degerler-hikayesi", label: "Değerler Hikayeleri" },
          { id: "belge-sertifika", label: "Belge & Sertifikalar" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedFilter(tab.id)}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              selectedFilter === tab.id
                ? "bg-rose-600 text-white shadow-xs"
                : "bg-white text-slate-600 hover:bg-rose-50 hover:text-rose-700 border border-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMaterials.map((mat) => (
          <div
            key={mat.id}
            className="bg-white rounded-3xl p-5 border border-rose-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                {getCategoryBadge(mat.category)}
                <span className="text-[11px] text-slate-400 font-semibold">{mat.ageGroup}</span>
              </div>

              <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-rose-600 transition-colors line-clamp-2">
                {mat.title}
              </h4>

              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                {mat.description}
              </p>

              {mat.contentDetails.items && (
                <div className="p-2.5 bg-slate-50 rounded-xl space-y-1 text-[11px] text-slate-600 border border-slate-100">
                  <span className="font-bold text-slate-500 block text-[10px] uppercase">İçerik Başlıkları:</span>
                  {mat.contentDetails.items.slice(0, 2).map((it, idx) => (
                    <div key={idx} className="truncate">• {it}</div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setPreviewMaterial(mat)}
                className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>İncele</span>
              </button>

              <button
                onClick={() => handlePrintMaterial(mat)}
                className="flex-1 py-2 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Yazdır / İndir</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Material Preview Modal */}
      {previewMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-6 border border-rose-100 space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-rose-100 pb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {getCategoryBadge(previewMaterial.category)}
                  <span className="text-xs text-slate-500 font-semibold">{previewMaterial.ageGroup}</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{previewMaterial.title}</h3>
              </div>

              <button
                onClick={() => setPreviewMaterial(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-2 text-xs text-slate-700">
              <strong className="text-rose-900 block text-xs uppercase">📋 Öğretmen Uygulama Yönergesi:</strong>
              <p>{previewMaterial.contentDetails.instructions}</p>
            </div>

            {previewMaterial.contentDetails.items && (
              <div className="space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">Materyal Bölümleri:</h5>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {previewMaterial.contentDetails.items.map((it, idx) => (
                    <li key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setPreviewMaterial(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Kapat
              </button>
              <button
                onClick={() => {
                  handlePrintMaterial(previewMaterial);
                  setPreviewMaterial(null);
                }}
                className="px-5 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Yazdır / PDF Olarak Kaydet</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
