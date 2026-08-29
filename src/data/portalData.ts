import { 
  AgeMilestone, 
  ActivityPlan, 
  MeetingNote, 
  TajweedRule, 
  HafizSchedule, 
  ConsultationTopic, 
  MaterialItem, 
  ScheduleEntry, 
  AnnualEvent,
  NavCategory
} from "../types";

export const PORTAL_CATEGORIES: NavCategory[] = [
  {
    id: "cocuk-gelisimi",
    name: "🌸 Çocuk Gelişimi Zümresi",
    shortName: "Çocuk Gelişimi",
    icon: "Flower2",
    emoji: "🌸",
    description: "Gelişim dönemleri, pedagojik etkinlik planları, zümre toplantı notları ve oyun tabanlı öğrenme.",
    badge: "Zümre Aktif"
  },
  {
    id: "kuran-kerim",
    name: "📖 Kur'an-ı Kerim Zümresi",
    shortName: "Kur'an-ı Kerim",
    icon: "BookOpenCheck",
    emoji: "📖",
    description: "Tecvid kuralları, hafızlık takip programları, mahreç rehberleri ve değerlendirme raporları.",
    badge: "Programlar Güncel"
  },
  {
    id: "ogretmen-istisare",
    name: "👩‍🏫 Öğretmen İstişare",
    shortName: "Öğretmen İstişare",
    icon: "Users",
    emoji: "👩‍🏫",
    description: "Mesleki deneyim paylaşımı, sınıf yönetimi tavsiyeleri, vaka analizleri ve işbirliği panosu.",
    badge: "Yeni İstişareler"
  },
  {
    id: "ders-materyalleri",
    name: "📚 Ders Materyalleri",
    shortName: "Ders Materyalleri",
    icon: "FolderGit2",
    emoji: "📚",
    description: "Yazdırılabilir çalışma kağıtları, boyama ve etkinlik kartları, sertifikalar ve şablonlar.",
    badge: "150+ Materyal"
  },
  {
    id: "programlar",
    name: "📅 Programlar",
    shortName: "Programlar & Takvim",
    icon: "CalendarDays",
    emoji: "📅",
    description: "Haftalık ve aylık ders programları, zümre takvimleri ve yıllık tematik planlama.",
    badge: "2026-2027"
  },
  {
    id: "yonetici-analitik",
    name: "📊 Öğrenci Takip & Veritabanı",
    shortName: "Öğrenci Analitik & DB",
    icon: "BarChart3",
    emoji: "📊",
    description: "Canlı öğrenci tıklama/analitik kayıtları, gelen özel mektuplar, ödev atama ve Supabase veritabanı yönetimi.",
    badge: "Canlı Takip"
  }
];

export const INITIAL_AGE_MILESTONES: AgeMilestone[] = [
  {
    ageGroup: "3-4 Yaş (Tomurcuk Grubu)",
    title: "İlk Sosyalleşme ve Duyusal Keşif Dönemi",
    description: "Bireysellikten ilk akran etkileşimine geçiş, temel özbakım ve ritmik hareketlerin geliştiği dönem.",
    motorSkills: [
      "Tek ayak üzerinde kısa süre durabilir, çift ayakla zıplayabilir.",
      "Büyük boncukları ipe dizebilir, kalın boya kalemini kavrayabilir.",
      "Kendi montunun fermuarını çekmeyi deneyimler."
    ],
    cognitiveSkills: [
      "Temel renkleri (kırmızı, sarı, mavi, yeşil) ayırt eder ve adlandırır.",
      "3-4 parçalı basit yapbozları tamamlar.",
      "Büyük-küçük, az-çok kavramlarını anlar."
    ],
    socialEmotional: [
      "Paralel oyundan işbirlikli oyuna ilk adımları atar.",
      "Sıra bekleme kavramını oyunla öğrenir.",
      "Basit duyguları (mutlu, üzgün, şaşkın) yüz ifadelerinden tanır."
    ],
    languageSkills: [
      "3-4 kelimelik anlamlı cümleler kurar.",
      "Neden, nerede gibi sorular sorar.",
      "Kısa çocuk ilahilerini ve tekerlemeleri tekrar edebilir."
    ],
    recommendedActivities: [
      "Duyusal havuzda nesne arama oyunu",
      "Ritim çubuklarıyla ses ve tempo çalışması",
      "Paylaşma temalı kukla tiyatrosu"
    ]
  },
  {
    ageGroup: "4-5 Yaş (Gonca Grubu)",
    title: "Oyun, Hayal Gücü ve İnce Motor Gelişim Dönemi",
    description: "Sembolik oyunların zirvede olduğu, kural algısının pekiştiği ve el-göz koordinasyonunun hızlandığı evre.",
    motorSkills: [
      "Makasla düz ve kavisli çizgileri kesebilir.",
      "Düğme ilikleyip çözebilir, ayakkabısını cırt cırtlayabilir.",
      "Denge tahtasında kontrollü yürüyebilir."
    ],
    cognitiveSkills: [
      "1'den 10'a kadar nesneleri sayarak eşleştirir.",
      "Geometrik şekilleri (daire, kare, üçgen) tanır ve gruplar.",
      "Olay sıralaması (önce-sonra) yapabilir."
    ],
    socialEmotional: [
      "Arkadaşlarına yardım etmekten keyif alır.",
      "Grup kurallarına uymada daha istikrarlıdır.",
      "Empati kurma becerisi gelişmeye başlar."
    ],
    languageSkills: [
      "Geçmiş zamanı kullanarak gününü anlatabilir.",
      "Zıt kavramları (sıcak-soğuk, hızlı-yavaş) doğru kullanır.",
      "Harf seslerini ayırt etme oyunlarına ilgi gösterir."
    ],
    recommendedActivities: [
      "Hikaye tamamlama ve drama çalışması",
      "Kil ve oyun hamuruyla harf ve nesne modelleme",
      "Nezaket sözcükleri çiçeği panosu hazırlama"
    ]
  },
  {
    ageGroup: "5-6 Yaş (Gül Grubu - Okula Hazırlık)",
    title: "Bilişsel Olgunlaşma ve Dikkat Becerileri",
    description: "İlkokula ve Kur'an-ı Kerim eğitimine hazırlık, odaklanma süresinin uzadığı ve mantıksal çıkarım dönemi.",
    motorSkills: [
      "Kalemi doğru tutuş (tripod kavrama) ile kullanır.",
      "Karmaşık şekilleri kesip yapıştırabilir.",
      "İp atlayabilir ve hedefe top fırlatabilir."
    ],
    cognitiveSkills: [
      "1-20 arası ritmik sayar, basit örüntüleri devam ettirir.",
      "Ses-harf ilişkisini kavrar (fonolojik farkındalık).",
      "Problem çözme süreçlerinde farklı yollar önerir."
    ],
    socialEmotional: [
      "Uzun süreli grup oyunlarını kendi yönetebilir.",
      "Sorumluluk alma (sınıf nöbetçiliği vb.) bilinci yüksektir.",
      "Özdenetim ve duygu düzenleme mekanizmaları güçlenir."
    ],
    languageSkills: [
      "Zengin kelime dağarcığı ile ayrıntılı anlatım yapar.",
      "Tekerleme ve şiirleri eksiksiz ezberler.",
      "Harflerin mahreç seslerini taklit edebilir."
    ],
    recommendedActivities: [
      "Harf avcısı büyüteç oyunu",
      "Ahlaki değerler istasyon çalışması",
      "Haftalık bilim ve merak köşesi sunumları"
    ]
  }
];

export const INITIAL_ACTIVITY_PLANS: ActivityPlan[] = [
  {
    id: "act-1",
    title: "🌸 Gül Kokulu Sevgi Bahçesi (Empati ve Paylaşma)",
    targetAge: "4-5 Yaş",
    duration: "30-35 Dk",
    category: "degerler",
    goals: [
      "Arkadaşının duygusunu anlama ve yardımcı olma davranışını pekiştirmek.",
      "Nezaket ifadelerini (Lütfen, Teşekkür ederim, Özür dilerim) içselleştirmek.",
      "Grup içinde işbirliği duygusunu geliştirmek."
    ],
    materials: [
      "Renkli keçe çiçek yaprakları",
      "Büyük boy yeşil karton (Bahçe panosu)",
      "Gül esansı (Duyusal deneyim için)",
      "Sakinleştirici doğa fon müziği"
    ],
    steps: {
      intro: "Öğretmen hafif gül esansı sıkılmış sihirli bir tohum kutusu ile halıya oturur. Çocuklara: 'Bugün sınıfta kim bir arkadaşına gülümsedi veya yardım ettiyse bu tohum filizlenecek' denir.",
      main: "Her çocuk arkadaşına yaptığı güzel bir davranışı söyler ve bir çiçek yaprağı alır. Panodaki büyük bahçeye kendi ismini yapıştırarak bir buket oluşturur. Ardından 'Teşekkür Çemberi' oyunu oynanır.",
      conclusion: "Tüm sınıf el ele tutuşarak 'Sevgi Çemberi' tekerlemesini söyler ve birbirine 'İyi ki varsın arkadaşım' der."
    },
    teacherNotes: "Çekingen öğrencilerin ilk adımda arkadaşını seçmesine rehberlik edilmeli, zorlama yapılmamalıdır."
  },
  {
    id: "act-2",
    title: "🎈 Rengarenk Harf Balonları (Görsel & İşitsel Dikkat)",
    targetAge: "5-6 Yaş",
    duration: "40 Dk",
    category: "motor",
    goals: [
      "Harflerin başlangıç seslerini ayırt etme.",
      "El-göz koordinasyonu ve dikkat süresini artırma.",
      "Hızlı tepki verme ve yönergeleri takip etme."
    ],
    materials: [
      "Şişirilmiş renkli balonlar üzerinde harf etiketleri",
      "Uçuşan tül kumaşlar veya fly swatter (yumuşak vurucular)",
      "Ritim zili"
    ],
    steps: {
      intro: "Sınıfın ortasına harfli balonlar serpiştirilir. Öğretmen ses çıkaran bir zil çalarak oyunu başlatır.",
      main: "Öğretmen bir harfin sesini çıkarır (Örn: 'Beee' sesi). Çocuklar o harfi taşıyan balonu havada tutmaya çalışır, yere düşürmeden daire etrafında paslaşırlar.",
      conclusion: "Her çocuk kendi tuttuğu balonun üzerindeki harfle başlayan güzel bir kelime veya güzel ahlak davranışı söyler."
    },
    teacherNotes: "Sınıf ortamındaki sivri kenarlar önceden temizlenmeli, güvenli bir hareket alanı oluşturulmalıdır."
  },
  {
    id: "act-3",
    title: "🍃 Şükür Ağacı ve Doğayı Dinleme Atölyesi",
    targetAge: "3-5 Yaş",
    duration: "25 Dk",
    category: "sanat",
    goals: [
      "Sahip olunan nimetlerin farkına varma ve şükretme bilinci.",
      "Doğal malzemelerle dokunsal duyuları geliştirme.",
      "Boya ve yaprak baskısıyla estetik duyarlılık kazanma."
    ],
    materials: [
      "Bahçeden toplanmış kuru yapraklar ve kozalaklar",
      "Parmak boyası ve suluboya",
      "Kollu boyama önlükleri",
      "Ağaç gövdesi şablonu"
    ],
    steps: {
      intro: "Çocukların gözleri kapatılarak bir yaprak ve kozalağa dokunmaları sağlanır, 'Bu ne olabilir?' sorusuyla merak uyandırılır.",
      main: "Çocuklar yaprakları boyayarak büyük şükür ağacına baskı yaparlar. Her yaprakta 'Gözlerim için Elhamdülillah', 'Kuş sesleri için Elhamdülillah' gibi cümleler kurulur.",
      conclusion: "Hazırlanan Şükür Ağacı sınıfın en görünür yerine asılır ve gün boyu yapılan iyilikler bu ağaca eklenir."
    },
    teacherNotes: "Duygusal farkındalık anlarında çocukların doğal ifadelerine müdahale edilmeden not alınmalıdır."
  }
];

export const INITIAL_MEETING_NOTES: MeetingNote[] = [
  {
    id: "meet-1",
    category: "cocuk-gelisimi",
    title: "🌸 2026-2027 Güz Dönemi Çocuk Gelişimi Zümre Toplantısı",
    date: "15 Eylül 2026",
    term: "1. Dönem Zümre Kurulu",
    participants: ["Zeynep Öğretmen (Zümre Bşk.)", "Merve Öğretmen", "Fatma Öğretmen", "Elif Öğretmen"],
    agenda: [
      "Yeni dönem uyum haftası gözlem sonuçlarının değerlendirilmesi.",
      "3-6 yaş gruplarında oyun tabanlı değerler eğitimi müfredatının güncellenmesi.",
      "Dikkat ve odaklanma güçlüğü yaşayan öğrenciler için bireyselleştirilmiş etkinlik havuzu oluşturulması.",
      "Veli bilgilendirme bültenlerinin içerik planı."
    ],
    decisions: [
      "Uyum sürecinde ayrılık kaygısı yaşayan öğrenciler için 'Anne-Çocuk Gül Bahçesi Bahçe Saati' düzenlenmesine,",
      "Her ay belirlenen 1 değer (Paylaşma, Doğruluk, Sabır) için ortak materyal sandığı kurulmasına,",
      "Haftalık serbest zaman etkinliklerinde dijital ekran yerine ahşap ve doğal duyusal materyallerin ağırlıklı kullanılmasına oy birliğiyle karar verildi."
    ],
    actionItems: [
      { task: "Gonca Grubu için duyusal oyun istasyonlarının hazırlanması", assignee: "Merve Öğretmen", deadline: "22 Eylül 2026" },
      { task: "Aylık Veli İletişim Bülteni şablonunun oluşturulması", assignee: "Fatma Öğretmen", deadline: "25 Eylül 2026" },
      { task: "Gelişim Takip Çizelgelerinin sisteme yüklenmesi", assignee: "Elif Öğretmen", deadline: "30 Eylül 2026" }
    ]
  },
  {
    id: "meet-2",
    category: "kuran-kerim",
    title: "📖 Kur'an-ı Kerim Zümresi 1. Değerlendirme ve Tecvid Planlama",
    date: "28 Eylül 2026",
    term: "1. Dönem - Zümre 2",
    participants: ["Hülya Hoca (Zümre Bşk.)", "Ayşe Hoca", "Rumeysa Hoca", "Betül Hoca"],
    agenda: [
      "Elif-Ba'dan Kur'an-ı Kerim'e geçiş aşamasındaki öğrencilerin mahreç ve harf pekiştirmeleri.",
      "Medd kuralları ve İdgam çeşitlerinin kodlama/tekerleme yöntemiyle öğretimi.",
      "Hafızlık hazırlık grubunun günlük sayfa ve ezber tekrar takip çizelgelerinin standardizasyonu.",
      "Motivasyon tacı ve 'Kur'an'a Geçtim' merasim takviminin belirlenmesi."
    ],
    decisions: [
      "Tecvid kurallarının renkli görsel kartlar ve interaktif hikayelerle anlatılmasına,",
      "Hafızlık öğrencilerinde 'Dinleme-Okuma-Tekrar' 3 aşamalı periyot sisteminin uygulanmasına,",
      "Mahreç güçlüğü çeken öğrencilere yönelik haftada 2 seans 15'er dakikalık birebir ayna çalışması yapılmasına karar verildi."
    ],
    actionItems: [
      { task: "Tecvid Kuralı Hikaye Kartlarının basımı ve dijital arşive eklenmesi", assignee: "Ayşe Hoca", deadline: "5 Ekim 2026" },
      { task: "Hafızlık Takip Çizelgesi şablonunun zümreye dağıtılması", assignee: "Rumeysa Hoca", deadline: "3 Ekim 2026" }
    ]
  }
];

export const INITIAL_TAJWEED_RULES: TajweedRule[] = [
  {
    id: "medd-i-tabii",
    name: "Medd-i Tabii (Doğal Uzatma)",
    arabicName: "المد الطبيعي",
    definition: "Harf-i med (vav, ya, elif) bulunup sonrasında sebeb-i med bulunmadığı durumlarda harfin 1 elif miktarı uzatılmasıdır.",
    howToApply: "Harf 1 parmak kaldırıp indirecek süre (yaklaşık 1 saniye) tatlı bir tonla uzatılır. Aşırı çekilmez.",
    rhyme: "Harfi uzatır Vav, Ya, Elif, / Bir elif miktarı yeter pek latif!",
    examples: [
      { arabic: "قَالَ", transcription: "Kâle", explanation: "Kaf harfi elif ile 1 elif uzatılır." },
      { arabic: "يَقُولُ", transcription: "Yekûlü", explanation: "Kaf harfi vav ile, lam harfi vav ile uzatılır." },
      { arabic: "قِيلَ", transcription: "Kîle", explanation: "Kaf harfi esreli ya ile 1 elif uzatılır." }
    ],
    commonMistakes: "1 eliften fazla (aşırı) uzatmak veya hiç uzatmayıp harekeli gibi hızlı okumak.",
    activityIdea: "1 Elif Treni: Çocuklar parmaklarını lokomotif gibi kaldırıp indirerek uzatma süresini hissederler."
  },
  {
    id: "medd-i-muttasil",
    name: "Medd-i Muttasıl (Bitişik Uzatma)",
    arabicName: "المد المتصل",
    definition: "Harf-i medden sonra sebeb-i medden hemze (küçük kırık hemze) AYNI KELİMEDE yan yana geldiğinde oluşur.",
    howToApply: "Vaciptir. Asım kıraatinde 4 elif miktarı (yaklaşık 3-4 saniye) kuvvetli bir şekilde uzatılır.",
    rhyme: "Hemze ile med harfi aynı evde buluştu, / Dört eliflik güzel bir nehir gibi aktı coştu!",
    examples: [
      { arabic: "جَاءَ", transcription: "Cââââe", explanation: "Elif ve hemze aynı 'Câe' kelimesindedir, 4 elif uzatılır." },
      { arabic: "سُوٓءَ", transcription: "Sûûûûe", explanation: "Vav ve hemze aynı kelimededir." },
      { arabic: "سِيٓئَتْ", transcription: "Sîîîît", explanation: "Ya ve hemze aynı kelimededir." }
    ],
    commonMistakes: "Uzatmayı yarıda kesmek veya kelimeyi ikiye bölerek hecelemek.",
    activityIdea: "Gökkuşağı Yolu: Çocuklar 4 parmaklarını masaya sırayla koyarak gökkuşağını çizer."
  },
  {
    id: "medd-i-munfasil",
    name: "Medd-i Munfasıl (Ayrı Uzatma)",
    arabicName: "المد المنفصل",
    definition: "Harf-i med bir kelimenin sonunda, sebeb-i med olan uzun hemze ise takip eden kelimenin başında geldiğinde oluşur.",
    howToApply: "Caizdir. Asım kıraati Tarik-i Şatıbiyye'de 4 elif miktarı uzatılır (Hadr okuyuşunda 1-2 elif caizdir).",
    rhyme: "Biri bir kelimede, diğeri öbür kapıda, / Munfasıl derler bu latif uzatmaya!",
    examples: [
      { arabic: "يَٓا اَيُّهَا", transcription: "Yââââ eyyühe", explanation: "'Yâ' kelimesi med harfiyle bitmiş, 'Eyyühe' kelimesi hemze ile başlamıştır." },
      { arabic: "قُوٓا اَنْفُسَكُمْ", transcription: "Kûûûû enfüseküm", explanation: "'Kû' kelimesi vav ile bitmiş, 'Enfüseküm' hemze ile başlamıştır." }
    ],
    commonMistakes: "Muttasıl ile karıştırmak; iki kelimeyi birbirinden koparıp nefes almak.",
    activityIdea: "Köprü Kurma Oyunu: İki ada arasına 4 adımlık köprü taşları yerleştirilir."
  },
  {
    id: "ihfa",
    name: "İhfâ (Gizleme ve Genizden Ses Çıkarma)",
    arabicName: "الإخفاء",
    definition: "Tenvin veya sakin nûn'dan sonra 15 ihfâ harfinden (ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك) biri gelirse, nun sesi genize gizlenerek 1.5 elif tutulur.",
    howToApply: "Dil damağa tam yapıştırılmaz, sesin bir kısmı burun boşluğundan (gunne) 1.5 elif miktarı verilerek geçirilir.",
    rhyme: "On beş harfe rastlayınca nun sesi saklanır, / Tatlı bir vızıltıyla genizden yankılanır!",
    examples: [
      { arabic: "مِنْ قَبْلُ", transcription: "Min... kablü", explanation: "Sakin nun'dan sonra Kaf harfi gelmiştir." },
      { arabic: "اَنْزَلْنَا", transcription: "En...zelnâ", explanation: "Sakin nun'dan sonra Ze harfi gelmiştir." },
      { arabic: "جَنَّاتٍ تَجْرِي", transcription: "Cennâtin... tecrî", explanation: "Tenvinden sonra Te harfi gelmiştir." }
    ],
    commonMistakes: "Nun sesini tamamen izhar gibi net okumak veya harfi tamamen yutmak.",
    activityIdea: "Gizli Kutu Oyunu: Genizden çıkan sesi arı vızıltısı gibi hissetmek için burun kemiğine hafifçe dokunulur."
  },
  {
    id: "iklab",
    name: "İklâb (Çevirme - B Harfine Dönüştürme)",
    arabicName: "الإقلاب",
    definition: "Tenvin veya sakin nûn'dan sonra 'Bâ' (ب) harfi gelirse, nun sesi 'Mim' (م) sesine çevrilir ve dudaklar hafifçe kapatılarak gunneli okunur.",
    howToApply: "Dudaklar birbirine bastırılmadan mim sesi verilir, 1.5 elif miktarı tutulur (Örneklerde küçük mim harfi bulunur).",
    rhyme: "Sakin nun Bâ ile karşılaştığı an, / Mim sesine dönüşür, gül kokar her yan!",
    examples: [
      { arabic: "مِنْ بَعْدِ", transcription: "Mim... ba'di", explanation: "Sakin nun, Ba harfinden önce Mim sesine döner." },
      { arabic: "سَمِيعٌ بَصِيرٌ", transcription: "Semî'um... basîr", explanation: "Tenvin, Ba harfinden önce Mim sesine çevrilir." }
    ],
    commonMistakes: "Dudakları aşırı sıkarak mim sesini sertleştirmek.",
    activityIdea: "Sihirli Şapka: Nun harfi şapkasını giyip Mim'e dönüşür!"
  },
  {
    id: "kalkale",
    name: "Kalkale (Kuvvetli Ses Vurgusu / Yankı)",
    arabicName: "القلقلة",
    definition: "Kutbu Cedin (ق ط ب ج د) harfleri cezimli (sakin) veya vakıf halinde durulduğunda sarsılarak ve yankılanarak okunur.",
    howToApply: "Harfin mahreci kuvvetle vurulup hemen geri çekilir, ses tok bir yankı yapar.",
    rhyme: "Kaf, Tı, Be, Cim, Dal geldi cezimli olunca, / Top gibi seker ses, neşeyle yankılanınca!",
    examples: [
      { arabic: "اَلْفَلَقِ", transcription: "El-felak(k)", explanation: "Vakıf halinde Kaf harfinde kuvvetli kalkale yapılır." },
      { arabic: "اَحَدٌ ۜ", transcription: "Ehad(d)", explanation: "İhlas suresi sonunda Dal harfinde durulduğunda kalkale yapılır." },
      { arabic: "حَبْلٌ", transcription: "Hablün", explanation: "Cezimli Be harfinde sarsma yapılır." }
    ],
    commonMistakes: "Kalkale yaparken harfe hareke (e, i, ü gibi) katmak.",
    activityIdea: "Zıp Zıp Top: Çocuklar topu yere vurduğunda çıkan 'tok' sesi taklit ederler."
  }
];

export const INITIAL_HAFIZ_PROGRAMS: HafizSchedule[] = [
  {
    id: "hafiz-1",
    stageName: "1. Aşama: Hafızlığa Hazırlık ve Temel Ezber (Cüz 30 / Amme Cüzü)",
    targetAudience: "Elif-Ba'yı tamamlayıp akıcı Kur'an okuyan öğrenciler",
    weeklyTarget: "Haftada 2 sayfa veya 3 kısa sure sağlam ezber + Tecvid tatbiki",
    dailyRoutine: [
      { time: "09:00 - 09:40", activity: "Dünün Ezberinin Hocaya Verilmesi (Has Dinleme)" },
      { time: "10:00 - 11:00", activity: "Yeni Sayfanın Yüzünden 10 Defa Mahreçli Okunması (Ham Hazırlık)" },
      { time: "11:15 - 12:00", activity: "Ayet Ayet Ezberleme & Birleştirme Çalışması" },
      { time: "14:00 - 15:00", activity: "Eski Ezberlerin (Dönüş Cüzlerinin) Arkadaşla Karşılıklı Tekrarı" }
    ],
    repetitionTechnique: "10x Yüzünden + 5x Dinleme + Ayet Ayet Bloklama (1. Ayet ezberlenir, 2. ezberlenip 1 ile bağlanır).",
    motivationTip: "Her tamamlanan sure için 'Hafızlık Ağacı'na bir yıldız yapıştırılır, 30. Cüz bitiminde taç takılır."
  },
  {
    id: "hafiz-2",
    stageName: "2. Aşama: Periyot Sistemi ile Hafızlık (Klasik Osmanlı Usulü)",
    targetAudience: "Amme cüzünü tamamlayıp her cüzün son sayfalarından başlayan öğrenciler",
    weeklyTarget: "Haftada 5 gün yeni sayfa (Ham) + 1 cüz dönüş (Has)",
    dailyRoutine: [
      { time: "Sabah İlk Saat", activity: "Yeni Ham Sayfanın Zihnin En Duru Halinde Hocaya Okunması" },
      { time: "Kuşluk Vakti", activity: "Dünün Sayfası + Önceki Günlerin Sağlamlaştırılması (Pişirme)" },
      { time: "Öğleden Sonra", activity: "Yarınki Ham Sayfanın Yüzünden 15 Kez Tecvidli Talimi" },
      { time: "İkindi Sonrası", activity: "Cüz Tekrarı (Has) ve Hata Analizi" }
    ],
    repetitionTechnique: "Zincir Kuralı: Yeni sayfa verilmeden önce son 5 sayfa arka arkaya hatasız dinletilir.",
    motivationTip: "Sayfa tamamlama rozetleri ve haftanın 'En İstikrarlı Hafız Adayı' beratı takdim edilir."
  }
];

export const INITIAL_CONSULTATIONS: ConsultationTopic[] = [
  {
    id: "cons-1",
    title: "Sınıf içi odaklanma süresi kısa olan ve arkadaşlarıyla sürekli konuşan 5 yaş öğrencisi",
    author: "Zeynep Öğretmen",
    role: "Okul Öncesi Zümresi",
    date: "Bugün 10:45",
    category: "sinif-yonetimi",
    problem: "Öğrencimiz grup etkinliklerinde 5 dakikadan sonra dikkatini kaybediyor, oturduğu yerden kalkıp arkadaşlarının dikkatini dağıtıyor. Nasıl bir sınıf içi yöntem izlemeliyim?",
    expertAdvice: "5 yaş grubu için ortalama odaklanma süresi 10-15 dakikadır. Bu yaştaki yüksek enerjili çocuklar için 'Özel Sorumluluk Verme' (Materyal dağıtıcı, şarkı başlatıcı) ve 'Mikro-Hareket Molaları' (Örn: Parmak oyunları, esneme tekerlemeleri) en etkili yöntemdir.",
    peerComments: [
      {
        id: "c-1",
        author: "Merve Öğretmen",
        role: "Gül Bahçesi Zümre Bşk.",
        comment: "Hocam ben masasına dokunsal bir duyusal yastık koydum ve her 7 dakikada bir 'Heykel Olma Oyunu' tekerlemesiyle tüm sınıfı hareketlendirip tekrar topluyorum, inanılmaz rahatlattı.",
        date: "Bugün 11:20",
        likes: 12
      },
      {
        id: "c-2",
        author: "Hülya Hoca",
        role: "Kur'an Zümresi",
        comment: "Öğrenciye birebir göz teması kurarak kısa yönergeler vermek ve başardığında 'Gülümseme Kartı' vermek çok işe yarıyor.",
        date: "Bugün 12:05",
        likes: 8
      }
    ],
    aiAnalysis: "Gül Bahçesi AI Değerlendirmesi: Kinestetik öğrenme stiline sahip bir öğrenci profili. 1) Sınıfta oturma düzenini öğretmene yakın ve hareketli materyallerden uzak bir noktaya alınız. 2) Görev kartları hazırlayınız. 3) Sürekli 'otur' uyarısı yerine pozitif yönlendirme kullanınız ('Bakalım kim en sessiz çiçek gibi durabiliyor').",
    tags: ["Dikkat ve Odak", "5 Yaş", "Sınıf Yönetimi", "Hareketli Çocuklar"]
  },
  {
    id: "cons-2",
    title: "Kur'an harflerini öğrenirken benzer harfleri (Ha, Hı, Cim vb.) karıştıran öğrenciler için görselleştirme",
    author: "Betül Hoca",
    role: "Kur'an-ı Kerim Zümresi",
    date: "Dün 14:15",
    category: "motivasyon",
    problem: "Öğrencilerimiz Cim, Ha ve Hı harflerinin noktalarını ve mahreçlerini karıştırıyorlar. Akılda kalıcı hikayeleştirme veya görsel materyal tavsiyeniz var mıdır?",
    expertAdvice: "Nokta hikayesi metodunu kullanabilirsiniz: Cim harfinin karnında bir elma var (noktası karnında), Hı harfinin başında bir taç/şapka var (noktası üstünde), Ha harfi ise tertemiz hiçbir lekesi yok ve ferah bir nefes çıkarır.",
    peerComments: [
      {
        id: "c-3",
        author: "Ayşe Hoca",
        role: "Kur'an Zümresi",
        comment: "Biz keçe üzerinde harf kuklaları yaptık hocam. Cim amca acıkmış noktasını yemiş karnında kalmış diyerek anlattık, 4 yaş grubu bile 1 günde kavradı!",
        date: "Dün 16:30",
        likes: 19
      }
    ],
    aiAnalysis: "Gül Bahçesi AI Değerlendirmesi: Harf benzerlikleri somutlaştırma ve duyusal dokunma ile en hızlı şekilde çözülür. 'Ders Materyalleri' bölümündeki Harf Eşleştirme Kartlarını yazdırabilir veya Elif-Ba Boyama Şablonunu kullanabilirsiniz.",
    tags: ["Harf Eğitimi", "Elif-Ba", "Görsel Hafıza", "Mahreç"]
  }
];

export const INITIAL_MATERIALS: MaterialItem[] = [
  {
    id: "mat-1",
    title: "🌸 Gül Bahçesi Haftanın Yıldızı & Başarı Belgesi",
    category: "belge-sertifika",
    ageGroup: "Tüm Yaş Grupları",
    description: "Öğrencilerin ahlaki gelişimini, düzenini ve gayretini ödüllendiren renkli, yazdırılabilir takdir sertifikası.",
    downloadsCount: 342,
    featured: true,
    contentDetails: {
      instructions: "A4 boyutunda kuşe veya kalın kağıda renkli çıktı alınız. Öğrenci ismi ve kazanılan erdem alanını el yazısıyla doldurunuz.",
      items: [
        "Öğrenci Adı Soyadı",
        "Örnek Davranış: Arkadaşlarına Sevgi ve Nezaketle Yaklaşma",
        "Tarih ve Zümre Öğretmeni İmzası",
        "Gül Bahçesi Başarı Rozeti"
      ],
      printableText: "GÜL BAHÇESİ ÖĞRETMEN PORTALI - BAŞARI BELGESİ\nBu belge, sergilediği örnek ahlak, gayret ve nezaketi sebebiyle öğrencimize takdim edilmiştir."
    }
  },
  {
    id: "mat-2",
    title: "📖 Renkli Tecvid Kuralı & Mahreç Eşleştirme Kartları",
    category: "tecvid-karti",
    ageGroup: "6-10 Yaş / İlkokul",
    description: "Medd-i Muttasıl, Medd-i Munfasıl, İhfa, İklab ve Kalkale kurallarını içeren 12 adet resimli hafıza kartı seti.",
    downloadsCount: 520,
    featured: true,
    contentDetails: {
      instructions: "Kartları kenar çizgilerinden kesip lamine ediniz. Grup oyunlarında veya ders sonu 5 dakikalık hızlı soru-cevap yarışmalarında kullanınız.",
      items: [
        "12 Adet Renkli Kural Kartı",
        "Arapça Örnek Kelimeler ve Anlamları",
        "Uzatma ve Tutma Süresi Göstergeleri"
      ],
      printableText: "TECVİD HAFIZA KARTLARI\n1. Medd-i Muttasıl -> 4 Elif (Hemze aynı kelimede)\n2. İklab -> Sakin Nun'u Mim'e Çevirme\n3. Kalkale -> Kutbu Cedin (Sarsma)"
    }
  },
  {
    id: "mat-3",
    title: "🎨 Sevimli Elif-Ba Harf Boyama & Çizgi Tamamlama Kağıdı",
    category: "boyama",
    ageGroup: "4-6 Yaş",
    description: "Harflerin baştaki, ortadaki ve sondaki yazılışlarını sevimli çiçek ve meyve figürleriyle birleştiren boyama sayfaları.",
    downloadsCount: 615,
    featured: true,
    contentDetails: {
      instructions: "Çocuklara parmak boyası, pastel boya veya simli kalemler vererek harflerin üzerinden çizgi yönünde geçmelerini sağlayınız.",
      items: [
        "Elif'ten Ye'ye 28 Harf Çizim Sayfası",
        "Kesik Çizgilerle Yazma Alıştırması",
        "Harfin Sesiyle Başlayan Görsel Boyaması"
      ]
    }
  },
  {
    id: "mat-4",
    title: "🕊️ Değerler Eğitimi: 'Doğruluk ve Güven' Hikaye Kartı",
    category: "degerler-hikayesi",
    ageGroup: "5-8 Yaş",
    description: "Peygamber Efendimiz'in (s.a.v.) 'El-Emin' vasfını anlatan, 4 sahnelik drama ve sohbet yönlendirici resimli hikaye kartı.",
    downloadsCount: 289,
    contentDetails: {
      instructions: "Hikaye halkasında öğrencilere gösterilerek okunur. Ardından 'Sen olsaydın ne yapardın?' soru-cevap oturumu yapılır.",
      items: [
        "Sahne 1: Bahçede Bulunan Kayıp Kuş",
        "Sahne 2: Sahibini Arayan Küçük Gül",
        "Sahne 3: Emaneti Teslim Etmenin Mutluluğu",
        "Öğretmen Soru Yönergesi"
      ]
    }
  },
  {
    id: "mat-5",
    title: "📝 Haftalık Hafızlık ve Sure Ezber Takip Çizelgesi",
    category: "calisma-kagidi",
    ageGroup: "Tüm Yaş Grupları",
    description: "Günlük dinleme, yüzünden okuma sayısı, has ve ham sayfa takibini tek sayfada toplayan veli onaylı takip formu.",
    downloadsCount: 470,
    contentDetails: {
      instructions: "Her hafta başında öğrenciye verilir. Her gün hocaya okunan ve evde tekrar edilen bölümler işaretlenip veli imzası alınır.",
      items: [
        "Pazartesi-Cuma Günlük Takip Tablosu",
        "Haftalık Hedef Sayfa / Sure Kutusu",
        "Hoca Değerlendirme Notu (Pekiyi, İyi, Geliştirilmeli)",
        "Veli Görüş Alanı"
      ]
    }
  }
];

export const INITIAL_SCHEDULE: ScheduleEntry[] = [
  { id: "sch-1", day: "Pazartesi", timeSlot: "09:00 - 09:45", courseName: "🌸 Güne Başlama & Sevgi Çemberi", gradeOrGroup: "Gül Grubu (5 Yaş)", teacher: "Zeynep Öğretmen", classroom: "Gül Sınıfı", color: "bg-rose-50 border-rose-200 text-rose-800" },
  { id: "sch-2", day: "Pazartesi", timeSlot: "10:00 - 10:45", courseName: "📖 Kur'an-ı Kerim & Elif-Ba Talimi", gradeOrGroup: "Gül Grubu", teacher: "Hülya Hoca", classroom: "Maneviyat Odası", color: "bg-emerald-50 border-emerald-200 text-emerald-800" },
  { id: "sch-3", day: "Pazartesi", timeSlot: "11:00 - 11:45", courseName: "🎨 Duyusal Atölye & Oyun Saati", gradeOrGroup: "Gonca Grubu (4 Yaş)", teacher: "Merve Öğretmen", classroom: "Sanat Odası", color: "bg-amber-50 border-amber-200 text-amber-800" },
  { id: "sch-4", day: "Salı", timeSlot: "09:00 - 09:45", courseName: "📖 Tecvid Kuralları & Mahreç", gradeOrGroup: "İlkokul Hazırlık", teacher: "Ayşe Hoca", classroom: "Maneviyat Odası", color: "bg-emerald-50 border-emerald-200 text-emerald-800" },
  { id: "sch-5", day: "Salı", timeSlot: "10:00 - 10:45", courseName: "🕊️ Değerler Eğitimi & Ahlak Hikayesi", gradeOrGroup: "Tomurcuk Grubu (3 Yaş)", teacher: "Fatma Öğretmen", classroom: "Tomurcuk Sınıfı", color: "bg-purple-50 border-purple-200 text-purple-800" },
  { id: "sch-6", day: "Çarşamba", timeSlot: "13:30 - 14:30", courseName: "👩‍🏫 Haftalık Zümre İstişare Toplantısı", gradeOrGroup: "Tüm Öğretmenler", teacher: "Zümre Kurulu", classroom: "Öğretmenler Odası", color: "bg-blue-50 border-blue-200 text-blue-800" },
  { id: "sch-7", day: "Perşembe", timeSlot: "09:00 - 09:45", courseName: "🎵 Çocuk İlahileri & Ritim Çubukları", gradeOrGroup: "Tüm Gruplar", teacher: "Elif Öğretmen", classroom: "Müzik Salonu", color: "bg-pink-50 border-pink-200 text-pink-800" },
  { id: "sch-8", day: "Cuma", timeSlot: "10:30 - 11:30", courseName: "🌹 Cuma Bereketi & Sadaka Kumbarası", gradeOrGroup: "Tüm Okul", teacher: "Tüm Öğretmenler", classroom: "Ana Bahçe", color: "bg-rose-100 border-rose-300 text-rose-900" }
];

export const INITIAL_ANNUAL_EVENTS: AnnualEvent[] = [
  { id: "ev-1", month: "Eylül", title: "🌹 Gül Bahçesi Açılış & Uyum Haftası", type: "etkinlik", dateRange: "15 - 19 Eylül", description: "Çocukların okula ve arkadaşlarına sıcak uyumunu sağlayan tanışma oyunları ve veli oryantasyonu.", targetGroup: "Tüm Gruplar" },
  { id: "ev-2", month: "Ekim", title: "📖 1. Dönem Kur'an Zümresi İstişare & Tecvid Çalıştayı", type: "zumre", dateRange: "10 Ekim", description: "Yıllık ezber ve talim programlarının incelenmesi, yeni materyallerin tanıtımı.", targetGroup: "Öğretmenler" },
  { id: "ev-3", month: "Kasım", title: "🕊️ Mevlid-i Nebi Haftası Etkinlikleri & Salavat Çiçekleri", type: "dini-gun", dateRange: "12 - 18 Kasım", description: "Peygamber Efendimiz'in güzel ahlakını anlatan sergi, tiyatro ve salavat çiçeği panoları.", targetGroup: "Tüm Okul & Veliler" },
  { id: "ev-4", month: "Aralık", title: "👩‍🏫 'Çocukta Pozitif Disiplin' Veli & Öğretmen Semineri", type: "seminer", dateRange: "20 Aralık", description: "Uzman pedagog eşliğinde sınır koyma, öfke yönetimi ve sevgi dili semineri.", targetGroup: "Öğretmenler & Veliler" },
  { id: "ev-5", month: "Ocak", title: "👑 1. Dönem Kur'an'a Geçiş & Taç Takma Merasimi", type: "etkinlik", dateRange: "15 Ocak", description: "Elif-Ba'yı tamamlayıp Kur'an-ı Kerim'e geçen öğrencilerimizin tebrik programı.", targetGroup: "Öğrenciler & Veliler" },
  { id: "ev-6", month: "Ramazan", title: "🌙 Gül Bahçesi Ramazan Sandığı & İyilik Günlüğü", type: "dini-gun", dateRange: "Tüm Ay Boyunca", description: "Ramazan fenerleri yapımı, mini iftarlar, sadaka kumbaraları ve her güne bir ayet kartı.", targetGroup: "Tüm Okul" }
];

export const CATEGORY_PROMPT_SUGGESTIONS: Record<string, string[]> = {
  "cocuk-gelisimi": [
    "4-5 yaş grubu için paylaşma ve sabır konulu 30 dakikalık oyun planı hazırla",
    "Sınıfta dikkatini toparlamakta zorlanan bir çocuk için gözlem formu oluştur",
    "Güz dönemi 2. zümre toplantısı için örnek gündem ve karar tutanağı yaz",
    "İnce motor becerilerini geliştiren 3 farklı doğal materyal oyunu öner"
  ],
  "kuran-kerim": [
    "Medd-i Muttasıl kuralını 5-6 yaşa anlatacak tekerleme ve etkinlik kağıdı üret",
    "Hafızlık hazırlık öğrencisi için haftalık 3 aşamalı takip çizelgesi hazırla",
    "İhfa ile İzhar arasındaki farkı gösteren örnek kelimeler ve ders planı hazırla",
    "Kur'an okumaya yeni geçen öğrenciler için motivasyon ve ödül sistemi tasarla"
  ],
  "ogretmen-istisare": [
    "Çocuğu hakkında sürekli mükemmeliyetçi beklentisi olan veli ile görüşme rehberi",
    "Sınıfta birden öfkelenen veya ağlayan çocuğu sakinleştirme adımları",
    "Ders başlangıcında tüm sınıfın dikkatini toplayacak 3 sihirli tekerleme ve oyun",
    "Zümre öğretmenleri arasında materyal ve ders paylaşımını artıracak yöntemler"
  ],
  "ders-materyalleri": [
    "Okul öncesi için renkli 'Haftanın En Nezaketli Öğrencisi' belgesi metni üret",
    "Kalkale harfleri (Kutbu Cedin) için eğlenceli eşleştirme çalışma kağıdı tasarla",
    "Yardımlaşma konulu 4 sahneli kısa drama ve hikaye kartı yaz",
    "Elif-Ba harflerini pekiştiren labirent ve boyama etkinliği yönergesi hazırla"
  ],
  "programlar": [
    "Haftalık 20 saatlik okul öncesi değerler ve Kur'an ders programı şablonu oluştur",
    "Yıllık Belirli Gün ve Haftalar ile Dini Günler takvimini listele",
    "Aylık Zümre Toplantı ve Değerlendirme Takvimi taslağı çıkar",
    "Ramazan ayı için 30 günlük Gül Bahçesi etkinlik takvimi hazırla"
  ]
};
