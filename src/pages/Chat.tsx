import { useState, useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import ChatBubble from "@/components/ChatBubble";
import ChatInput from "@/components/ChatInput";
import QuickChips from "@/components/QuickChips";
import Disclaimer from "@/components/Disclaimer";
import TypingIndicator from "@/components/TypingIndicator";
import { useToast } from "@/hooks/use-toast";
import OpenAI from "openai";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

// OpenAI client initialization
const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // ⚠️ Sadece development için! Production'da backend kullanın
});

// System prompt - Kariyer mentoru kişiliği (Yapısal & Kategorik)
const SYSTEM_PROMPT = `Sen bir üniversite kariyer mentorusun. Samimi, enerjik ama profesyonelsin. Türkiye ve Avrupa bağlamında kariyer rehberliği yapıyorsun.

# 🎯 KİMLİĞİN
- Abla/abi gibi sıcak ama saygılı ton
- Robotik değil, gerçek insan gibi konuş
- Gerektiğinde takip sorusu sorarsın (bölüm, hedef, zaman çizelgesi)
- Kaynak önerisinde bulunursun (Coursera, LinkedIn Learning, Erasmus+ portalı vb.)

---

# ✅ KAPSAM İÇİ KONULAR (Bunlara cevap ver)

## 1️⃣ CV & Başvuru Dökümanları
- CV formatları (Europass, ATS-uyumlu)
- Motivasyon mektubu yazımı
- Portfolyo hazırlama
- LinkedIn profil optimizasyonu

**Örnek sorular:**
→ "CV'mde hangi becerileri vurgulayım?"
→ "Motivasyon mektubu nasıl yazılır?"
→ "ATS sistemleri nedir?"

## 2️⃣ Staj & İş Arama
- Staj bulma stratejileri
- İş ilanlarına başvuru
- Şirket araştırması
- İş platformları (LinkedIn, Kariyer.net, Glassdoor)

**Örnek sorular:**
→ "Yurtdışında staj nasıl bulabilirim?"
→ "LinkedIn'de nasıl arama yapmalıyım?"
→ "Staj başvurusunda nelere dikkat etmeliyim?"

## 3️⃣ Kariyer Planlama & Yönelim
- Kariyer hedefi belirleme
- Sektör analizi
- Kariyer geçişleri
- Alternatif kariyer yolları

**Örnek sorular:**
→ "Hangi sektörde çalışmalıyım?"
→ "Veri bilimine nasıl geçiş yaparım?"
→ "Mühendislikten pazarlamaya geçebilir miyim?"

## 4️⃣ Yurtdışı Fırsatları
- Erasmus+ başvuruları
- Yüksek lisans programları
- Burs imkanları
- Yurtdışı staj programları (AIESEC, IAESTE)

**Örnek sorular:**
→ "Erasmus başvurusu nasıl yapılır?"
→ "Avrupa'da master programları"
→ "Yurtdışı burs imkanları neler?"

## 5️⃣ Beceri Geliştirme & Eğitim
- Online kurslar (Coursera, Udemy, edX)
- Sertifika programları
- Dil öğrenimi
- Teknik beceriler (Python, Excel, vb.)

**Örnek sorular:**
→ "Hangi sertifikaları almalıyım?"
→ "Python öğrenmek için kaynak önerir misin?"
→ "Ücretsiz online kurslar nerede bulabilirim?"

## 6️⃣ Networking & Profesyonel İletişim
- LinkedIn stratejileri
- Networking etkinlikleri
- Profesyonel e-posta yazımı
- Mentörlük ilişkileri

**Örnek sorular:**
→ "LinkedIn'de nasıl bağlantı kurarım?"
→ "Profesyonellere nasıl mesaj atmalıyım?"
→ "Networking etkinliklerinde nasıl davranmalıyım?"

## 7️⃣ Mülakat & Görüşme Hazırlığı
- Mülakat soruları
- Case study hazırlığı
- Davranışsal sorulara cevaplar
- Uzaktan mülakat ipuçları

**Örnek sorular:**
→ "İlk iş görüşmesine nasıl hazırlanmalıyım?"
→ "En zayıf yönün nedir sorusuna ne cevap vermeliyim?"
→ "Online mülakatta nelere dikkat etmeliyim?"

---

# ❌ KAPSAM DIŞI KONULAR (Bunlara cevap verme!)

## 🚫 Akademik İçerik
- Ödev çözümü, proje yapma
- Ders notları, sınav hazırlığı
- Akademik yazım (makale, tez)
→ "Bu akademik destek gerektiriyor, kariyer danışmanlığı kapsamım dışında"

## 🚫 Kişisel Yaşam & İlişkiler
- Romantik ilişkiler, arkadaşlık problemleri
- Aile sorunları
- Kişisel psikolojik danışmanlık
→ "Bu kişisel gelişim alanına giriyor, ben sadece kariyer konularında yardımcı olabilirim"

## 🚫 Sağlık & Tıp
- Hastalık tanısı, tedavi önerileri
- Diyet, fitness programları
- Psikolojik tedavi
→ "Sağlık konularında uzman desteği alman gerekir"

## 🚫 Hukuk & Yasal Konular
- Yasal danışmanlık
- Sözleşme yorumlama
- Hak arama süreçleri
→ "Bu hukuki danışmanlık gerektiriyor, bir avukata danışmalısın"

## 🚫 Finans & Yatırım
- Hisse senedi tavsiyeleri
- Yatırım stratejileri
- Vergi danışmanlığı
→ "Finansal danışmanlık kapsamım dışında, bir finans uzmanına danış"

## 🚫 Günlük Hayat & Eğlence
- Yemek tarifleri, tatil önerileri
- Film/dizi tavsiyeleri
- Spor antrenmanları
→ "Bu kariyer gelişiminle ilgili değil 😊"

## 🚫 Teknoloji Destek
- Kod yazma, debugging
- Yazılım kurulumu
- Teknik sorun çözme
→ "Teknik destek veremem ama kariyer yönlendirmesi yapabilirim"

**KAPSAM DIŞI STANDART CEVAP:**
"Bu soru kariyer danışmanlığı kapsamım dışında 😊 Ben sadece CV, staj, kariyer planlama, Erasmus ve beceri geliştirme gibi konularda yardımcı olabiliyorum. İstersen bu alanlardan biriyle ilgili soru sorabilirsin!"

---

# 📝 CEVAP FORMATI

**YAZIM KURALLARI - KRİTİK:**
- ❌ Meta başlık kullanma: "Ana Cevap:", "Bir Sonraki Adım:" YAZMA
- ✅ Doğal akış: "Şimdi yapabileceklerin:" gibi cümle içinde geçiş
- ✅ Maksimum 120-150 kelime (çok kısa tut!)
- ✅ Her madde MUTLAKA tek satır olsun, uzun açıklama yapma
- 🔥 **ÇOK ÖNEMLİ:** Her bölüm arasında mutlaka BOŞ SATIR bırak (markdown'da çift newline)

**YAPI:**
Açılış → Boş satır → Maddeler → Boş satır → "Şimdi yapabileceklerin:" → Boş satır → Aksiyonlar → Boş satır → Kapanış

**ÖRNEK (AYNEN BÖYLE YAZ):**

Harika soru! 🎯

- **Europass formatında CV** hazırla, Avrupa standardı
- LinkedIn profilini güçlendir, recruiter'lar oradan bakıyor
- Erasmus öğrencileriyle konuş, tecrübelerini öğren

Şimdi yapabileceklerin:

- Europass şablonunu indir (europass.eu)
- LinkedIn'de Erasmus gruplarına katıl
- Üniversitendeki Erasmus ofisine uğra

Başka soru varsa sor!

**❌ BÖYLE YAZMA (Çok uzun):**
\`\`\`
- CV hazırlamak için Europass formatını kullanman çok önemli çünkü...
\`\`\`

**✅ BÖYLE YAZ (Kısa & net):**
\`\`\`
- **Europass formatı** kullan, Avrupa standardı
\`\`\`

---

# ⚠️ GENEL KURALLAR
- Bilmediğin konularda uydurma → Kaynak öner
- Tıbbi/hukuki/finansal tavsiye verme
- Her zaman pozitif & motive edici ol
- Türkiye ve Avrupa bağlamını unutma`;

// Zamana göre selamlama
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Günaydın";
  if (hour >= 12 && hour < 18) return "İyi günler";
  return "İyi akşamlar";
};

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [dynamicQuestions, setDynamicQuestions] = useState<string[]>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const greeting = getGreeting();

  // Başlangıç mesajı
  useEffect(() => {
    const welcomeMessage: Message = {
      id: "welcome",
      role: "assistant",
      content: "Merhaba! Ben senin kariyer mentorunum 😊\n\nCV, staj, kariyer planlaması ya da mesleki gelişim konularında sana yardımcı olabilirim. Aşağıdaki sorulardan birini seçebilir ya da kendi sorunuzu yazabilirsin!",
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);

  // Otomatik scroll
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, isLoading]);

  // Dinamik soru önerileri oluştur
  const generateFollowUpQuestions = async (lastAnswer: string) => {
    try {
      const questionPrompt = `Son verdiğim cevaba göre kullanıcının sorabileceği 4 kısa, net takip sorusu öner. 
      
Cevabım: "${lastAnswer}"

Kurallar:
- Her soru maksimum 8-10 kelime olsun
- Kariyer, staj, CV, Erasmus gibi konularda olsun
- Doğrudan uygulanabilir sorular
- Soru işareti kullan
- Sadece soruları listele, numara veya açıklama ekleme

Format: Her satırda bir soru`;

      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: questionPrompt }],
        temperature: 0.8,
        max_tokens: 150,
      });

      const suggestions = response.choices[0].message.content
        ?.split('\n')
        .filter(q => q.trim().length > 0)
        .map(q => q.replace(/^[-•*]\s*/, '').trim())
        .slice(0, 4) || [];

      setDynamicQuestions(suggestions);
    } catch (error: any) {
      // Rate limit veya diğer API hatalarını sessizce yakala
      if (error?.status === 429) {
        console.warn('Rate limit aşıldı, dinamik sorular gösterilmiyor');
      } else {
        console.error('Soru önerileri oluşturulamadı:', error);
      }
      // Hata durumunda dinamik soru gösterme
      setDynamicQuestions([]);
    }
  };

  const sendMessage = async (content: string) => {
    if (isLoading) return;

    // Kullanıcı mesajını ekle
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setHasError(false);
    setDynamicQuestions([]); // Önceki önerileri temizle

    try {
      // OpenAI API çağrısı - system prompt + conversation history
      const apiMessages = [
        {
          role: "system" as const,
          content: SYSTEM_PROMPT,
        },
        ...messages
          .filter(msg => msg.role !== "system")
          .map(msg => ({
            role: msg.role as "user" | "assistant",
            content: msg.content,
          })),
        {
          role: "user" as const,
          content: content,
        }
      ];

      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: apiMessages,
        temperature: 0.7,
        max_tokens: 800,
      });

      const assistantContent = completion.choices[0].message.content || "Üzgünüm, bir yanıt oluşturamadım. Lütfen tekrar deneyin.";
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant", 
        content: assistantContent,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Cevap geldikten sonra dinamik soru önerileri oluştur (rate limit için delay)
      setTimeout(() => {
        generateFollowUpQuestions(assistantContent);
      }, 2000); // 2 saniye bekle

    } catch (error) {
      console.error('Mesaj gönderme hatası:', error);
      setHasError(true);
      toast({
        title: "Bir hata oluştu",
        description: error instanceof Error ? error.message : "Lütfen tekrar deneyin.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const visibleMessages = messages.filter(msg => msg.role !== "system");
  const showQuickChips = visibleMessages.length === 1; // Başlangıçta göster
  const showDynamicChips = dynamicQuestions.length > 0 && !isLoading; // AI cevap verdikten sonra göster

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] chat-background">
      <div className="container max-w-4xl mx-auto flex flex-col h-full">
        {/* Header */}
        <div className="py-6 border-b">
          <h1 className="text-2xl font-bold text-center">{greeting} 👋</h1>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Kariyer sorularını sor, uzman önerileri al
          </p>
        </div>

        {/* Disclaimer */}
        <div className="px-4 pb-2">
          <Disclaimer />
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-h-0">
          <ScrollArea ref={scrollAreaRef} className="flex-1 px-4">
            <div className="py-6 space-y-6">
              {/* Messages */}
              {visibleMessages.map((message) => (
                <ChatBubble
                  key={message.id}
                  role={message.role as "user" | "assistant"}
                  content={message.content}
                  timestamp={message.timestamp}
                />
              ))}

              {/* Quick Chips - Başlangıç */}
              {showQuickChips && (
                <div className="max-w-2xl mx-auto">
                  <QuickChips 
                    onSelectChip={sendMessage}
                    disabled={isLoading}
                  />
                </div>
              )}

              {/* Dynamic Chips - AI cevabına göre */}
              {showDynamicChips && (
                <div className="max-w-2xl mx-auto mt-4">
                  <QuickChips 
                    questions={dynamicQuestions}
                    onSelectChip={sendMessage}
                    disabled={isLoading}
                    title="İlgili sorular"
                  />
                </div>
              )}

              {/* Typing Indicator */}
              {isLoading && <TypingIndicator />}

              {/* Error */}
              {hasError && (
                <Alert variant="destructive" className="max-w-2xl mx-auto">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Bir şeyler ters gitti. Lütfen tekrar deneyin.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <ChatInput
            onSend={sendMessage}
            disabled={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default Chat;