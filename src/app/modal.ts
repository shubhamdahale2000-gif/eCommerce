export interface LoginData {
  email: string;
  password: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  availabilityStatus: string;
  thumbnail: string;
}
