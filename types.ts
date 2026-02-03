
export interface Product {
  id: number;
  name: string;
  category: 'Perfume' | 'Watch' | 'Headphones' | 'Microphone';
  price: number;
  image: string;
  stock: number;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}