import { TeacherPost, TeacherSharedFile, TeacherPostCategory } from "../types";

export const INITIAL_TEACHER_POSTS: TeacherPost[] = [
  // --- ÇOCUK GELİŞİMİ ---
  {
    id: "post-cg-1",
    section: "cocuk-gelisimi",
    authorName: "Merve Öğretmen",
    authorRole: "Çocuk Gelişimi Zümre Başkanı",
    authorAvatarEmoji: "🌸",
    title: "🌸 4-5 Yaş Grubu İçin 'Duygu ve Değerler Çiçeği' Haftalık Etkinlik Şablonu & Gözlem Çizelgesi",
    content: "Kıymetli zümre arkadaşlarım, 4-5 yaş Gonca grubumuzda uyguladığımız duygu tanıma ve empati etkinliği şablonunu ve haftalık öğrenci gözlem formunu ekliyorum. Çocukların gün içindeki ruh hallerini çiçeğin yapraklarına boyamaları çok güzel sonuç verdi. Renkli çıktı alıp sınıflarınızda kullanabilirsiniz.",
    categoryTag: "Ders Planı & Form",
    createdAt: "Bugün, 10:15",
    isPinned: true,
    likesCount: 14,
    likedByMe: false,
    files: [
      {
        id: "file-cg-1",
        name: "4-5_Yas_Duygu_Cicegi_Etkinlik_Sablonu.pdf",
        size: "1.4 MB",
        type: "pdf",
        downloadCount: 42
      },
      {
        id: "file-cg-2",
        name: "Haftalik_Pedagojik_Gozlem_Formu.docx",
        size: "420 KB",
        type: "word",
        downloadCount: 28
      }
    ],
    comments: [
      {
        id: "c-cg-1",
        authorName: "Ayşe Gül Öğretmen",
        authorRole: "Okul Öncesi Eğitmeni",
        authorAvatarEmoji: "🌷",
        content: "Merve Hocam harika bir çalışma olmuş, dün kendi sınıfımda denedim ve çocuklar duygu yapraklarını heyecanla boyadılar. Emeğinize sağlık!",
        createdAt: "2 saat önce"
      }
    ]
  },
  {
    id: "post-cg-2",
    section: "cocuk-gelisimi",
    authorName: "Zehra Öğretmen",
    authorRole: "Gelişim ve Oyun Atölyesi Sorumlusu",
    authorAvatarEmoji: "🌼",
    title: "🎨 Duyusal Kum Havuzu & Doğal Ahşap Materyallerle Odaklanma Atölyesi Rehberi",
    content: "Sınıfımızda kurduğumuz duyusal kum ve çam kozalağı köşesinde hiperaktif ve dikkat dağınıklığı yaşayan çocukların odaklanma süreleri 15 dakikadan 35 dakikaya çıktı. Atölye kurulum listesini ve 10 farklı dokunma oyununu PDF olarak paylaşıyorum.",
    categoryTag: "Oyun & Atölye",
    createdAt: "Dün, 16:40",
    likesCount: 9,
    likedByMe: true,
    files: [
      {
        id: "file-cg-3",
        name: "Duyusal_Oyun_Atolyesi_Kurulum_Rehberi.pdf",
        size: "2.1 MB",
        type: "pdf",
        downloadCount: 35
      }
    ],
    comments: []
  },

  // --- KUR'AN-I KERİM ---
  {
    id: "post-qk-1",
    section: "kuran-kerim",
    authorName: "Zehra Hoca",
    authorRole: "Kur'an-ı Kerim Zümre Rehberi",
    authorAvatarEmoji: "🧕",
    title: "📖 Resimli Tecvid Kartları & Çocuklar İçin 10 Kısa Tekerleme Dokümanı",
    content: "Kıymetli Kur'an zümremiz, Medd-i Muttasıl, Medd-i Munfasıl, İhfa ve İklab kurallarını anlatan sevimli resimli flashcard setini hazırladım. A4 boyutunda renkli çıktı alıp lamine ederek sınıflarınızda tecvid panosuna asabilir veya tekerlemeleri ses dosyasından dinletebilirsiniz.",
    categoryTag: "Tecvid Materyali",
    createdAt: "Bugün, 09:30",
    isPinned: true,
    likesCount: 22,
    likedByMe: true,
    files: [
      {
        id: "file-qk-1",
        name: "Resimli_Tecvid_Flashcard_Seti_A4.pdf",
        size: "3.8 MB",
        type: "pdf",
        downloadCount: 76
      },
      {
        id: "file-qk-2",
        name: "Cocuklar_Icin_Tecvid_Tekerlemeleri_Talim.mp3",
        size: "4.2 MB",
        type: "audio",
        downloadCount: 64
      }
    ],
    comments: [
      {
        id: "c-qk-1",
        authorName: "Fatma Öğretmen",
        authorRole: "Hafızlık Zümresi",
        authorAvatarEmoji: "🌸",
        content: "Zehra Hocam özellikle İhfa tekerlemesini çocuklar hemen ezberledi, derste çok neşeli geçti. Çok teşekkürler.",
        createdAt: "3 saat önce"
      }
    ]
  },
  {
    id: "post-qk-2",
    section: "kuran-kerim",
    authorName: "Fatma Hoca",
    authorRole: "Hafızlık & Kıraat Eğitmeni",
    authorAvatarEmoji: "⭐",
    title: "⭐ 3 Aşamalı Hafızlık & Amme Cüzü Takip Çizelgesi (Ham - Has - Pişirme)",
    content: "Amme ve Tebareke cüzü ezberleyen talebelerimiz için Osmanlı usulü günlük 5 vakit ezber takip çizelgesi. Velilerimize de her cuma WhatsApp üzerinden imzalatıyoruz. Excel ve PDF olarak indirebilirsiniz.",
    categoryTag: "Ezber Çizelgesi",
    createdAt: "2 gün önce",
    likesCount: 17,
    likedByMe: false,
    files: [
      {
        id: "file-qk-3",
        name: "Osmanli_Usulu_Hafizlik_Takip_Cizelgesi.pdf",
        size: "1.2 MB",
        type: "pdf",
        downloadCount: 52
      },
      {
        id: "file-qk-4",
        name: "Ezber_Takip_Haftalik_Sablon.xlsx",
        size: "280 KB",
        type: "excel",
        downloadCount: 39
      }
    ],
    comments: []
  },

  // --- ÖĞRETMEN İSTİŞARE ---
  {
    id: "post-oi-1",
    section: "ogretmen-istisare",
    authorName: "Merve Öğretmen",
    authorRole: "Zümre Başkanı",
    authorAvatarEmoji: "🌹",
    title: "👩‍🏫 Sınıf İçi 'Barış Köşesi' Uygulaması ve Resimli Çatışma Çözme Yönergesi",
    content: "Oyuncak paylaşımında veya serbest etkinlik saatinde anlaşmazlık yaşayan yavrularımız için 'Gül Bahçesi Barış Köşesi' minderi ve kurallarını derledim. Öğrenciler birbirlerinin gözlerine bakarak hazırladığımız sembol kartlarıyla konuşuyor ve hızla barışıyorlar.",
    categoryTag: "Sınıf Yönetimi",
    createdAt: "Bugün, 11:20",
    isPinned: true,
    likesCount: 19,
    likedByMe: true,
    files: [
      {
        id: "file-oi-1",
        name: "Baris_Kosesi_Uygulama_Rehberi.pdf",
        size: "1.6 MB",
        type: "pdf",
        downloadCount: 47
      },
      {
        id: "file-oi-2",
        name: "Catisma_Cozme_Resimli_Diyalog_Kartlari.docx",
        size: "950 KB",
        type: "word",
        downloadCount: 31
      }
    ],
    comments: [
      {
        id: "c-oi-1",
        authorName: "Hatice Öğretmen",
        authorRole: "Rehberlik Danışmanı",
        authorAvatarEmoji: "💬",
        content: "Pedagojik olarak çok kıymetli bir yöntem. Özellikle 'Önce dinle, sonra duyguyu söyle' kuralı sınıfın genel iklimini çok rahatlatıyor.",
        createdAt: "1 saat önce"
      }
    ]
  },
  {
    id: "post-oi-2",
    section: "ogretmen-istisare",
    authorName: "Hatice Öğretmen",
    authorRole: "Rehberlik & Veli İletişim Koordinatörü",
    authorAvatarEmoji: "💬",
    title: "📱 1. Dönem Veli İletişim Bülteni Şablonları & Görüşme Tutanakları",
    content: "Hassas konularda velilerle yapılan birebir görüşmelerin kayıt altına alınması için MEB ve Gül Bahçesi standartlarına uygun veli görüşme formunu ekledim. Düzenlenebilir Word ve PowerPoint formatındadır.",
    categoryTag: "Veli İletişimi",
    createdAt: "3 gün önce",
    likesCount: 15,
    likedByMe: false,
    files: [
      {
        id: "file-oi-3",
        name: "Veli_Gorusme_Tutanak_Formu_2026.docx",
        size: "340 KB",
        type: "word",
        downloadCount: 58
      },
      {
        id: "file-oi-4",
        name: "Aylik_Veli_Bulteni_Tasarim_Sablonu.pptx",
        size: "2.4 MB",
        type: "powerpoint",
        downloadCount: 44
      }
    ],
    comments: []
  }
];

const STORAGE_KEY = "gulbahcesi_teacher_posts_v2";

export function loadTeacherPosts(): TeacherPost[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error("Failed to load teacher posts from storage", e);
  }
  return INITIAL_TEACHER_POSTS;
}

export function saveTeacherPosts(posts: TeacherPost[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (e) {
    console.error("Failed to save teacher posts to storage", e);
  }
}
