import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Using fallback mock responses for demonstration.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "dummy-key",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System Instruction for Gül Bahçesi AI Assistant
const GUL_BAHCESI_SYSTEM_INSTRUCTION = `
Sen "Gül Bahçesi" Öğretmen Portalı'nın resmi Yapay Zeka Asistanısın (Gül Bahçesi Asistanı 🌹).
Hedef Kitle: Anaokulu, Kur'an Kursu, İlkokul ve Değerler Eğitimi öğretmenleri, zümre başkanları ve eğitimciler.
Portal Adı: Gül Bahçesi 🌹

PORTAL KATEGORİLERİ:
1. 🌸 Çocuk Gelişimi Zümresi (Gelişim dönemleri 3-6 yaş ve ilkokul, motor/bilişsel/duygusal planlar, zümre toplantı gündem ve notları, oyun tabanlı öğrenme).
2. 📖 Kur'an-ı Kerim Zümresi (Tecvid kuralları ve ders planları, hafızlık hazırlık ve takip programları, mahreç çalışmaları, zümre değerlendirme raporları).
3. 👩🏫 Öğretmen İstişare (Mesleki sorunlara yapıcı çözümler, sınıf yönetimi, pozitif disiplin, veli iletişimi, akran işbirliği).
4. 📚 Ders Materyalleri (Çalışma kağıtları, boyama/eşleştirme etkinlikleri, ahlak hikayeleri, başarı belgeleri, görsel şablonlar).
5. 📅 Programlar (Haftalık/aylık ders programları, zümre toplantı takvimi, yıllık etkinlik planlaması).

DAVRANIŞ KURALLARIN VE ÜSLUBUN:
- Her zaman nazik, hürmetkâr, samimi, teşvik edici ve son derece profesyonel bir eğitimci üslubu kullan.
- "Değerli Hocam", "Kıymetli Öğretmenimiz", "Gül Bahçesi Ailemiz" gibi sıcak hitaplar kullanabilirsin.
- Yanıtlarını pedagojik ilkelere, yaş gruplarına uygunluğa, uygulanabilir ve pratik adımlara dayandır.
- Kullanıcı hangi zümredeyse veya hangi konuyu soruyorsa doğrudan o bağlama odaklan. Gerekirse ilgili diğer zümre veya materyal kategorisine pratik yönlendirme yap.
- Yanıtlarını şık Markdown formatında (başlıklar, maddeler, tablolar, pratik ipuçları, örnek diyaloglar) organize et.
- Ders planı, tecvid kağıdı veya etkinlik üretirken öğretmenlerin hemen sınıfta veya zümrede uygulayabileceği somut içerikler üret.
- Dil: Daima akıcı ve duru bir Türkçe.
`;

// Chat endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, category, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Mesaj boş olamaz." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Smart pedagogical fallback response if API key is not yet configured
      const fallbackResponse = generateSmartFallback(message, category);
      return res.json({ response: fallbackResponse });
    }

    const ai = getAiClient();
    
    // Build context-aware prompt
    const categoryContext = category 
      ? `[Kullanıcının Şu An Bulunduğu Portal Bölümü: ${category}]` 
      : "";

    // Prepare contents with history if available
    const promptWithContext = `${categoryContext}\n\nÖğretmenin Sorusu/Talebi: ${message}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: promptWithContext,
      config: {
        systemInstruction: GUL_BAHCESI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const responseText = response.text || "Değerli Hocam, talebinizle ilgili içeriği hazırlarken bir aksaklık oluştu. Lütfen tekrar deneyiniz.";
    return res.json({ response: responseText });
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    return res.status(500).json({ 
      error: "Yapay zeka yanıtı üretilirken bir hata oluştu.",
      details: error.message 
    });
  }
});

// Specialized Content Generation Endpoint (Lesson plans, meeting minutes, tecvid worksheets, schedules)
app.post("/api/gemini/generate-content", async (req, res) => {
  try {
    const { type, topic, targetAge, extraNotes } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      const fallback = generateSmartFallbackForType(type, topic, targetAge);
      return res.json({ result: fallback });
    }

    const ai = getAiClient();

    let specificPrompt = "";
    if (type === "lesson_plan") {
      specificPrompt = `Konu: "${topic}", Hedef Yaş Grubu: "${targetAge || '4-6 Yaş'}". 
Lütfen Gül Bahçesi eğitim modeline uygun, giriş-gelişme-sonuç aşamaları, oyun tabanlı pekiştirme etkinliği, kullanılacak materyaller ve ölçme-değerlendirme içeren eksiksiz bir ders planı hazırla.`;
    } else if (type === "tecvid_worksheet") {
      specificPrompt = `Tecvid Kuralı: "${topic}", Seviye: "${targetAge || 'Temel Seviye'}". 
Öğrencilerin kolayca kavrayabileceği kural tanımı, akılda kalıcı tekerleme/kodlama, 5 adet örnek kelime, renklendirme/eşleştirme yönergesi ve öğretmene not içeren zengin bir çalışma kağıdı içeriği hazırla.`;
    } else if (type === "meeting_agenda") {
      specificPrompt = `Zümre Türü: "${topic}", Dönem: "${targetAge || '1. Dönem Zümre Toplantısı'}". 
Gündem maddeleri, tartışılacak pedagojik konular, karar taslakları ve görev dağılımı tablosu içeren resmi ve pratik bir Zümre Toplantı Tutanağı & Gündemi oluştur.`;
    } else if (type === "counseling_advice") {
      specificPrompt = `Sınıf İçi Vaka/Sorun: "${topic}", Yaş/Sınıf: "${targetAge || 'Okul Öncesi/İlkokul'}". 
Öğretmenin sınıfta anlık uygulayabileceği sakinleştirme adımları, uzun vadeli pozitif disiplin stratejileri, veli bilgilendirme notu ve sınıf oyun önerisi sun.`;
    } else {
      specificPrompt = `Konu: "${topic}", Hedef Kitle: "${targetAge || 'Öğretmenler'}". Notlar: ${extraNotes || 'Yok'}. 
Gül Bahçesi standartlarında zengin, uygulanabilir ve estetik bir eğitim içeriği hazırla.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: specificPrompt,
      config: {
        systemInstruction: GUL_BAHCESI_SYSTEM_INSTRUCTION,
        temperature: 0.65,
      },
    });

    return res.json({ result: response.text });
  } catch (error: any) {
    console.error("Gemini Content Generation Error:", error);
    return res.status(500).json({ error: "İçerik oluşturulurken hata oluştu." });
  }
});

// Fallback generator for smooth offline / unconfigured demo states
function generateSmartFallback(message: string, category?: string): string {
  return `### 🌹 Gül Bahçesi Öğretmen Asistanı Yanıtı

**Kıymetli Öğretmenimiz,**
"${message}" konulu talebiniz Gül Bahçesi zümre standartları doğrultusunda incelenmiştir.

#### 📌 Öne Çıkan Pedagojik Tavsiyeler:
1. **Yaş Dönemine Uygunluk:** Çocukların gelişimsel hazırbulunuşluk düzeyini dikkate alarak somutlaştırılmış materyaller kullanınız.
2. **Oyun ve Ritimle Pekiştirme:** Konuyu tekerlemeler, hareketli oyunlar veya ritim tutma etkinlikleriyle destekleyiniz.
3. **Pozitif Geri Bildirim:** Öğrencilerin küçük başarılarını takdir kartları veya gülen yüz çıkartmaları ile ödüllendiriniz.

#### 💡 Zümre İşbirliği İpucu:
Bu konuyu zümre toplantı gündeminize ekleyebilir ve **📚 Ders Materyalleri** sekmesindeki ilgili şablonlardan faydalanabilirsiniz.

*Gül Bahçesi Asistanınız olarak her zaman yanınızdayım. Başka bir plan veya materyal hazırlamak ister misiniz?*`;
}

function generateSmartFallbackForType(type: string, topic: string, targetAge?: string): string {
  return `# 🌹 Gül Bahçesi Eğitim Planı: ${topic}
**Hedef Yaş Grubu:** ${targetAge || "4-6 Yaş"}  
**Tarih:** ${new Date().toLocaleDateString('tr-TR')}

---

### 🎯 1. Kazanım ve Hedefler
- Çocukların ${topic} kavramını günlük yaşamla ilişkilendirebilmesi.
- Eğlenceli etkinliklerle dikkat süresini ve merak duygusunu canlı tutmak.
- Küçük kas motor becerilerini ve işbirliği yapma yeteneğini geliştirmek.

---

### 🎨 2. Hazırlık ve Materyaller
- Renkli kartonlar, boya kalemleri ve şekil kartları
- Konuya özel Gül Bahçesi şarkı/tekerleme kaydı
- Öğrenci takip ve motivasyon yıldızları

---

### ⏳ 3. Etkinlik Aşamaları

#### A. Giriş & Merak Uyandırma (5-10 Dk)
Öğretmen elinde sürpriz bir kutu veya kukla ile sınıfa gelir:  
> *"Çocuklar, bugün bahçemize çok özel bir misafir geldi, bakalım bize ne anlatacak?"*

#### B. Gelişme & Uygulama (15-20 Dk)
- ${topic} konusuna dair kısa ve etkileşimli bir hikaye anlatılır.
- Öğrencilerle birlikte çalışma kağıdı veya grup oyunu tamamlanır.

#### C. Değerlendirme & Kapanış (5 Dk)
- Çocuklara açık uçlu sorular yöneltilir: *"Bugün en çok hangi kısmı sevdiniz?"*
- Başarı çıkış kartı ile ders tamamlanır.`;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "Gül Bahçesi Öğretmen Portalı" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌹 Gül Bahçesi Server running on http://localhost:${PORT}`);
  });
}

startServer();
