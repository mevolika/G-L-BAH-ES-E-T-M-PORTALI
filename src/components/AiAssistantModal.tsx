import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  Printer, 
  PlusCircle, 
  RotateCcw,
  BookOpen,
  Flower2,
  Calendar,
  Users,
  FolderGit2
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { CategoryId, ChatMessage, NavCategory } from "../types";
import { CATEGORY_PROMPT_SUGGESTIONS } from "../data/portalData";

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCategory: NavCategory;
  initialPrompt?: string;
  onSaveToMaterials?: (title: string, content: string, category: string) => void;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  currentCategory,
  initialPrompt,
  onSaveToMaterials,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputPrompt, setInputPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [savedSuccessId, setSavedSuccessId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Initialize greeting on open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: "msg-welcome",
        sender: "assistant",
        text: `### 🌹 Selamün Aleyküm Değerli Hocam!  
Ben **Gül Bahçesi Öğretmen Portalı Yapay Zeka Asistanınızım.** 

Şu an **${currentCategory.name}** alanındasınız. Size bu zümre ve tüm portal konularında nasıl yardımcı olabilirim?

Aşağıdaki hızlı hazır başlıklardan birini seçebilir veya dilediğiniz pedagojik konuyu, ders planını, tecvid sorusunu ya da toplantı gündemini doğrudan sorabilirsiniz.`,
        timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
        categoryContext: currentCategory.id,
        suggestedActions: CATEGORY_PROMPT_SUGGESTIONS[currentCategory.id] || []
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, currentCategory]);

  // Handle initialPrompt if passed
  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  // Auto scroll
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputPrompt.trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      categoryContext: currentCategory.id,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          category: currentCategory.name,
          conversationHistory: messages.slice(-4),
        }),
      });

      if (!response.ok) {
        throw new Error("Sunucu yanıt vermedi");
      }

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        sender: "assistant",
        text: data.response || "Değerli Hocam, cevabınız hazırlanırken bir aksaklık oldu.",
        timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
        categoryContext: currentCategory.id,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: "assistant",
        text: `### 🌹 Değerli Hocam,
Talebiniz alınmıştır. İnternet bağlantınızı kontrol edip lütfen tekrar deneyiniz. Gül Bahçesi Asistanı olarak size destek olmaktan mutluluk duyarım.`,
        timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (text: string) => {
    if (!("speechSynthesis" in window)) {
      alert("Tarayıcınız sesli okuma özelliğini desteklemiyor.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Clean markdown symbols for cleaner speech
    const cleanText = text
      .replace(/[*#_`>]/g, "")
      .replace(/\[.*?\]\(.*?\)/g, "")
      .replace(/🌹|🌸|📖|👩‍🏫|📚|📅/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "tr-TR";
    utterance.rate = 1.0;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handlePrintResponse = (text: string) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Gül Bahçesi - Eğitim Çıktısı</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; }
            h1, h2, h3 { color: #e11d48; }
            hr { border: 1px solid #fecdd3; margin: 20px 0; }
            .header { text-align: center; border-bottom: 2px solid #e11d48; padding-bottom: 15px; margin-bottom: 25px; }
            .footer { margin-top: 40px; font-size: 12px; color: #64748b; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>🌹 Gül Bahçesi Öğretmen Portalı</h2>
            <p><strong>Yapay Zeka Destekli Ders & Zümre Planı</strong></p>
          </div>
          <div>${text.replace(/\n/g, "<br>")}</div>
          <div class="footer">
            Gül Bahçesi Öğretmen Portalı © 2026 - Tüm Hakları Saklıdır.
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  const handleSaveMaterial = (msg: ChatMessage) => {
    if (onSaveToMaterials) {
      const lines = msg.text.split("\n").filter(l => l.trim().length > 0);
      const firstLine = lines[0] ? lines[0].replace(/[#*]/g, "").trim() : "Özel Gül Bahçesi Planı";
      onSaveToMaterials(firstLine.slice(0, 60), msg.text, currentCategory.shortName);
      setSavedSuccessId(msg.id);
      setTimeout(() => setSavedSuccessId(null), 2500);
    }
  };

  const clearChat = () => {
    if (window.confirm("Sohbet geçmişini sıfırlamak istiyor musunuz?")) {
      setMessages([]);
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const currentSuggestions = CATEGORY_PROMPT_SUGGESTIONS[currentCategory.id] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white w-full max-w-4xl h-[90vh] max-h-[850px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-rose-100">
        
        {/* Modal Top Navigation Bar */}
        <div className="bg-gradient-to-r from-rose-600 via-rose-700 to-rose-800 text-white px-5 py-4 flex items-center justify-between shadow-xs shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-xl shadow-inner border border-white/20">
              🌹
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base tracking-tight flex items-center gap-1.5">
                  Gül Bahçesi Yapay Zeka Asistanı
                </h3>
                <span className="text-[11px] bg-white/20 text-amber-100 font-semibold px-2 py-0.5 rounded-full border border-white/20">
                  Pedagojik AI
                </span>
              </div>
              <p className="text-xs text-rose-100 font-medium">
                Aktif Alan: <span className="underline decoration-amber-300 font-bold">{currentCategory.name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={clearChat}
              title="Sohbeti Temizle"
              className="p-2 rounded-xl text-rose-100 hover:text-white hover:bg-white/15 transition-all text-xs flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Temizle</span>
            </button>

            <button
              onClick={onClose}
              title="Kapat"
              className="p-2 rounded-xl text-rose-100 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic Category Context Strip */}
        <div className="bg-rose-50/70 border-b border-rose-100 px-4 py-2 flex items-center justify-between overflow-x-auto gap-2 shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-rose-800 font-semibold shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-rose-600" />
            <span>Hızlı Önerilen Zümre Talepleri:</span>
          </div>
          <div className="flex items-center gap-2 shrink-0 overflow-x-auto py-0.5">
            {currentSuggestions.slice(0, 3).map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(sug)}
                className="text-[11px] bg-white hover:bg-rose-100 text-slate-700 hover:text-rose-900 border border-rose-200 px-2.5 py-1 rounded-lg transition-all font-medium whitespace-nowrap shadow-2xs cursor-pointer"
              >
                {sug.length > 38 ? sug.slice(0, 38) + "..." : sug}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/40">
          {messages.map((msg) => {
            const isUser = msg.sender === "user";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"} group`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-400 text-white flex items-center justify-center shrink-0 text-sm shadow-xs font-bold">
                    🌹
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[80%] space-y-1.5`}>
                  <div
                    className={`p-4 rounded-2xl shadow-xs transition-all ${
                      isUser
                        ? "bg-rose-600 text-white rounded-tr-none font-medium"
                        : "bg-white text-slate-800 border border-rose-100 rounded-tl-none prose prose-slate max-w-none text-sm leading-relaxed"
                    }`}
                  >
                    {isUser ? (
                      <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className="ai-markdown-content font-['Plus_Jakarta_Sans',sans-serif]">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    )}
                  </div>

                  {/* Actions & Timestamp */}
                  <div className={`flex items-center gap-2 px-1 text-[11px] text-slate-400 ${isUser ? "justify-end" : "justify-start"}`}>
                    <span>{msg.timestamp}</span>

                    {!isUser && (
                      <div className="flex items-center gap-1.5 ml-2">
                        {/* Copy Button */}
                        <button
                          onClick={() => handleCopy(msg.text, msg.id)}
                          title="Metni Kopyala"
                          className="p-1 hover:text-rose-600 hover:bg-rose-50 rounded transition-all cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {/* Read Aloud Button */}
                        <button
                          onClick={() => handleSpeak(msg.text)}
                          title={isSpeaking ? "Okumayı Durdur" : "Sesli Dinle"}
                          className="p-1 hover:text-rose-600 hover:bg-rose-50 rounded transition-all cursor-pointer"
                        >
                          {isSpeaking ? (
                            <VolumeX className="w-3.5 h-3.5 text-rose-600" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {/* Print Button */}
                        <button
                          onClick={() => handlePrintResponse(msg.text)}
                          title="Yazdır / PDF Olarak Kaydet"
                          className="p-1 hover:text-rose-600 hover:bg-rose-50 rounded transition-all cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>

                        {/* Add to Materials Button */}
                        {onSaveToMaterials && (
                          <button
                            onClick={() => handleSaveMaterial(msg)}
                            title="Ders Materyallerine Ekle"
                            className="flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-md border border-rose-200 transition-all cursor-pointer"
                          >
                            {savedSuccessId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-700">Kaydedildi!</span>
                              </>
                            ) : (
                              <>
                                <PlusCircle className="w-3 h-3" />
                                <span>Materyale Ekle</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 text-xs font-bold">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 justify-start animate-in fade-in">
              <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 font-bold text-sm animate-bounce">
                🌹
              </div>
              <div className="bg-white border border-rose-200 rounded-2xl rounded-tl-none p-4 shadow-xs text-sm text-slate-600 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse delay-150"></div>
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse delay-300"></div>
                </div>
                <span className="text-xs font-semibold text-rose-700">
                  Gül Bahçesi Asistanı pedagojik içeriği hazırlıyor...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 sm:p-4 bg-white border-t border-rose-100 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-end gap-2"
          >
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                id="ai-assistant-textarea-input"
                rows={2}
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder={`${currentCategory.shortName} hakkında ders planı, tecvid sorusu, etkinlik veya istişare yazınız...`}
                className="w-full p-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400 resize-none transition-all placeholder:text-slate-400 text-slate-800"
              />
            </div>

            <button
              type="submit"
              disabled={!inputPrompt.trim() || isLoading}
              id="ai-assistant-send-btn"
              className="p-3.5 bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white rounded-2xl font-semibold shadow-xs hover:shadow-md transition-all flex items-center justify-center cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center justify-between mt-2 px-1 text-[11px] text-slate-400">
            <span>💡 Enter: Gönder • Shift+Enter: Yeni Satır</span>
            <span className="text-rose-600 font-medium">Gül Bahçesi © 2026</span>
          </div>
        </div>

      </div>
    </div>
  );
};
