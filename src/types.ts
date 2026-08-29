export type CategoryId = 
  | "cocuk-gelisimi" 
  | "kuran-kerim" 
  | "ogretmen-istisare" 
  | "ders-materyalleri" 
  | "programlar"
  | "yonetici-analitik";

export interface NavCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  icon: string;
  emoji: string;
  description: string;
  badge?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  categoryContext?: CategoryId;
  suggestedActions?: string[];
}

export interface AgeMilestone {
  ageGroup: string;
  title: string;
  description: string;
  motorSkills: string[];
  cognitiveSkills: string[];
  socialEmotional: string[];
  languageSkills: string[];
  recommendedActivities: string[];
}

export interface ActivityPlan {
  id: string;
  title: string;
  targetAge: string;
  duration: string;
  category: "motor" | "degerler" | "sosyal" | "sanat" | "ritim";
  goals: string[];
  materials: string[];
  steps: {
    intro: string;
    main: string;
    conclusion: string;
  };
  teacherNotes: string;
}

export interface MeetingNote {
  id: string;
  category: CategoryId;
  title: string;
  date: string;
  term: string;
  participants: string[];
  agenda: string[];
  decisions: string[];
  actionItems: { task: string; assignee: string; deadline: string }[];
}

export interface TajweedRule {
  id: string;
  name: string;
  arabicName: string;
  definition: string;
  howToApply: string;
  rhyme: string;
  examples: {
    arabic: string;
    transcription: string;
    explanation: string;
  }[];
  commonMistakes: string;
  activityIdea: string;
}

export interface HafizSchedule {
  id: string;
  stageName: string;
  targetAudience: string;
  dailyRoutine: { time: string; activity: string }[];
  weeklyTarget: string;
  repetitionTechnique: string;
  motivationTip: string;
}

export interface ConsultationTopic {
  id: string;
  title: string;
  author: string;
  role: string;
  date: string;
  category: "sinif-yonetimi" | "veli-iletisimi" | "ozel-durumlar" | "motivasyon";
  problem: string;
  expertAdvice: string;
  peerComments: { id: string; author: string; role: string; comment: string; date: string; likes: number }[];
  aiAnalysis?: string;
  tags: string[];
}

export interface MaterialItem {
  id: string;
  title: string;
  category: "calisma-kagidi" | "tecvid-karti" | "boyama" | "degerler-hikayesi" | "belge-sertifika" | "oyun-karti";
  ageGroup: string;
  description: string;
  previewUrl?: string;
  contentDetails: {
    instructions: string;
    items?: string[];
    printableText?: string;
  };
  downloadsCount: number;
  featured?: boolean;
}

export interface ScheduleEntry {
  id: string;
  day: "Pazartesi" | "Salı" | "Çarşamba" | "Perşembe" | "Cuma";
  timeSlot: string;
  courseName: string;
  gradeOrGroup: string;
  teacher: string;
  classroom: string;
  notes?: string;
  color: string;
}

export interface AnnualEvent {
  id: string;
  month: string;
  title: string;
  type: "dini-gun" | "zumre" | "etkinlik" | "seminer" | "tatil";
  dateRange: string;
  description: string;
  targetGroup: string;
}

export type UserRole = "guest" | "teacher" | "student";

export interface StudentUser {
  id: string;
  username: string;
  avatar: "rose" | "tulip" | "daisy" | "violet" | "sunflower" | "star";
  createdAt: string;
  lastLogin?: string;
  starsCount?: number;
}

export interface StudentActivityLog {
  id: string;
  student_username: string;
  action_type: "view" | "click" | "complete" | "game_played" | "homework_done" | "material_download";
  item_id: string;
  item_title: string;
  category: string;
  details?: Record<string, any>;
  created_at: string;
}

export interface StudentMessage {
  id: string;
  student_username: string;
  message_code: string;
  message_text: string;
  teacher_reply?: string;
  is_read: boolean;
  replied_at?: string;
  created_at: string;
}

export interface HomeworkItem {
  id: string;
  title: string;
  description: string;
  category: "kuran" | "degerler" | "motor" | "oyun" | "resim";
  age_group: string;
  due_date: string;
  stars: number;
  is_active: boolean;
  is_completed?: boolean;
}

export interface InteractiveToolItem {
  id: string;
  title: string;
  description: string;
  tool_type: "game" | "coloring" | "audio_story" | "tecvid_flashcard" | "puzzle";
  age_group: string;
  config?: any;
  views_count: number;
}

export type TeacherPostCategory = "kuran-kerim" | "ogretmen-istisare" | "cocuk-gelisimi";

export interface TeacherSharedFile {
  id: string;
  name: string;
  size: string;
  type: "pdf" | "word" | "excel" | "powerpoint" | "image" | "audio" | "archive" | "document";
  dataUrl?: string;
  downloadCount?: number;
  previewUrl?: string;
}

export interface TeacherPostComment {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatarEmoji?: string;
  content: string;
  createdAt: string;
}

export interface TeacherPost {
  id: string;
  section: TeacherPostCategory;
  authorName: string;
  authorRole: string;
  authorAvatarEmoji: string;
  title: string;
  content: string;
  categoryTag: string;
  createdAt: string;
  files: TeacherSharedFile[];
  likesCount: number;
  likedByMe?: boolean;
  comments: TeacherPostComment[];
  isPinned?: boolean;
}

