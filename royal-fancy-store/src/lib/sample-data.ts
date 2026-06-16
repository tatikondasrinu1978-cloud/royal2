import { Product, Review } from "./types";

export const categories = [
  "Fashion Jewellery",
  "Hair Accessories",
  "Cosmetics",
  "Bags & Clutches",
  "Gift Articles",
  "Kids Fancy"
];

export const products: Product[] = [
  {
    id: "rfs-earrings-001",
    name: "Royal Pearl Drop Earrings",
    description: "Premium pearl drop earrings with hypoallergenic hooks, packed in a gift-ready box.",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop"
    ],
    category: "Fashion Jewellery",
    price: 699,
    discountPrice: 449,
    stock: 42,
    sku: "RFS-FJ-001",
    rating: 4.7,
    reviewsCount: 86,
    status: "Active",
    popularity: 98,
    featured: true,
    bestSeller: true,
    newArrival: false,
    createdAt: "2026-05-21T10:00:00.000Z"
  },
  {
    id: "rfs-hairclip-002",
    name: "Crystal Bow Hair Clip Set",
    description: "Set of 4 crystal bow clips for daily wear, functions, school events, and gifting.",
    images: [
      "https://images.unsplash.com/photo-1595475884562-073c30d45670?q=80&w=1200&auto=format&fit=crop"
    ],
    category: "Hair Accessories",
    price: 399,
    discountPrice: 249,
    stock: 75,
    sku: "RFS-HA-002",
    rating: 4.5,
    reviewsCount: 54,
    status: "Active",
    popularity: 88,
    featured: true,
    bestSeller: false,
    newArrival: true,
    createdAt: "2026-06-01T10:00:00.000Z"
  },
  {
    id: "rfs-lipkit-003",
    name: "Velvet Matte Lip Combo",
    description: "Long-stay matte lip combo with three flattering shades for everyday looks.",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop"
    ],
    category: "Cosmetics",
    price: 999,
    discountPrice: 649,
    stock: 31,
    sku: "RFS-CS-003",
    rating: 4.6,
    reviewsCount: 113,
    status: "Active",
    popularity: 95,
    featured: false,
    bestSeller: true,
    newArrival: false,
    createdAt: "2026-05-10T10:00:00.000Z"
  },
  {
    id: "rfs-clutch-004",
    name: "Embroidered Party Clutch",
    description: "Compact embroidered clutch with chain sling, ideal for parties and festive outfits.",
    images: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=1200&auto=format&fit=crop"
    ],
    category: "Bags & Clutches",
    price: 1299,
    discountPrice: 899,
    stock: 18,
    sku: "RFS-BC-004",
    rating: 4.8,
    reviewsCount: 47,
    status: "Active",
    popularity: 82,
    featured: true,
    bestSeller: false,
    newArrival: true,
    createdAt: "2026-06-08T10:00:00.000Z"
  },
  {
    id: "rfs-gift-005",
    name: "Mini Fragrance Gift Hamper",
    description: "Curated fancy gift hamper with mini fragrance, scrunchie, greeting card, and wrap.",
    images: [
      "https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=1200&auto=format&fit=crop"
    ],
    category: "Gift Articles",
    price: 1499,
    discountPrice: 1099,
    stock: 12,
    sku: "RFS-GA-005",
    rating: 4.9,
    reviewsCount: 39,
    status: "Active",
    popularity: 78,
    featured: true,
    bestSeller: false,
    newArrival: true,
    createdAt: "2026-06-05T10:00:00.000Z"
  },
  {
    id: "rfs-kids-006",
    name: "Kids Rainbow Bracelet Kit",
    description: "Creative bracelet kit for kids with colorful beads, charms, elastic thread, and pouch.",
    images: [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1200&auto=format&fit=crop"
    ],
    category: "Kids Fancy",
    price: 499,
    discountPrice: 329,
    stock: 64,
    sku: "RFS-KF-006",
    rating: 4.4,
    reviewsCount: 29,
    status: "Active",
    popularity: 70,
    featured: false,
    bestSeller: false,
    newArrival: true,
    createdAt: "2026-06-11T10:00:00.000Z"
  }
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    productId: "rfs-earrings-001",
    name: "Anusha",
    rating: 5,
    comment: "Looks elegant and the packing was excellent.",
    createdAt: "2026-06-12T09:00:00.000Z"
  },
  {
    id: "rev-2",
    productId: "rfs-lipkit-003",
    name: "Meghana",
    rating: 4,
    comment: "Good shades for office and functions.",
    createdAt: "2026-06-10T11:30:00.000Z"
  }
];
