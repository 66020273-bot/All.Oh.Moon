export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price_1d: number;
  price_3d: number;
  price_7d: number;
  category_id: number;
  category_name?: string;
  images: string[];
  sizes: string[];
  fabric: string;
  availability?: string;
  is_featured: number;
}

export interface Booking {
  id: number;
  product_id: number;
  customer_name: string;
  customer_email: string;
  start_date: string;
  end_date: string;
  total_price: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export interface SiteSettings {
  site_name: string;
  theme: {
    primary: string;
    accent: string;
    text: string;
    fontSans: string;
    fontSerif: string;
  };
}
