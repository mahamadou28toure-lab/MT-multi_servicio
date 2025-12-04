export interface HouseModel {
  id: number;
  name: string;
  type: 'Moderno' | 'Económica' | 'Grande' | 'Tradicional';
  bedrooms: number;
  bathrooms: number;
  imageUrl: string;
  description: string;
}

export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  type: 'Casa' | 'Terreno';
  imageUrl: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  location: string;
}

export enum CollaborationType {
  SUPPLIER = 'supplier',
  TRUCK_OWNER = 'truck_owner',
  DRIVER = 'driver',
  SELLER = 'seller'
}

export interface NavItem {
  label: string;
  path: string;
}