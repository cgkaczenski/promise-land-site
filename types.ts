export interface Image {
  id: string;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  isFeatured: boolean;
  images: Image[];
}

export interface Post {
  id: string;
  name: string;
  description: string;
  isFeatured: boolean;
  images: Image[];
  date: string;
}
