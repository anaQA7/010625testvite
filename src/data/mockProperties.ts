export interface Property {
  id: string;
  images: string[];
  title: string;
  location: string;
  host: string;
  isSuperhost: boolean;
  rating: number;
  reviewCount: number;
  price: number;
  dates: string;
  category: string;
}

export const mockProperties: Property[] = [
  {
    id: "1",
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80"
    ],
    title: "Entire villa hosted by Maria",
    location: "Santorini, Greece",
    host: "Maria",
    isSuperhost: true,
    rating: 4.96,
    reviewCount: 127,
    price: 385,
    dates: "Apr 15 - 20",
    category: "beachfront"
  },
  {
    id: "2",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
    ],
    title: "Mountain cabin with incredible views",
    location: "Aspen, Colorado",
    host: "John",
    isSuperhost: false,
    rating: 4.89,
    reviewCount: 83,
    price: 295,
    dates: "May 1 - 6",
    category: "cabins"
  },
  {
    id: "3",
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"
    ],
    title: "Beachfront paradise with private pool",
    location: "Tulum, Mexico",
    host: "Sofia",
    isSuperhost: true,
    rating: 4.98,
    reviewCount: 156,
    price: 450,
    dates: "Mar 10 - 15",
    category: "tropical"
  },
  {
    id: "4",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
    ],
    title: "Modern luxury home in the city",
    location: "Los Angeles, California",
    host: "David",
    isSuperhost: true,
    rating: 4.93,
    reviewCount: 201,
    price: 520,
    dates: "Jun 5 - 10",
    category: "trending"
  },
  {
    id: "5",
    images: [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80"
    ],
    title: "Rustic farmhouse surrounded by nature",
    location: "Tuscany, Italy",
    host: "Giuseppe",
    isSuperhost: false,
    rating: 4.87,
    reviewCount: 94,
    price: 275,
    dates: "Apr 20 - 25",
    category: "countryside"
  },
  {
    id: "6",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
    ],
    title: "Stunning lakefront cottage",
    location: "Lake Como, Italy",
    host: "Elena",
    isSuperhost: true,
    rating: 4.91,
    reviewCount: 112,
    price: 340,
    dates: "May 12 - 17",
    category: "lakefront"
  },
  {
    id: "7",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80"
    ],
    title: "Historic castle with modern amenities",
    location: "Scottish Highlands, UK",
    host: "William",
    isSuperhost: true,
    rating: 4.95,
    reviewCount: 178,
    price: 680,
    dates: "Jul 1 - 6",
    category: "castles"
  },
  {
    id: "8",
    images: [
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=800&q=80",
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80"
    ],
    title: "Luxury camping experience",
    location: "Yosemite, California",
    host: "Sarah",
    isSuperhost: false,
    rating: 4.84,
    reviewCount: 67,
    price: 195,
    dates: "Aug 10 - 15",
    category: "camping"
  },
  {
    id: "9",
    images: [
      "https://images.unsplash.com/photo-1520604414976-f2bb53fe4f8f?w=800&q=80",
      "https://images.unsplash.com/photo-1593604340846-4fbe9763a8f3?w=800&q=80",
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80"
    ],
    title: "Oceanfront luxury villa",
    location: "Malibu, California",
    host: "Michael",
    isSuperhost: true,
    rating: 4.97,
    reviewCount: 243,
    price: 895,
    dates: "Jun 20 - 25",
    category: "beachfront"
  },
  {
    id: "10",
    images: [
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
      "https://images.unsplash.com/photo-1536672884936-8e5f53f3aaec?w=800&q=80"
    ],
    title: "Cozy mountain retreat",
    location: "Whistler, Canada",
    host: "Emma",
    isSuperhost: false,
    rating: 4.88,
    reviewCount: 76,
    price: 265,
    dates: "Sep 5 - 10",
    category: "cabins"
  },
  {
    id: "11",
    images: [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80"
    ],
    title: "Minimalist tiny home",
    location: "Portland, Oregon",
    host: "Alex",
    isSuperhost: true,
    rating: 4.92,
    reviewCount: 134,
    price: 125,
    dates: "Oct 15 - 20",
    category: "tiny-homes"
  },
  {
    id: "12",
    images: [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80",
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80"
    ],
    title: "Tropical island bungalow",
    location: "Bali, Indonesia",
    host: "Made",
    isSuperhost: true,
    rating: 4.94,
    reviewCount: 189,
    price: 180,
    dates: "Nov 1 - 6",
    category: "tropical"
  }
];

// Generate more properties dynamically
export const generateMoreProperties = (count: number, startId: number): Property[] => {
  const locations = [
    "Paris, France",
    "Tokyo, Japan",
    "Barcelona, Spain",
    "New York, USA",
    "Sydney, Australia",
    "Dubai, UAE",
    "London, UK",
    "Amsterdam, Netherlands",
    "Miami, Florida",
    "Bora Bora, French Polynesia"
  ];

  const categories = ["beachfront", "cabins", "trending", "countryside", "tropical", "castles", "camping", "lakefront", "tiny-homes"];

  return Array.from({ length: count }, (_, i) => {
    const id = startId + i;
    return {
      id: `${id}`,
      images: [
        `https://images.unsplash.com/photo-${1500000000000 + id * 1000}?w=800&q=80`,
        `https://images.unsplash.com/photo-${1500000000000 + id * 1000 + 100}?w=800&q=80`,
        `https://images.unsplash.com/photo-${1500000000000 + id * 1000 + 200}?w=800&q=80`
      ],
      title: `Beautiful property with amazing features`,
      location: locations[i % locations.length],
      host: `Host ${id}`,
      isSuperhost: Math.random() > 0.5,
      rating: 4.7 + Math.random() * 0.3,
      reviewCount: Math.floor(Math.random() * 200) + 50,
      price: Math.floor(Math.random() * 500) + 150,
      dates: "Available soon",
      category: categories[i % categories.length]
    };
  });
};
