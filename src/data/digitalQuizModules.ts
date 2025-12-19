import { QuizModule } from "@/types/quiz";

// Dijital Köprü'ye özel quizler
export const DIGITAL_QUIZ_MODULES: QuizModule[] = [
    {
        id: 7,
        title: "Elektronik Teminat Mektubu Mobil Bankacılık'tan Nasıl Alınır?",
        description: "QNB'nin elektronik teminat mektubu alma süreci",
        difficulty: "easy",
        category: "Dijital Bankacılık",
        isLocked: false,
        totalQuestions: 5,
        questions: [
            {
                id: "7-1",
                text: "Elektronik teminat mektubu nedir?",
                options: [
                    "Kredi kartı limiti artırma işlemi",
                    "Dijital ortamda düzenlenen, kağıt teminat mektubu ile aynı hukuki geçerliliğe sahip belge",
                    "Mobil uygulamada para gönderme işlemi",
                    "Banka hesabı açma işlemi"
                ],
                correctAnswer: 1,
                explanation: "Elektronik teminat mektubu, dijital ortamda düzenlenen ve kağıt mektupla aynı hukuki geçerliliğe sahip bir garantidir."
            },
            {
                id: "7-2",
                text: "Elektronik teminat mektubu mobil bankacılıktan almanın en büyük avantajı nedir?",
                options: [
                    "Daha yüksek faiz oranları sunması",
                    "Şubeye gitmeden, hızlı ve dijital olarak alınabilmesi",
                    "Sadece büyük şirketler için uygun olması",
                    "Kredi notunu artırması"
                ],
                correctAnswer: 1,
                explanation: "Mobil bankacılık üzerinden işlem yaparak şubeye gitmeden, hızlıca teminat mektubu alabilirsiniz."
            },
            {
                id: "7-3",
                text: "Teminat mektubu genellikle hangi tür işlemler için kullanılır?",
                options: [
                    "Kişisel alışverişler için",
                    "Kamu ihaleleri, sözleşme garantileri ve ticari işlemler için",
                    "Yurt dışı seyahatler için",
                    "Investment işlemleri için"
                ],
                correctAnswer: 1,
                explanation: "Teminat mektupları özellikle kamu ihaleleri, sözleşme garantileri ve ticari işlemlerde güvence olarak kullanılır."
            },
            {
                id: "7-4",
                text: "Elektronik teminat mektubu başvurusu için genellikle hangi belge gerekmez?",
                options: [
                    "Şirketin vergi levhası",
                    "İmza sirküleri",
                    "Passport fotoğrafı",
                    "Faaliyet belgesi"
                ],
                correctAnswer: 2,
                explanation: "Passport fotoğrafı genellikle teminat mektubu başvurusu için gerekli bir belge değildir."
            },
            {
                id: "7-5",
                text: "Elektronik teminat mektubunun geçerlilik süresi genellikle nasıl belirlenir?",
                options: [
                    "Bankanın belirlediği standart süreyle",
                    "Sözleşme veya ihale süresine göre esnek olarak",
                    "Her zaman 1 yıl olarak sabitlenir",
                    "Müşterinin talebine göre istediği süre kadar"
                ],
                correctAnswer: 1,
                explanation: "Teminat mektubunun süresi, ilgili sözleşme veya ihale takvimine göre esnek şekilde belirlenir."
            }
        ]
    },
    {
        id: 8,
        title: "Sıfırdan e-Ticarete Başla: Pazaryerinde İlk Satışını 1 Haftada Yap!",
        description: "E-Ticaret 101: Pazaryerinde başlangıç rehberi",
        difficulty: "easy",
        category: "E-Ticaret",
        isLocked: false,
        totalQuestions: 5,
        questions: [
            {
                id: "8-1",
                text: "E-ticarete başlarken pazaryeri seçmenin en önemli nedeni nedir?",
                options: [
                    "Daha yüksek komisyon oranları sunması",
                    "Mevcut müşteri trafiği ve güvenilir altyapı sağlaması",
                    "Kendi web sitesi kurmaktan daha kolay olması",
                    "Reklam yapmaya gerek kalmaması"
                ],
                correctAnswer: 1,
                explanation: "Pazaryerleri hazır müşteri kitlesi ve güvenilir altyapı sunarak başlangıç için idealdir."
            },
            {
                id: "8-2",
                text: "İlk haftada satış yapmanın en kritik faktörü nedir?",
                options: [
                    "Binlerce ürün çeşitliliği oluşturmak",
                    "Doğru ürün seçimi, rekabetçi fiyatlama ve görseller",
                    "Pahalı reklam kampanyaları yapmak",
                    "Sosyal medyada çok takipçiye sahip olmak"
                ],
                correctAnswer: 1,
                explanation: "Doğru ürün, uygun fiyat ve kaliteli görseller ilk satış için en önemli faktörlerdir."
            },
            {
                id: "8-3",
                text: "Pazaryerinde ürün listelemesi yaparken en çok dikkat edilmesi gereken şey nedir?",
                options: [
                    "Ürün açıklamasının uzun olması",
                    "Kaliteli ürün fotoğrafları ve doğru anahtar kelimeler",
                    "En düşük fiyatı sunmak",
                    "Maksimum komisyon ödemek"
                ],
                correctAnswer: 1,
                explanation: "Kaliteli görseller ve doğru anahtar kelimeler ürünün bulunmasını ve satışını artırır."
            },
            {
                id: "8-4",
                text: "E-ticarette kargo ve teslimat süreci için en iyi yaklaşım nedir?",
                options: [
                    "En ucuz kargo şirketini seçmek",
                    "Hızlı teslimat ve güvenli paketleme önceliklendirmek",
                    "Kargo süresini uzatıp maliyeti düşürmek",
                    "Müşteriye teslimat bilgisi vermemek"
                ],
                correctAnswer: 1,
                explanation: "Hızlı ve güvenli teslimat müşteri memnuniyeti için kritik öneme sahiptir."
            },
            {
                id: "8-5",
                text: "Pazaryerinde başarılı olmak için en önemli strateji nedir?",
                options: [
                    "Sadece fiyat rekabeti yapmak",
                    "Müşteri yorumlarına önem vermek ve sürekli iyileştirme",
                    "Reklam yapmamaya çalışmak",
                    "Ürün çeşitliliğini sınırlı tutmak"
                ],
                correctAnswer: 1,
                explanation: "Müşteri yorumları ve geri bildirimler, pazaryerinde başarının anahtarıdır."
            }
        ]
    },
    {
        id: 9,
        title: "SmartBrandMind'ın Dijital Dönüşüm Hikayesi",
        description: "SmartBrandMind şirketinin dijital dönüşüm süreci",
        difficulty: "medium",
        category: "Dijital Dönüşüm",
        isLocked: false,
        totalQuestions: 5,
        questions: [
            {
                id: "9-1",
                text: "Dijital dönüşümün temel amacı nedir?",
                options: [
                    "Sadece teknoloji yatırımı yapmak",
                    "İş süreçlerini dijital teknolojilerle yeniden yapılandırarak verimliliği artırmak",
                    "Sosyal medyada aktif olmak",
                    "Web sitesi kurmak"
                ],
                correctAnswer: 1,
                explanation: "Dijital dönüşüm, iş süreçlerini teknolojiyle optimize ederek verimlilik ve rekabet avantajı sağlar."
            },
            {
                id: "9-2",
                text: "SmartBrandMind gibi şirketlerin dijital dönüşümde karşılaştığı en büyük zorluk nedir?",
                options: [
                    "Yeterli bütçe bulamamak",
                    "Mevcut çalışanların yeni teknolojilere adaptasyonu ve kültürel değişim",
                    "Teknoloji eksikliği yaşamak",
                    "Müşteri taleplerinin az olması"
                ],
                correctAnswer: 1,
                explanation: "Kültürel değişim ve çalışan adaptasyonu, dijital dönüşüm projelerinin en kritik zorluklarındandır."
            },
            {
                id: "9-3",
                text: "Başarılı bir dijital dönüşüm projesinde en önemli faktör nedir?",
                options: [
                    "Sadece teknoloji seçimi",
                    "Liderlik desteği, çalışan eğitimi ve aşamalı implementasyon",
                    "Hızlı sonuç beklemek",
                    "Dış danışmanlara tamamen güvenmek"
                ],
                correctAnswer: 1,
                explanation: "Liderlik desteği ve çalışan eğitimi, dijital dönüşümün başarısı için kritik öneme sahiptir."
            },
            {
                id: "9-4",
                text: "Dijital dönüşümde veri analitiği neden önemlidir?",
                options: [
                    "Sadece raporlama için",
                    "Karar alma süreçlerini veriye dayalı hale getirerek performansı ölçmek",
                    "Müşteri verilerini depolamak için",
                    "Yasal zorunluluk olduğu için"
                ],
                correctAnswer: 1,
                explanation: "Veri analitiği, stratejik kararları destekleyerek dönüşüm başarısını ölçülebilir kılar."
            },
            {
                id: "9-5",
                text: "Dijital dönüşüm yatırımının geri dönüşünü (ROI) nasıl ölçebilirsiniz?",
                options: [
                    "Sadece teknoloji maliyetine bakarak",
                    "Verimlilik artışı, maliyet tasarrufu ve müşteri memnuniyeti gibi metriklerle",
                    "Çalışan sayısına bakarak",
                    "Sosyal medya takipçi sayısına bakarak"
                ],
                correctAnswer: 1,
                explanation: "ROI ölçümünde verimlilik, maliyet tasarrufu ve müşteri memnuniyeti gibi çok yönlü metrikler kullanılır."
            }
        ]
    },
    {
        id: 10,
        title: "KOBİ'ler İçin En İyi Chatbot Araçları: 7/24 Müşteri Hizmeti Sağlama",
        description: "KOBİ'ler için chatbot çözümleri ve otomatik müşteri hizmetleri",
        difficulty: "medium",
        category: "Müşteri Hizmetleri",
        isLocked: false,
        totalQuestions: 5,
        questions: [
            {
                id: "10-1",
                text: "KOBİ'ler için chatbot kullanmanın en büyük avantajı nedir?",
                options: [
                    "Yüksek kurulum maliyeti sunması",
                    "7/24 hizmet vererek insan kaynağı maliyetlerini düşürmesi",
                    "Sadece büyük şirketler için uygun olması",
                    "Teknik bilgi gerektirmemesi"
                ],
                correctAnswer: 1,
                explanation: "Chatbotlar sürekli hizmet vererek personel maliyetlerini düşürür ve müşteri memnuniyetini artırır."
            },
            {
                id: "10-2",
                text: "KOBİ'ler için en uygun chatbot türü hangisidir?",
                options: [
                    "Sadece AI tabanlı karmaşık sistemler",
                    "Kurulumu kolay, maliyeti düşük ve temel soruları yanıtlayabilen sistemler",
                    "Sadece sesli yanıt veren botlar",
                    "Özel sunucu gerektiren sistemler"
                ],
                correctAnswer: 1,
                explanation: "KOBİ'ler için basit, maliyet etkin ve kolay kurulan chatbot çözümleri daha uygundur."
            },
            {
                id: "10-3",
                text: "Başarılı bir müşteri hizmeti chatbot'u hangi özelliğe sahip olmalıdır?",
                options: [
                    "Sadece tek dil desteği sunması",
                    "Karmaşık soruları insan operatöre yönlendirebilmesi",
                    "Sadece yazılı iletişim yapması",
                    "Yüksek maliyetli olması"
                ],
                correctAnswer: 1,
                explanation: "İyi bir chatbot, basit soruları yanıtlarken karmaşık durumları insan operatöre yönlendirebilmelidir."
            },
            {
                id: "10-4",
                text: "Chatbot implementasyonunda en kritik adım nedir?",
                options: [
                    "En pahalı sistemi seçmek",
                    "Müşteri yolculuğunu haritalayıp sık sorulan soruları belirlemek",
                    "Hemen tüm süreçleri otomatize etmek",
                    "Teknik ekip kiralamak"
                ],
                correctAnswer: 1,
                explanation: "Müşteri ihtiyaçlarını anlamak ve sık sorulan soruları belirlemek başarının anahtarıdır."
            },
            {
                id: "10-5",
                text: "Chatbot performansını nasıl ölçebilirsiniz?",
                options: [
                    "Sadece maliyetine bakarak",
                    "Müşteri memnuniyeti, çözüm oranı ve yanıt süresi gibi metriklerle",
                    "Kullanıcı sayısına bakarak",
                    "Teknik özelliklerine bakarak"
                ],
                correctAnswer: 1,
                explanation: "Chatbot başarısı, müşteri memnuniyeti, problem çözme oranı ve hız gibi metriklerle ölçülür."
            }
        ]
    },
    {
        id: 11,
        title: "E-Ticaret Pazaryerlerinde Performans Artırma",
        description: "Pazaryerlerinde satış performansını artırma stratejileri",
        difficulty: "medium",
        category: "E-Ticaret",
        isLocked: false,
        totalQuestions: 5,
        questions: [
            {
                id: "11-1",
                text: "Pazaryerlerinde performans artırmanın en önemli faktörü nedir?",
                options: [
                    "Sadece düşük fiyat sunmak",
                    "Ürün görünürlüğü, pozitif yorumlar ve hızlı teslimat",
                    "Maksimum ürün sayısı listelemek",
                    "Reklam yapmamak"
                ],
                correctAnswer: 1,
                explanation: "Görünürlük, güvenilir yorumlar ve hızlı teslimat pazaryerinde başarıyı belirler."
            },
            {
                id: "11-2",
                text: "Pazaryeri algoritmalarında üst sıralarda çıkmak için en etkili strateji nedir?",
                options: [
                    "Sadece fiyat düşürmek",
                    "Satış hızını, müşteri memnuniyetini ve stok yönetimini optimize etmek",
                    "Az ürün listelemek",
                    "Müşteri sorularını yanıtsız bırakmak"
                ],
                correctAnswer: 1,
                explanation: "Algoritmalar, satış hızı, memnuniyet ve stok yönetimi gibi performans metriklerini değerlendirir."
            },
            {
                id: "11-3",
                text: "Pazaryerinde rekabet analizi yaparken en çok dikkat edilmesi gereken şey nedir?",
                options: [
                    "Rakip sayısını saymak",
                    "Fiyatlandırma, ürün görselleri, yorum sayıları ve pazarlama stratejileri",
                    "Sadece rakip isimlerini öğrenmek",
                    "Rakiplerin sosyal medyasını takip etmek"
                ],
                correctAnswer: 1,
                explanation: "Kapsamlı rekabet analizi, fiyat, görseller, yorumlar ve stratejileri içermelidir."
            },
            {
                id: "11-4",
                text: "Pazaryerinde stok yönetiminin önemi nedir?",
                options: [
                    "Stok bitmesi sorun teşkil etmez",
                    "Stokta kalmamak satış kaybına, fazla stok maliyet artışına neden olur",
                    "Her zaman bol stok tutmak gerekir",
                    "Stok yönetimi不重要"
                ],
                correctAnswer: 1,
                explanation: "Optimal stok yönetimi, satış kaybını önler ve maliyetleri kontrol altında tutar."
            },
            {
                id: "11-5",
                text: "Pazaryerinde müşteri hizmetleri kalitesini artırmanın en iyi yolu nedir?",
                options: [
                    "Müşteri sorularını geç yanıtlamak",
                    "Hızlı yanıtlar, çözüm odaklı yaklaşım ve proaktif iletişim",
                    "Sadece otomatik yanıtlar kullanmak",
                    "Müşteri geri bildirimlerini dikkate almamak"
                ],
                correctAnswer: 1,
                explanation: "Hızlı ve etkili müşteri hizmetleri, sadakati artırır ve performansı yükseltir."
            }
        ]
    },
    {
        id: 12,
        title: "Atıktan Ürüne: İleri Dönüşümle Sürdürülebilirlik",
        description: "İleri dönüşüm teknolojileri ile sürdürülebilir üretim",
        difficulty: "medium",
        category: "Sürdürülebilirlik",
        isLocked: false,
        totalQuestions: 5,
        questions: [
            {
                id: "12-1",
                text: "İleri dönüşüm (upcycling) ile geri dönüşüm (recycling) arasındaki temel fark nedir?",
                options: [
                    "Aynı şeylerdir, fark yoktur",
                    "Geri dönüşüm malzemeyi düşük kaliteli ürüne, ileri dönüşüm daha yüksek değerli ürüne dönüştürür",
                    "İleri dönüşüm sadece plastik için kullanılır",
                    "Geri dönüşüm daha pahalıdır"
                ],
                correctAnswer: 1,
                explanation: "İleri dönüşüm, atıkları daha yüksek değerli ve kaliteli ürünlere dönüştürerek artı değer yaratır."
            },
            {
                id: "12-2",
                text: "Sürdürülebilir üretimde en önemli hedef nedir?",
                options: [
                    "Maksimum kâr elde etmek",
                    "Doğal kaynakları verimli kullanarak çevresel etkiyi azaltmak",
                    "Üretim hızını artırmak",
                    "Çalışan sayısını azaltmak"
                ],
                correctAnswer: 1,
                explanation: "Sürdürülebilir üretim, kaynak verimliliği ve çevresel etki minimizasyonu hedefler."
            },
            {
                id: "12-3",
                text: "İleri dönüşüm uygulamaları işletmelere hangi avantajı sağlar?",
                options: [
                    "Sadece maliyet artışı",
                    "Ek gelir kaynakları, marka imajı güçlenmesi ve atık yönetimi maliyetlerinin düşmesi",
                    "Sadece yasal zorunlulukları yerine getirme",
                    "Üretim sürecini karmaşıklaştırma"
                ],
                correctAnswer: 1,
                explanation: "İleri dönüşüm, yeni gelir kaynakları yaratır ve marka değerini artırır."
            },
            {
                id: "12-4",
                text: "Döngüsel ekonomi (circular economy) modelinde amaç nedir?",
                options: [
                    "Ürünleri bir kez kullanıp atmak",
                    "Ürünlerin ömrünü uzatarak, geri dönüştürerek ve atıkları minimize ederek kaynakları sürekli döngüde tutmak",
                    "Sadece yeni kaynaklar kullanmak",
                    "Atıkları depolamak"
                ],
                correctAnswer: 1,
                explanation: "Döngüsel ekonomi, kaynakların sürekli kullanımını sağlayarak atık oluşumunu engeller."
            },
            {
                id: "12-5",
                text: "Bir şirketin sürdürülebilirlik stratejisi geliştirirken ilk adımı ne olmalıdır?",
                options: [
                    "Hemen pahalı teknolojiler satın almak",
                    "Mevcut atık kaynaklarını analiz edip improvement fırsatları belirlemek",
                    "Sosyal medyada sürdürülebilirlik reklamı yapmak",
                    "Çalışanları değiştirmek"
                ],
                correctAnswer: 1,
                explanation: "Sürdürülebilirlik yolculuğu, mevcut durum analizi ve somut fırsatların belirlenmesiyle başlar."
            }
        ]
    }
];
