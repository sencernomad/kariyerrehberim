export type ResourceType = 'youtube' | 'article' | 'blog' | 'external';

export type ResourceCategory =
  | 'Startup Ideas'
  | 'Co-founder'
  | 'Validation'
  | 'Fundraising'
  | 'Product'
  | 'Growth'
  | 'Dijital Bankacılık'
  | 'E-Ticaret'
  | 'Dijital Dönüşüm'
  | 'Müşteri Hizmetleri'
  | 'Sürdürülebilirlik'
  | 'Finansal Kiralama';

export interface Resource {
  id: string;
  type: ResourceType;
  title: string;
  url: string;
  category: ResourceCategory;
  description?: string;
  duration?: string; // For videos
  author?: string;
  addedAt: Date;
}

