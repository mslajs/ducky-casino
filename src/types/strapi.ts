export interface StrapiImage {
  data: {
    id: number;
    attributes: {
      url: string;
      alternativeText?: string;
      caption?: string;
      width?: number;
      height?: number;
    };
  } | null;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface BonusOffer {
  id: number;
  name: string;
  logo: StrapiImage;
  bonusTitle: string;
  bonusTerms: string;
  rating: number;
  affiliateUrl: string;
  isFeatured: boolean;
  category: Category;
}

export interface Guide {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: StrapiImage;
}

// Generic Strapi list API response shape
export interface StrapiListResponse<T> {
  data: Array<{
    id: number;
    attributes: T;
  }>;
}

export interface StrapiSingleResponse<T> {
  data: {
    id: number;
    attributes: T;
  };
}
