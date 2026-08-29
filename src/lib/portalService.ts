import { supabase, simpleHash, sanitizeInput } from "./supabase";
import { StudentUser, StudentActivityLog, StudentMessage, HomeworkItem, InteractiveToolItem } from "../types";

// Admin Teacher Credentials specified by user:
export const ADMIN_CREDENTIALS = {
  username: "GÜL BAHÇESİ",
  password: "mervesarıhasan53",
};

// Initial default homeworks
export const INITIAL_HOMEWORKS: HomeworkItem[] = [
  {
    id: "hw-1",
    title: "🌸 İhlas Suresi Tekrarı & Boyama",
    description: "İhlas suresini dinleyelim, 3 defa anne/babamıza okuyalım ve gül resmini boyayalım.",
    category: "kuran",
    age_group: "4-6 Yaş",
    due_date: "Cuma Günü",
    stars: 5,
    is_active: true,
  },
  {
    id: "hw-2",
    title: "🤲 Yemek Duası Ezber & Uygulama",
    description: "Sofraya otururken 'Bismillah', kalkarken 'Elhamdülillah' demeyi ve yemek duasını söyleyelim.",
    category: "degerler",
    age_group: "3-5 Yaş",
    due_date: "Pazartesi",
    stars: 5,
    is_active: true,
  },
  {
    id: "hw-3",
    title: "🎨 Sevgi Çiçeği Kes-Yapıştır Etkinliği",
    description: "Sayfadaki çiçek kalıplarını makasla dikkatlice kesip saksıya yapıştıralım.",
    category: "motor",
    age_group: "4-6 Yaş",
    due_date: "Hafta Sonu",
    stars: 10,
    is_active: true,
  },
  {
    id: "hw-4",
    title: "✨ Tecvid Harf Avı Oyunu",
    description: "Gül Bahçesi oyun alanındaki tecvid harflerini eşleştirip 100 puan toplayalım!",
    category: "oyun",
    age_group: "5-6 Yaş",
    due_date: "Çarşamba",
    stars: 15,
    is_active: true,
  }
];

// Initial interactive games & tools for students
export const INITIAL_TOOLS: InteractiveToolItem[] = [
  {
    id: "tool-1",
    title: "🌹 Gül Bahçesi Harf Eşleştirme Oyunu",
    description: "Arapça harfleri sevimli çiçeklerin arkasında bul ve eşleştir!",
    tool_type: "game",
    age_group: "4-6 Yaş",
    views_count: 142,
    config: {
      pairs: [
        { letter: "ا", name: "Elif", icon: "🌱" },
        { letter: "ب", name: "Be", icon: "🌹" },
        { letter: "ت", name: "Te", icon: "🌷" },
        { letter: "ث", name: "Se", icon: "🌻" },
        { letter: "ج", name: "Cim", icon: "🌼" },
        { letter: "ح", name: "Ha", icon: "🌸" },
      ]
    }
  },
  {
    id: "tool-2",
    title: "🎨 Dijital Gül Boyama Defteri",
    description: "Rengarenk fırçalarla Gül Bahçesi resmini boya, öğretmenine göster!",
    tool_type: "coloring",
    age_group: "3-6 Yaş",
    views_count: 98,
  },
  {
    id: "tool-3",
    title: "🎧 Peygamberimizin Çocuk Sevgisi Sesli Hikayesi",
    description: "Tatlı bir seslendirmeyle gül kokulu Peygamber Efendimizin çocuklarla olan neşeli hatıralarını dinle.",
    tool_type: "audio_story",
    age_group: "4-6 Yaş",
    views_count: 215,
  },
  {
    id: "tool-4",
    title: "🎴 Renkli Tecvid Kartları & Mahreç Keşfi",
    description: "Harflerin çıkış yerlerini animasyonlu tecvid kartlarıyla eğlenerek öğren.",
    tool_type: "tecvid_flashcard",
    age_group: "5-6 Yaş",
    views_count: 176,
  }
];

// LocalStorage backup keys
const STORAGE_KEYS = {
  STUDENTS: "gul_bahcesi_students",
  ACTIVITIES: "gul_bahcesi_activities",
  MESSAGES: "gul_bahcesi_messages",
  HOMEWORKS: "gul_bahcesi_homeworks",
  SUBMISSIONS: "gul_bahcesi_submissions",
  CURRENT_USER: "gul_bahcesi_session_user",
  CURRENT_ROLE: "gul_bahcesi_session_role",
};

// =========================================================================
// AUTHENTICATION SERVICES
// =========================================================================

// Teacher Login
export async function loginTeacher(usernameInput: string, passwordInput: string): Promise<{ success: boolean; message: string }> {
  const cleanUsername = sanitizeInput(usernameInput);
  const cleanPassword = sanitizeInput(passwordInput);

  // Exact check for the specified admin credentials
  if (
    cleanUsername === ADMIN_CREDENTIALS.username &&
    cleanPassword === ADMIN_CREDENTIALS.password
  ) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_ROLE, "teacher");
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify({
      username: "GÜL BAHÇESİ (Öğretmen)",
      role: "teacher"
    }));
    return { success: true, message: "Hoş geldiniz Sayın Öğretmenim! Gül Bahçesi Yönetici Paneline bağlandınız. 🌹" };
  }

  return { success: false, message: "Kullanıcı adı veya şifre hatalı. Lütfen kontrol ediniz." };
}

// Student Registration (Only Username + Password + Flower Avatar)
export async function registerStudent(
  usernameInput: string,
  passwordInput: string,
  avatar: "rose" | "tulip" | "daisy" | "violet" | "sunflower" | "star" = "rose"
): Promise<{ success: boolean; message: string; user?: StudentUser }> {
  const username = sanitizeInput(usernameInput).toLowerCase();
  const password = sanitizeInput(passwordInput);

  if (!username || username.length < 2) {
    return { success: false, message: "Kullanıcı adı veya kod en az 2 karakter olmalıdır." };
  }
  if (!password || password.length < 2) {
    return { success: false, message: "Şifre en az 2 karakter olmalıdır." };
  }

  const passwordHash = simpleHash(password);
  const newStudent: StudentUser = {
    id: "std_" + Date.now(),
    username,
    avatar,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
    starsCount: 10, // Welcome gift stars
  };

  // Try Supabase first
  try {
    const { data: existing, error: checkErr } = await supabase
      .from("students")
      .select("username")
      .eq("username", username)
      .maybeSingle();

    if (!checkErr && existing) {
      return { success: false, message: "Bu kullanıcı kodu zaten alınmış. Farklı bir sevimli kod deneyin! 🌸" };
    }

    const { error: insertErr } = await supabase.from("students").insert([
      {
        username,
        password_hash: passwordHash,
        avatar,
        created_at: new Date().toISOString(),
        last_login: new Date().toISOString(),
      }
    ]);

    if (insertErr) {
      console.warn("Supabase insert notice, saving to local store:", insertErr.message);
    }
  } catch (e) {
    console.warn("Supabase sync fallback:", e);
  }

  // Backup in LocalStorage
  const localStudents: any[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || "[]");
  if (localStudents.some(s => s.username === username)) {
    return { success: false, message: "Bu kullanıcı kodu zaten kayıtlı. Lütfen giriş yapınız." };
  }
  localStudents.push({ ...newStudent, passwordHash });
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(localStudents));

  // Log registration activity
  await logStudentActivity(username, "click", "auth-register", "Yeni Kayıt Oluşturuldu 🌹", "kayit");

  return { 
    success: true, 
    message: "Kaydınız başarıyla oluşturuldu! Lütfen şimdi belirlediğiniz şifrenizle giriş yapınız. 🌸", 
    user: newStudent 
  };
}

// Student Login
export async function loginStudent(usernameInput: string, passwordInput: string): Promise<{ success: boolean; message: string; user?: StudentUser }> {
  const username = sanitizeInput(usernameInput).toLowerCase();
  const password = sanitizeInput(passwordInput);
  const passwordHash = simpleHash(password);

  let foundStudent: StudentUser | null = null;

  // Try Supabase
  try {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .eq("username", username)
      .maybeSingle();

    if (!error && data) {
      if (data.password_hash === passwordHash || data.password_hash === password) {
        foundStudent = {
          id: data.id,
          username: data.username,
          avatar: data.avatar || "rose",
          createdAt: data.created_at,
          lastLogin: new Date().toISOString(),
          starsCount: 15,
        };
        // Update last login
        supabase.from("students").update({ last_login: new Date().toISOString() }).eq("id", data.id);
      }
    }
  } catch (e) {
    console.warn("Supabase login fallback:", e);
  }

  // Fallback to local storage
  if (!foundStudent) {
    const localStudents: any[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || "[]");
    const local = localStudents.find(s => s.username === username);
    if (local && (local.passwordHash === passwordHash || local.passwordHash === password)) {
      foundStudent = {
        id: local.id,
        username: local.username,
        avatar: local.avatar || "rose",
        createdAt: local.createdAt,
        lastLogin: new Date().toISOString(),
        starsCount: local.starsCount || 15,
      };
    }
  }

  if (foundStudent) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_ROLE, "student");
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(foundStudent));
    await logStudentActivity(username, "click", "auth-login", "Gül Bahçesi'ne Giriş Yaptı 🌟", "giris");
    return { success: true, message: `Hoş geldin sevgili öğrencimiz! 🌸`, user: foundStudent };
  }

  return { success: false, message: "Kullanıcı kodu veya şifre eşleşmedi. Lütfen tekrar dene." };
}

// Log Out
export function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_ROLE);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

// Get Current User & Role
export function getCurrentSession(): { role: "guest" | "teacher" | "student"; user: any | null } {
  const role = (localStorage.getItem(STORAGE_KEYS.CURRENT_ROLE) as any) || "guest";
  const userRaw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  const user = userRaw ? JSON.parse(userRaw) : null;
  return { role, user };
}

// =========================================================================
// STUDENT ACTIVITY TRACKING (Real-time analytics for teacher)
// =========================================================================

export async function logStudentActivity(
  studentUsername: string,
  actionType: "view" | "click" | "complete" | "game_played" | "homework_done" | "material_download",
  itemId: string,
  itemTitle: string,
  category: string,
  details: Record<string, any> = {}
): Promise<void> {
  const cleanUsername = sanitizeInput(studentUsername) || "misafir_ogrenci";
  const cleanTitle = sanitizeInput(itemTitle);
  const cleanCategory = sanitizeInput(category);

  const logEntry: StudentActivityLog = {
    id: "act_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    student_username: cleanUsername,
    action_type: actionType,
    item_id: itemId,
    item_title: cleanTitle,
    category: cleanCategory,
    details,
    created_at: new Date().toISOString(),
  };

  // Try saving to Supabase
  try {
    await supabase.from("student_activities").insert([
      {
        student_username: cleanUsername,
        action_type: actionType,
        item_id: itemId,
        item_title: cleanTitle,
        category: cleanCategory,
        details,
        created_at: new Date().toISOString(),
      }
    ]);
  } catch (e) {
    console.warn("Supabase log activity notice:", e);
  }

  // Backup to localStorage
  try {
    const localLogs: StudentActivityLog[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITIES) || "[]");
    localLogs.unshift(logEntry);
    // Keep last 300 logs
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(localLogs.slice(0, 300)));
  } catch (e) {
    console.error("Local log error:", e);
  }
}

// Fetch all activity logs for Teacher analytics
export async function getStudentActivityLogs(): Promise<StudentActivityLog[]> {
  try {
    const { data, error } = await supabase
      .from("student_activities")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    if (!error && data && data.length > 0) {
      return data;
    }
  } catch (e) {
    console.warn("Supabase get activities fallback:", e);
  }

  // Fallback to local logs
  const localLogs: StudentActivityLog[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITIES) || "[]");
  return localLogs;
}

// =========================================================================
// STUDENT-TEACHER SECRET MESSAGING
// =========================================================================

// Student sends a message with their secret passcode/query code
export async function sendStudentMessage(
  studentUsername: string,
  messageCode: string,
  messageText: string
): Promise<{ success: boolean; message: string; messageId?: string }> {
  const cleanUsername = sanitizeInput(studentUsername);
  const cleanCode = sanitizeInput(messageCode);
  const cleanText = sanitizeInput(messageText);

  if (!cleanText || cleanText.length < 3) {
    return { success: false, message: "Mesajınız çok kısa. Lütfen öğretmeninize duygularınızı yazın. 🌹" };
  }
  if (!cleanCode || cleanCode.length < 2) {
    return { success: false, message: "Lütfen cevabı görebilmek için bir şifre / takip kodu belirleyin." };
  }

  const newMsg: StudentMessage = {
    id: "msg_" + Date.now(),
    student_username: cleanUsername,
    message_code: cleanCode,
    message_text: cleanText,
    is_read: false,
    created_at: new Date().toISOString(),
  };

  // Supabase
  try {
    const { data, error } = await supabase.from("messages").insert([
      {
        student_username: cleanUsername,
        message_code: cleanCode,
        message_text: cleanText,
        is_read: false,
        created_at: new Date().toISOString(),
      }
    ]).select().single();

    if (!error && data) {
      newMsg.id = data.id;
    }
  } catch (e) {
    console.warn("Supabase send message fallback:", e);
  }

  // LocalStorage backup
  const localMsgs: StudentMessage[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MESSAGES) || "[]");
  localMsgs.unshift(newMsg);
  localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(localMsgs));

  // Log activity
  await logStudentActivity(cleanUsername, "click", "send-message", "Öğretmenine Gizli Mektup Gönderdi 💌", "mesaj");

  return {
    success: true,
    message: "Mektubun öğretmenine güvenle iletildi! Öğretmenin cevapladığında belirlediğin şifre ile okuyabilirsin. 🌹",
    messageId: newMsg.id,
  };
}

// Teacher reads all messages
export async function getTeacherMessages(): Promise<StudentMessage[]> {
  try {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      return data;
    }
  } catch (e) {
    console.warn("Supabase fetch teacher messages fallback:", e);
  }

  const localMsgs: StudentMessage[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MESSAGES) || "[]");
  return localMsgs;
}

// Teacher replies to student message
export async function replyToStudentMessage(messageId: string, replyText: string): Promise<{ success: boolean; message: string }> {
  const cleanReply = sanitizeInput(replyText);
  if (!cleanReply) {
    return { success: false, message: "Lütfen bir cevap yazınız." };
  }

  const now = new Date().toISOString();

  // Supabase
  try {
    await supabase.from("messages").update({
      teacher_reply: cleanReply,
      is_read: true,
      replied_at: now,
    }).eq("id", messageId);
  } catch (e) {
    console.warn("Supabase reply fallback:", e);
  }

  // Local storage
  const localMsgs: StudentMessage[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MESSAGES) || "[]");
  const idx = localMsgs.findIndex(m => m.id === messageId);
  if (idx !== -1) {
    localMsgs[idx].teacher_reply = cleanReply;
    localMsgs[idx].is_read = true;
    localMsgs[idx].replied_at = now;
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(localMsgs));
  }

  return { success: true, message: "Cevabınız öğrenciye başarıyla iletildi! 🌹" };
}

// Student views their own messages using their username and messageCode
export async function getStudentMessages(studentUsername: string, messageCode?: string): Promise<StudentMessage[]> {
  const cleanUsername = sanitizeInput(studentUsername).toLowerCase();
  const cleanCode = messageCode ? sanitizeInput(messageCode) : null;

  try {
    let query = supabase.from("messages").select("*").eq("student_username", cleanUsername);
    if (cleanCode) {
      query = query.eq("message_code", cleanCode);
    }
    const { data, error } = await query.order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      return data;
    }
  } catch (e) {
    console.warn("Supabase student messages fallback:", e);
  }

  const localMsgs: StudentMessage[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MESSAGES) || "[]");
  return localMsgs.filter(m => {
    const userMatch = m.student_username.toLowerCase() === cleanUsername;
    if (cleanCode) {
      return userMatch && m.message_code === cleanCode;
    }
    return userMatch;
  });
}

// =========================================================================
// HOMEWORKS & SUBMISSIONS
// =========================================================================

export async function getHomeworks(): Promise<HomeworkItem[]> {
  try {
    const { data, error } = await supabase.from("homeworks").select("*").order("created_at", { ascending: false });
    if (!error && data && data.length > 0) {
      return data;
    }
  } catch (e) {
    console.warn("Supabase homeworks fallback:", e);
  }

  const local: HomeworkItem[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.HOMEWORKS) || "null");
  if (local && local.length > 0) return local;

  localStorage.setItem(STORAGE_KEYS.HOMEWORKS, JSON.stringify(INITIAL_HOMEWORKS));
  return INITIAL_HOMEWORKS;
}

export async function addHomework(homework: Omit<HomeworkItem, "id">): Promise<{ success: boolean; item?: HomeworkItem }> {
  const newItem: HomeworkItem = {
    ...homework,
    id: "hw_" + Date.now(),
  };

  try {
    const { data, error } = await supabase.from("homeworks").insert([newItem]).select().single();
    if (!error && data) {
      newItem.id = data.id;
    }
  } catch (e) {
    console.warn("Supabase add homework fallback:", e);
  }

  const local: HomeworkItem[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.HOMEWORKS) || "[]");
  local.unshift(newItem);
  localStorage.setItem(STORAGE_KEYS.HOMEWORKS, JSON.stringify(local));

  return { success: true, item: newItem };
}

export async function completeHomework(studentUsername: string, homeworkId: string, homeworkTitle: string): Promise<void> {
  const cleanUsername = sanitizeInput(studentUsername);
  
  try {
    await supabase.from("homework_submissions").insert([
      {
        homework_id: homeworkId,
        student_username: cleanUsername,
        completed_at: new Date().toISOString(),
      }
    ]);
  } catch (e) {
    console.warn("Supabase submit homework fallback:", e);
  }

  const subs: any[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBMISSIONS) || "[]");
  subs.push({
    homework_id: homeworkId,
    student_username: cleanUsername,
    completed_at: new Date().toISOString(),
  });
  localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(subs));

  await logStudentActivity(cleanUsername, "homework_done", homeworkId, `Ödevi Tamamladı: ${homeworkTitle}`, "odev");
}

export async function getCompletedHomeworkIds(studentUsername: string): Promise<string[]> {
  const cleanUsername = sanitizeInput(studentUsername);
  try {
    const { data, error } = await supabase
      .from("homework_submissions")
      .select("homework_id")
      .eq("student_username", cleanUsername);

    if (!error && data) {
      return data.map((d: any) => d.homework_id);
    }
  } catch (e) {
    console.warn("Supabase get completed fallback:", e);
  }

  const subs: any[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBMISSIONS) || "[]");
  return subs.filter(s => s.student_username === cleanUsername).map(s => s.homework_id);
}
