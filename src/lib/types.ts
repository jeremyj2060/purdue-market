export type Category =
  | "Furniture"
  | "Electronics"
  | "Textbooks"
  | "Kitchen"
  | "Clothing"
  | "Dorm Essentials"
  | "Sports & Outdoors"
  | "Free Stuff"
  | "Other";

export type Condition = "New" | "Like New" | "Good" | "Fair" | "Well Loved";

export type ListingStatus = "active" | "sold" | "pending";

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  condition: Condition;
  images: string[];
  seller: Seller;
  location: string;
  createdAt: string;
  status: ListingStatus;
  isFeatured?: boolean;
}

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  graduationYear: number;
  major: string;
  rating: number;
  listingsCount: number;
}
