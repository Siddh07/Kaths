export interface ICategory {
  id: string;
  name: string;
  slug: string;
  thumbnail: string;
  created_at: Date;
  updated_at: Date;
}

export interface IProductPreview {
  id: string;
  name: string;
  slug?: string;
  thumbnail1: string;
  category_name?: string | null;
  new_arrival?: boolean | null;
  created_at: Date;
  updated_at: Date;
}

export interface IProduct {
  id: string;
  name: string;
  slug: string;
  thumbnail1: string;
  thumbnail2: string | null;
  thumbnail3: string | null;
  top_description: string | null;
  left_description: string | null;
  bottom_description: string | null;
  design_number: string | null;
  category_id: string | null;
  created_at: Date;
  updated_at: Date;
}
