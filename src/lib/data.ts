import { Listing, Seller, Category } from "./types";

const sellers: Seller[] = [
  {
    id: "s1",
    name: "Alex Chen",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Alex",
    graduationYear: 2025,
    major: "Computer Science",
    rating: 4.9,
    listingsCount: 8,
  },
  {
    id: "s2",
    name: "Maya Patel",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Maya",
    graduationYear: 2025,
    major: "Mechanical Engineering",
    rating: 4.7,
    listingsCount: 5,
  },
  {
    id: "s3",
    name: "Jordan Williams",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Jordan",
    graduationYear: 2025,
    major: "Nursing",
    rating: 5.0,
    listingsCount: 12,
  },
  {
    id: "s4",
    name: "Sam Rivera",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sam",
    graduationYear: 2026,
    major: "Business Management",
    rating: 4.8,
    listingsCount: 3,
  },
  {
    id: "s5",
    name: "Taylor Kim",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Taylor",
    graduationYear: 2025,
    major: "Electrical Engineering",
    rating: 4.6,
    listingsCount: 7,
  },
  {
    id: "s6",
    name: "Chris Morgan",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Chris",
    graduationYear: 2025,
    major: "Psychology",
    rating: 4.9,
    listingsCount: 4,
  },
];

export const listings: Listing[] = [
  {
    id: "1",
    title: "IKEA MALM Desk - White",
    description:
      "Great condition IKEA MALM desk, perfect for studying. Has a pull-out panel for extra workspace. Minor scratches on the surface but barely noticeable. Purchased 2 years ago for $180. Must pick up from Purdue Village.",
    price: 65,
    category: "Furniture",
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600&h=400&fit=crop",
    ],
    seller: sellers[0],
    location: "Purdue Village",
    createdAt: "2025-04-10T10:00:00Z",
    status: "active",
    isFeatured: true,
  },
  {
    id: "2",
    title: 'Samsung 27" 4K Monitor',
    description:
      'Samsung 27" 4K UHD monitor, model LU28E590DS. Perfect for coding, design work, or gaming. No dead pixels, comes with original box and cables. Adjustable stand included.',
    price: 180,
    category: "Electronics",
    condition: "Like New",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=400&fit=crop",
    ],
    seller: sellers[1],
    location: "Hawkins Hall",
    createdAt: "2025-04-09T14:30:00Z",
    status: "active",
    isFeatured: true,
  },
  {
    id: "3",
    title: "Organic Chemistry Textbook Bundle",
    description:
      "Includes Klein's Organic Chemistry 4th Edition and the Solutions Manual. Some highlighting in the textbook but otherwise great condition. Perfect for CHM 26100/26200.",
    price: 40,
    category: "Textbooks",
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop",
    ],
    seller: sellers[2],
    location: "Hillenbrand Hall",
    createdAt: "2025-04-08T09:15:00Z",
    status: "active",
  },
  {
    id: "4",
    title: "Mini Fridge - Midea 3.1 cu ft",
    description:
      "Midea compact refrigerator, 3.1 cubic feet. Has a small freezer compartment. Works perfectly, just cleaned and sanitized. Great for a dorm room or apartment.",
    price: 75,
    category: "Dorm Essentials",
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600&h=400&fit=crop",
    ],
    seller: sellers[3],
    location: "Cary Quad",
    createdAt: "2025-04-11T16:00:00Z",
    status: "active",
    isFeatured: true,
  },
  {
    id: "5",
    title: "Road Bike - Trek Domane AL 2",
    description:
      "Trek Domane AL 2 road bike, size 54cm. Great for commuting around campus or recreational riding. Recently tuned up with new brake pads and chain. Some cosmetic scratches.",
    price: 350,
    category: "Sports & Outdoors",
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&h=400&fit=crop",
    ],
    seller: sellers[4],
    location: "Off-campus (Chauncey)",
    createdAt: "2025-04-07T11:00:00Z",
    status: "active",
  },
  {
    id: "6",
    title: "Full Kitchen Set - Pots, Pans & Utensils",
    description:
      "Complete kitchen starter set! Includes 10-piece cookware set, knife block with knives, spatulas, ladles, and more. Everything a graduating student accumulated over 4 years. Take it all for one price!",
    price: 50,
    category: "Kitchen",
    condition: "Fair",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
    ],
    seller: sellers[5],
    location: "Purdue Village",
    createdAt: "2025-04-06T08:30:00Z",
    status: "active",
  },
  {
    id: "7",
    title: "MacBook Pro 14\" M2 Pro (2023)",
    description:
      "MacBook Pro 14-inch with M2 Pro chip, 16GB RAM, 512GB SSD. Battery health at 94%. AppleCare+ until Jan 2026. Comes with charger and a protective case. Perfect for engineering or CS students.",
    price: 1200,
    category: "Electronics",
    condition: "Like New",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop",
    ],
    seller: sellers[0],
    location: "WALC",
    createdAt: "2025-04-12T13:00:00Z",
    status: "active",
    isFeatured: true,
  },
  {
    id: "8",
    title: "Couch - Gray Sectional",
    description:
      "L-shaped gray sectional sofa, seats 4-5 people comfortably. Cushions are still firm. Comes from a smoke-free, pet-free apartment. You'll need a truck or SUV to move it.",
    price: 150,
    category: "Furniture",
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop",
    ],
    seller: sellers[2],
    location: "Off-campus (Lafayette)",
    createdAt: "2025-04-05T17:45:00Z",
    status: "active",
  },
  {
    id: "9",
    title: "TI-84 Plus CE Calculator",
    description:
      "Texas Instruments TI-84 Plus CE graphing calculator. Works perfectly, comes with USB charging cable. Essential for math and engineering courses at Purdue.",
    price: 55,
    category: "Electronics",
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1564473185935-5da2bb0f14c0?w=600&h=400&fit=crop",
    ],
    seller: sellers[3],
    location: "Earhart Hall",
    createdAt: "2025-04-10T12:30:00Z",
    status: "active",
  },
  {
    id: "10",
    title: "FREE - Assorted Dorm Decorations",
    description:
      "Free to a good home! LED strip lights, wall tapestry, string lights, a few posters (space themed), and a small bulletin board. Just want them to go to someone who'll use them!",
    price: 0,
    category: "Free Stuff",
    condition: "Fair",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=400&fit=crop",
    ],
    seller: sellers[5],
    location: "Shreve Hall",
    createdAt: "2025-04-11T09:00:00Z",
    status: "active",
    isFeatured: true,
  },
  {
    id: "11",
    title: "Standing Desk Converter",
    description:
      "FlexiSpot standing desk converter. Adjustable height, fits on top of any desk. Great for alternating between sitting and standing while studying. Smooth pneumatic lift.",
    price: 90,
    category: "Furniture",
    condition: "Like New",
    images: [
      "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&h=400&fit=crop",
    ],
    seller: sellers[4],
    location: "Off-campus (Chauncey)",
    createdAt: "2025-04-09T15:00:00Z",
    status: "active",
  },
  {
    id: "12",
    title: "Winter Coat - North Face XL",
    description:
      "The North Face ThermoBall Eco jacket, size XL. Kept me warm through 4 Indiana winters. Recently dry cleaned. No rips or stains. Black color.",
    price: 80,
    category: "Clothing",
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1544923246-77307dd270c6?w=600&h=400&fit=crop",
    ],
    seller: sellers[1],
    location: "Third Street Suites",
    createdAt: "2025-04-08T10:00:00Z",
    status: "active",
  },
];

export const categories: { name: Category; icon: string; count: number }[] = [
  { name: "Furniture", icon: "Sofa", count: listings.filter((l) => l.category === "Furniture").length },
  { name: "Electronics", icon: "Monitor", count: listings.filter((l) => l.category === "Electronics").length },
  { name: "Textbooks", icon: "BookOpen", count: listings.filter((l) => l.category === "Textbooks").length },
  { name: "Kitchen", icon: "UtensilsCrossed", count: listings.filter((l) => l.category === "Kitchen").length },
  { name: "Clothing", icon: "Shirt", count: listings.filter((l) => l.category === "Clothing").length },
  { name: "Dorm Essentials", icon: "Lamp", count: listings.filter((l) => l.category === "Dorm Essentials").length },
  { name: "Sports & Outdoors", icon: "Bike", count: listings.filter((l) => l.category === "Sports & Outdoors").length },
  { name: "Free Stuff", icon: "Gift", count: listings.filter((l) => l.category === "Free Stuff").length },
  { name: "Other", icon: "Package", count: listings.filter((l) => l.category === "Other").length },
];

export function getListingById(id: string): Listing | undefined {
  return listings.find((l) => l.id === id);
}

export function getFeaturedListings(): Listing[] {
  return listings.filter((l) => l.isFeatured);
}

export function getListingsByCategory(category: Category): Listing[] {
  return listings.filter((l) => l.category === category);
}

export function searchListings(query: string): Listing[] {
  const lower = query.toLowerCase();
  return listings.filter(
    (l) =>
      l.title.toLowerCase().includes(lower) ||
      l.description.toLowerCase().includes(lower) ||
      l.category.toLowerCase().includes(lower)
  );
}
