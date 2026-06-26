export type Category = 
  | 'TODOS' 
  | 'MOTOS' 
  | 'REPUESTOS' 
  | 'ACCESORIOS' 
  | 'CASCOS' 
  | 'INDUMENTARIA' 
  | 'PRODUCTOS DE FUERZA' 
  | 'KIDS' 
  | 'MÁS';

export interface NavDropdownItem {
  label: string;
  subCategoryKey: string;
}

export interface NavItemConfig {
  category: Category;
  dropdown?: NavDropdownItem[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  subCategory: string;
  price: number;
  formattedPrice: string;
  image: string;
  category: Category;
  isNew?: boolean;
  isFeatured?: boolean;
  specs?: {
    engine?: string;
    power?: string;
    weight?: string;
    material?: string;
    certification?: string;
  };
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

