export interface Car {
  id: number;
  name: string;
  price: string;
  description: string;
  year: number;
  km: number;
  fuel: string;
  transmission: string;
  badge: string;
  badgeColor: string;
  priceValue: number;
  features: string[];
  color: string;
  location: string;
  image?: string;
  cartId?: number;
  quantity?: number;
}

export interface FilterOptions {
  brand: string;
  priceRange: string;
  fuelType: string;
  transmission: string;
}