import { Resource } from "@/types/resource";

export const INITIAL_RESOURCES: Resource[] = [
  // Startup Ideas
  {
    id: "1",
    type: "article",
    title: "How to Get Startup Ideas",
    url: "http://paulgraham.com/startupideas.html",
    category: "Startup Ideas",
    author: "Paul Graham",
    description: "Paul Graham'ın startup fikri bulma üzerine klasikleşmiş makalesi",
    addedAt: new Date("2024-01-01")
  },
  {
    id: "2",
    type: "youtube",
    title: "How to Get and Evaluate Startup Ideas",
    url: "https://www.youtube.com/watch?v=Th8JoIan4dg",
    category: "Startup Ideas",
    duration: "50 dk",
    author: "Y Combinator",
    description: "by Y Combinator",
    addedAt: new Date("2024-01-02")
  },
  {
    id: "3",
    type: "youtube",
    title: "Why Isn't My Business Venture Backable?",
    url: "https://www.youtube.com/watch?v=PEDevEO1ArQ",
    category: "Validation",
    duration: "10 dk",
    author: "Hustle Fund",
    description: "by Hustle Fund",
    addedAt: new Date("2024-01-03")
  },

  // Co-founder
  {
    id: "4",
    type: "blog",
    title: "Girişimciler İçin Co-founder Seçimi",
    url: "https://www.qnbeyond.com/blog/cofounder-secimi",
    category: "Co-founder",
    author: "QNB Beyond",
    description: "Doğru ortağı seçmenin kritik önemi",
    addedAt: new Date("2024-01-04")
  },
  {
    id: "5",
    type: "blog",
    title: "10 Questions to Discuss with a Potential Co-founder",
    url: "https://www.ycombinator.com/blog/10-questions-to-discuss-with-a-potential-co-founder",
    category: "Co-founder",
    author: "Y Combinator",
    description: "Potansiyel ortağınızla konuşmanız gereken 10 kritik soru",
    addedAt: new Date("2024-01-05")
  },
  // Validation
  {
    id: "6",
    type: "blog",
    title: "Şirketin Bir Gün 100 Milyon Dolar Eder Mi?",
    url: "https://medium.com/giri%C5%9Fimciye-t%C3%BCyo/%C5%9Firketin-bir-g%C3%BCn-100-milyon-dolar-eder-mi-7ba8aec5e17c",
    category: "Validation",
    author: "Girişimciye Tüyo",
    description: "Startup potansiyelini değerlendirme kriterleri",
    addedAt: new Date("2024-01-06")
  },

  // External Resources

];
