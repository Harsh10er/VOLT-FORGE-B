
export enum Category {
  Hardware = 'Hardware',
  Software = 'Software',
  Reviews = 'Reviews',
  News = 'News',
  Guides = 'Guides',
}

export interface Author {
  name: string;
  avatarUrl: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  author: Author;
  category: Category;
  publishedDate: string;
  tags: string[];
}
