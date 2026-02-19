
export interface MenuItem {
  id: string;
  name: string;
  price?: number; // Optional as per user text (verified later)
  category?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  recommended: string;
  phone?: string;
  menu: MenuItem[];
  image: string;
  category: 'Restaurant' | 'Snacks';
}

export interface CartItem extends MenuItem {
  quantity: number;
  restaurantName: string;
}
