import { QuizModule } from "@/types/quiz";

export const QUIZ_MODULES: QuizModule[] = [
  {
    id: 1,
    title: "How to Get Startup Ideas",
    description: "Paul Graham'ın startup fikri bulma rehberi",
    difficulty: "easy",
    category: "Startup Ideas",
    isLocked: false,
    totalQuestions: 5,
    questions: [
      {
        id: "1-1",
        text: "Paul Graham'a göre, startup fikri bulmanın doğru yolu nedir?",
        options: [
          "Doğrudan startup fikirleri düşünmeye çalışmak",
          "Problemlere bakmak, tercihen kendi yaşadığınız problemlere",
          "Popüler trendleri takip etmek",
          "Başarılı startup'ları kopyalamak"
        ],
        correctAnswer: 1,
        explanation: "Graham, doğrudan fikir üretmeye çalışmak yerine gerçek problemlere bakmayı önerir."
      },
      {
        id: "1-2",
        text: '"Live in the future, then build what\'s missing" ifadesi neyi önerir?',
        options: [
          "Gelecek teknolojileri tahmin etmeye çalışın",
          "Uzun vadeli planlar yapın",
          "Hızla değişen bir alanın öncü kullanıcısı olun ve eksik şeyleri fark edin",
          "Bilim kurgu okuyun"
        ],
        correctAnswer: 2,
        explanation: "Teknolojinin ön saflarında yaşayarak, başkalarından önce ihtiyaçları fark edebilirsiniz."
      },
      {
        id: "1-3",
        text: "Paul Graham, hangi iki filtreyi kapatmanız gerektiğini söylüyor?",
        options: [
          "Maliyet filtresi ve zaman filtresi",
          "Risk filtresi ve rekabet filtresi",
          '"Unsexy" filtresi ve "schlep" filtresi',
          "Teknoloji filtresi ve pazar filtresi"
        ],
        correctAnswer: 2,
        explanation: "Cazip görünmeyen (unsexy) veya zahmetli (schlep) görünen fikirleri otomatik reddetmeyin."
      },
      {
        id: "1-4",
        text: "Graham'a göre, rekabetçi bir pazara girmekten neden korkmamalısınız?",
        options: [
          "Rekabet aslında bir yanılsamadır",
          "Kalabalık pazar, talep olduğunu ve mevcut çözümlerin yeterli olmadığını gösterir",
          "İlk giren her zaman kazanır",
          "Rekabet startup'lar için önemli değildir"
        ],
        correctAnswer: 1,
        explanation: "Rekabet, gerçek bir ihtiyaç olduğunun ve mevcut çözümlerin yetersiz olduğunun kanıtıdır."
      },
      {
        id: "1-5",
        text: 'Graham, startup fikirlerini "fark etme" (notice) sürecini "düşünme" (think up) sürecinden neden üstün tutar?',
        options: [
          '"Notice" daha hızlıdır',
          '"Notice", hazırlanmış bir zihne çarpan gerçek problemlerden doğar; "think up" yapay fikirler üretir',
          '"Notice" daha az çaba gerektirir',
          '"Think up" sadece deneyimli girişimciler için işe yarar'
        ],
        correctAnswer: 1,
        explanation: "Fark edilen fikirler gerçek problemlerden doğar, düşünülen fikirler genellikle yapaydır."
      }
    ]
  },
  {
    id: 2,
    title: "How to Get and Evaluate Startup Ideas",
    description: "Startup fikrinizi nasıl test eder ve değerlendirirsiniz?",
    difficulty: "easy",
    category: "Startup Ideas",
    isLocked: false,
    totalQuestions: 5,
    questions: [
      {
        id: "2-1",
        text: "Startup fikirleri bulmak için en yaygın yapılan hatalardan biri hangisidir?",
        options: [
          "Çok fazla araştırma yapmak",
          "Çözüm arayan bir problem bulmak yerine, problem arayan bir çözüm bulmak",
          "Rakipleri çok fazla analiz etmek",
          "Çok hızlı hareket etmek"
        ],
        correctAnswer: 1,
        explanation: "Problem arayan çözüm bulmak yerine, gerçek bir problemi çözen fikirler üretmelisiniz."
      },
      {
        id: "2-2",
        text: "İyi bir startup fikri değerlendirilirken hangi temel soru en önemlidir?",
        options: [
          "Bu fikir ne kadar yenilikçi?",
          "Gerçekten çözdüğüm bir problem var mı?",
          "Bu fikri kim kopyalayabilir?",
          "Ne kadar hızlı büyüyebilirim?"
        ],
        correctAnswer: 1,
        explanation: "En önemli soru, gerçek bir problemi çözüp çözmediğinizdir."
      },
      {
        id: "2-3",
        text: 'Bir startup fikrinin "promising" (umut verici) olup olmadığını anlamanın en iyi yolu nedir?',
        options: [
          "Yatırımcılara sormak",
          "Pazar büyüklüğünü hesaplamak",
          "Potansiyel kullanıcılarla konuşmak ve gerçek talep olup olmadığını görmek",
          "Rakip analizi yapmak"
        ],
        correctAnswer: 2,
        explanation: "Gerçek kullanıcılarla konuşmak, fikrinizin gerçek talebi olup olmadığını anlamanın en iyi yoludur."
      },
      {
        id: "2-4",
        text: "Başarılı YC şirketlerinin hikayelerine bakıldığında, çoğunun fikri nasıl bulduğu görülür?",
        options: [
          "Brainstorming seanslarında",
          "Kendi yaşadıkları problemlerden yola çıkarak",
          "Pazar araştırması yaparak",
          "Trend raporlarını inceleyerek"
        ],
        correctAnswer: 1,
        explanation: "En başarılı startup'lar, kurucuların kendi yaşadıkları gerçek problemlerden doğar."
      },
      {
        id: "2-5",
        text: "Mevcut bir startup fikri olan kurucular için bu framework'ün değeri nedir?",
        options: [
          "Sadece yeni fikir arayanlar için faydalıdır",
          "Mevcut fikirlerini doğrulamak ve gelecekteki pivot için çerçeve sağlamak",
          "Rakiplerini daha iyi anlamalarını sağlar",
          "Finansal modelleme konusunda yardımcı olur"
        ],
        correctAnswer: 1,
        explanation: "Framework, mevcut fikirleri değerlendirmek ve gerektiğinde pivot yapmak için önemli bir çerçeve sunar."
      }
    ]
  },
  {
    id: 3,
    title: "Why Isn't My Business Venture Backable?",
    description: "İş fikrinizin neden yatırım almaya uygun olmadığını anlama",
    difficulty: "medium",
    category: "Validation",
    isLocked: false,
    totalQuestions: 5,
    questions: [
      {
        id: "3-1",
        text: 'Bir iş girişiminin "backable" (desteklenebilir) olması ne anlama gelir?',
        options: [
          "Yüksek karlılığa sahip olması",
          "Yatırımcıların yatırım yapmaya istekli olması",
          "Hızlı büyüme potansiyeline sahip olması",
          "B ve C'nin her ikisi"
        ],
        correctAnswer: 3,
        explanation: "Backable bir girişim hem yatırımcı çekebilmeli hem de hızlı büyüme potansiyeline sahip olmalıdır."
      },
      {
        id: "3-2",
        text: 'Bir girişimin "backable" olmamasının en yaygın nedeni hangisidir?',
        options: [
          "Yetersiz sermaye",
          "Ölçeklenebilir bir iş modeli olmaması",
          "Deneyimsiz ekip",
          "Kötü lokasyon"
        ],
        correctAnswer: 1,
        explanation: "Ölçeklenemeyen iş modelleri yatırımcılar için çekici değildir."
      },
      {
        id: "3-3",
        text: "Yatırımcılar bir girişimi değerlendirirken en çok neye dikkat eder?",
        options: [
          "Sadece mevcut gelire",
          "Pazar büyüklüğü ve büyüme potansiyeline",
          "Kurucunun yaşına",
          "Ofis konumuna"
        ],
        correctAnswer: 1,
        explanation: "Yatırımcılar büyük bir pazarı hedefleyen ve hızlı büyüme potansiyeli olan girişimlere yatırım yapar."
      },
      {
        id: "3-4",
        text: "Bir girişimin VC desteklenebilir olması için genellikle nasıl bir büyüme beklenir?",
        options: [
          "Yavaş ve istikrarlı büyüme",
          "Üstel (exponential) büyüme potansiyeli",
          "Sadece karlılık",
          "Bölgesel büyüme"
        ],
        correctAnswer: 1,
        explanation: "Venture capital yatırımcıları üstel büyüme gösterebilecek girişimlere odaklanır."
      },
      {
        id: "3-5",
        text: 'Karlı ama "backable" olmayan bir işletme örneği hangisi olabilir?',
        options: [
          "SaaS platformu",
          "Yerel bir restoranlar zinciri",
          "Yapay zeka girişimi",
          "Fintech platformu"
        ],
        correctAnswer: 1,
        explanation: "Yerel restoranlar karlı olabilir ama ölçeklenebilirlik sınırlı olduğu için VC yatırımı için uygun değildir."
      }
    ]
  },
  {
    id: 4,
    title: "Girişimciler İçin Cofounder Seçimi",
    description: "Doğru ortağı seçmenin kritik önemi",
    difficulty: "medium",
    category: "Co-founder",
    isLocked: false,
    totalQuestions: 5,
    questions: [
      {
        id: "4-1",
        text: "Yatırımcıların bir girişime bakarken en önemli gördüğü gösterge nedir?",
        options: [
          "Ciro ve pazar büyüklüğü",
          "Ekip (kurucu ekip)",
          "Ürünün kalitesi",
          "Pazarlama stratejisi"
        ],
        correctAnswer: 1,
        explanation: "Yatırımcılar için kurucu ekip, başarının en kritik göstergesidir."
      },
      {
        id: "4-2",
        text: "İdeal bir kurucu ekip kaç kişiden oluşmalıdır?",
        options: [
          "En fazla 2 kişi",
          "En fazla 4 kişi",
          "En az 5 kişi",
          "Sayının önemi yoktur"
        ],
        correctAnswer: 1,
        explanation: "İdeal kurucu ekip genellikle 2-4 kişi arasındadır, bu sayı karar alma süreçlerini hızlandırır."
      },
      {
        id: "4-3",
        text: '"Vesting" ve "cliff" kavramları neyi ifade eder?',
        options: [
          "Şirketin değerlemesi ve büyüme oranı",
          "Hisse hakkedişi ve hak etmek için geçmesi gereken süre",
          "Yatırım turları ve funding miktarı",
          "Maaş artışları ve bonus sistemi"
        ],
        correctAnswer: 1,
        explanation: "Vesting hisse hakediş sürecini, cliff ise hak etme için geçmesi gereken minimum süreyi ifade eder."
      },
      {
        id: "4-4",
        text: "Cofounder adayıyla çalışmaya başlamadan önce en önemli yapılması gereken şey nedir?",
        options: [
          "Hemen şirket kurup noter onayı almak",
          "CV ve referansları detaylı incelemek",
          "Beraber vakit geçirip bir şeyler üzerinde çalışarak birbirinizi tanımak",
          "Yatırımcılardan onay almak"
        ],
        correctAnswer: 2,
        explanation: "Ortak olmadan önce birlikte çalışıp uyumu test etmek kritik öneme sahiptir."
      },
      {
        id: "4-5",
        text: "Kurucu ekiplerde görülen hangi durum olumsuz bir işaret olarak değerlendirilir?",
        options: [
          "Farklı üniversitelerden gelmeleri",
          "Her ikisinin de kendini CEO olarak tanımlaması ve görev tanımlarında netlik olmaması",
          "Farklı şehirlerde yaşamaları",
          "Yaş farkının fazla olması"
        ],
        correctAnswer: 1,
        explanation: "Görev tanımlarında belirsizlik ve rol çakışması kurucu ekiplerde ciddi problemlere yol açar."
      }
    ]
  },
  {
    id: 5,
    title: "10 Questions to Discuss with a Potential Co-founder",
    description: "Potansiyel ortağınızla konuşmanız gereken kritik sorular",
    difficulty: "medium",
    category: "Co-founder",
    isLocked: false,
    totalQuestions: 5,
    questions: [
      {
        id: "5-1",
        text: "Y Combinator'a göre, potansiyel bir cofounder ile uyumlu olup olmadığınızı anlamanın en önemli yolu nedir?",
        options: [
          "Detaylı bir soru listesini cevaplamak",
          "Birlikte çok zaman geçirmek ve pratikte iyi çalışıp çalışmadığınızı görmek",
          "CV'leri karşılaştırmak",
          "Yatırımcılardan görüş almak"
        ],
        correctAnswer: 1,
        explanation: "Teorik uyum yerine pratik çalışma deneyimi, cofounder uyumunu anlamanın en etkili yoludur."
      },
      {
        id: "5-2",
        text: "10 anahtar soruyu cevaplamak için en iyi yöntem nedir?",
        options: [
          "Bir toplantıda birlikte cevaplamak",
          "Her kurucunun bağımsız olarak cevap yazıp sonra paylaşması ve tartışması",
          "Sadece bir kişinin cevaplaması yeterlidir",
          "Bir danışmana cevapları yazdırmak"
        ],
        correctAnswer: 1,
        explanation: "Bağımsız cevaplar vererek bireysel düşünceleri ortaya koymak, sonra tartışmak en sağlıklı yaklaşımdır."
      },
      {
        id: "5-3",
        text: "Cofounder ile çalışmaya karar vermeden önce mutlaka yapılması gereken şeylerden biri hangisidir?",
        options: [
          "Şirketi hemen kurmak",
          "Yüz yüze buluşup deneme projesi yapmak",
          "Avukata danışmak",
          "Ofis kiralamak"
        ],
        correctAnswer: 1,
        explanation: "Deneme projesi yaparak gerçek çalışma dinamiklerini görmek kritik öneme sahiptir."
      },
      {
        id: "5-4",
        text: "Başarılı cofounder'lar arasında şaşırtıcı derecede tutarlı olan ortak özellik nedir?",
        options: [
          "Aynı üniversiteden mezun olmaları",
          "İş dışı ilgi alanlarının örtüşmesi",
          "Aynı yaşta olmaları",
          "Aynı şehirde yaşamaları"
        ],
        correctAnswer: 1,
        explanation: "İş dışı ilgi alanlarının örtüşmesi, cofounder'lar arasında güçlü bir bağ oluşturur."
      },
      {
        id: "5-5",
        text: "Potansiyel cofounder hakkında referans görüşmesi yaparken en doğru yaklaşım hangisidir?",
        options: [
          "Gizlice referansları aramak",
          "Şeffaf bir şekilde, ne zaman hazır olduğunuza karar verip önerilen referansları paylaşmak",
          "Sadece LinkedIn'den bakmak",
          "Referans görüşmesi gereksizdir"
        ],
        correctAnswer: 1,
        explanation: "Şeffaflık ve karşılıklı güven, başarılı bir cofounder ilişkisinin temelidir."
      }
    ]
  },
  {
    id: 6,
    title: "Şirketin Bir Gün 100 Milyon Dolar Eder mi?",
    description: "Değerleme, çarpanlar ve büyüme hedefleri üzerine pratik hesaplar",
    difficulty: "medium",
    category: "Validation",
    isLocked: false,
    totalQuestions: 5,
    questions: [
      {
        id: "6-1",
        text: "Şirket değeri hesaplanırken kullanılan yöntemlerden biri hangisidir?",
        options: [
          "Sadece ciro hesabı",
          "Çarpan yöntemi",
          "Sadece müşteri sayısı",
          "Ofis büyüklüğü"
        ],
        correctAnswer: 1,
        explanation: "Değerleme sıklıkla gelir veya MRR/ARR üzerine çarpan uygulanarak yapılır."
      },
      {
        id: "6-2",
        text: "SaaS şirketlerinde değerleme çarpanı genellikle neyin üzerinden hesaplanır?",
        options: [
          "Geçen yılın toplam geliri",
          "Şirketin önündeki 12 ay için toplam gelir tahmini",
          "Sadece son ayın geliri",
          "Toplam müşteri sayısı"
        ],
        correctAnswer: 1,
        explanation: "İleriye dönük 12 aylık gelir (forward revenue) SaaS değerlemelerinde yaygındır."
      },
      {
        id: "6-3",
        text: "Yazıya göre, 100 milyon dolara satılacak bir SaaS şirketinin 5. yıl geliri yaklaşık ne kadar olmalıdır? (Basitleştirilmiş hesapla)",
        options: [
          "5 milyon dolar",
          "10 milyon dolar",
          "18 milyon dolar",
          "50 milyon dolar"
        ],
        correctAnswer: 2,
        explanation: "Örnek hesapta 5. yıl ~18M$ gelir seviyesine ulaşmak hedeflenir."
      },
      {
        id: "6-4",
        text: "Startup'ın Türkiye'de olması ve gelirinin önemli kısmının TL bazlı olması değerleme çarpanını nasıl etkiler?",
        options: [
          "Artırır",
          "Etkilemez",
          "İndirim görmesine neden olur",
          "İki katına çıkarır"
        ],
        correctAnswer: 2,
        explanation: "Kur ve ülke riski nedeniyle çarpanlarda genellikle iskonto uygulanır."
      },
      {
        id: "6-5",
        text: "Yazıda verilen örneğe göre, 5. yılda bile hala ayda %5 büyüyen ve son ayda ~$1.87 milyon MRR'ye ulaşan bir KOBİ SaaS şirketinin (aylık ortalama $100 alıyorsa) yaklaşık kaç müşterisi olmalıdır?",
        options: [
          "2.000 müşteri",
          "10.000 müşteri",
          "20.000 müşteri",
          "200.000 müşteri"
        ],
        correctAnswer: 2,
        explanation: "1.87M$ / 100$ ≈ 18.700; en yakın seçenek ~20.000 müşteridir."
      }
    ]
  }
];

