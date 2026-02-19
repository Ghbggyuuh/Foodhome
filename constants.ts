import { Restaurant } from './types';

export const WHATSAPP_NUMBER = "+918861034503";

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'mahima',
    name: 'HOTEL MAHIMA',
    address: 'Raja Hanumappa Shetty Rd, near POST OFFICE, New Town, Vivekanand Nagar, Bangarapet, Karnataka 563114',
    recommended: 'South Indian & quick meals',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800',
    category: 'Restaurant',
    menu: [
      { id: 'm1', name: 'Veg Thali', price: 90 },
      { id: 'm2', name: 'Idli Sambar', price: 35 },
      { id: 'm3', name: 'Masala Dosa', price: 55 },
      { id: 'm4', name: 'Tea / Coffee', price: 15 }
    ]
  },
  {
    id: 'sizzlly',
    name: 'Sizzlly Chicken Bangarpet',
    address: '1st floor Apollo pharmacy building HIS road near Old Bus stand, Bangarapet, Karnataka 563114',
    recommended: 'Non-veg & grilled items',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    category: 'Restaurant',
    menu: [
      { id: 's1', name: 'Chicken Biryani', price: 160 },
      { id: 's2', name: 'Fried Chicken', price: 180 },
      { id: 's3', name: 'Chicken Nuggets', price: 120 },
      { id: 's4', name: 'Soft Drinks', price: 30 }
    ]
  },
  {
    id: 'ravi-biryani',
    name: 'B.G.T Ravi Biryani Hotel',
    address: 'Coronation Rd, near Balamurgan temple, taluq, Bangarapet, Karnataka 563114',
    recommended: 'Biryani & lunch plates',
    phone: '+919448663459',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=800',
    category: 'Restaurant',
    menu: [
      { id: 'r1', name: 'Mutton Biryani', price: 250 },
      { id: 'r2', name: 'Chicken Biryani', price: 150 },
      { id: 'r3', name: 'Veg Biryani', price: 100 },
      { id: 'r4', name: 'Raita', price: 20 }
    ]
  },
  {
    id: 'surabhi',
    name: 'Hotel Shri Surabhi',
    address: 'Madiah Rd, Vivekanand Nagar, Bangarapet, Karnataka 563114',
    recommended: 'Vegetarian meals',
    phone: '+918660945414',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=800',
    category: 'Restaurant',
    menu: [
      { id: 'su1', name: 'South Indian Breakfast (Dosa, Idli)', price: 60 },
      { id: 'su2', name: 'Thali Lunch', price: 100 },
      { id: 'su3', name: 'Snacks & Chutneys', price: 50 }
    ]
  },
  {
    id: 'vijaya',
    name: 'Vijaya Pure-Veg Hotel',
    address: 'Taluk office road, panduranga street, Bangarapet, Karnataka 563114',
    recommended: 'Pure veg comfort food',
    phone: '+919448155251',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800',
    category: 'Restaurant',
    menu: [
      { id: 'v1', name: 'Chole Bhature', price: 70 },
      { id: 'v2', name: 'Veg Biryani', price: 110 },
      { id: 'v3', name: 'Paneer Masala', price: 150 },
      { id: 'v4', name: 'Paratha', price: 30 }
    ]
  },
  {
    id: 'mubarak',
    name: 'MUBARAK HOTEL Bangarpet',
    address: '231 His, Bangarpet Rd, Vivekanand Nagar, Bangarapet, Karnataka 563114',
    recommended: 'Lunch & dinner mains',
    phone: '+919916915915',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800',
    category: 'Restaurant',
    menu: [
      { id: 'mu1', name: 'Chicken Curry', price: 160 },
      { id: 'mu2', name: 'Egg Roast', price: 70 },
      { id: 'mu3', name: 'Chapati + Veg Curry', price: 60 },
      { id: 'mu4', name: 'Rice Meals', price: 80 }
    ]
  }
];

export const SNACKS: Restaurant[] = [
  {
    id: 'choice-chat',
    name: 'CHOICE CHAT CORNER',
    address: 'Bangarpet',
    recommended: 'Pani Puri, Masala Puri, Bhel',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=800',
    category: 'Snacks',
    menu: [
      { id: 'c1', name: 'Pani Puri', price: 30 },
      { id: 'c2', name: 'Masala Puri', price: 35 },
      { id: 'c3', name: 'Bhel', price: 35 }
    ]
  },
  {
    id: 'venkateshwara',
    name: 'Sri Venkateshwara Snacks Corner',
    address: 'Bangarpet',
    recommended: 'Pani Puri, Sev Puri',
    image: 'https://images.unsplash.com/photo-1505253503163-95846f48f572?auto=format&fit=crop&q=80&w=800',
    category: 'Snacks',
    menu: [
      { id: 'vsc1', name: 'Pani Puri', price: 30 },
      { id: 'vsc2', name: 'Sev Puri', price: 40 }
    ]
  }
];