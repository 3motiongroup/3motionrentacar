export interface Car {
  id: string;
  slug: string;
  name: string;
  brand: string;
  edition?: string;
  pricePerDay: number;
  pricePerWeek: number;
  image: string;
  gallery: string[];
  description: string;
  features: {
    seats: number;
    transmission: string;
    fuel: string;
    ac: boolean;
    type: string;
  };
  bookingLink: string;
}

export const cars: Car[] = [
  {
    id: "1",
    slug: "mitsubishi-outlander-sport",
    brand: "Mitsubishi",
    name: "Outlander Sport",
    edition: "Ralliart Edition",
    pricePerDay: 55,
    pricePerWeek: 330,
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=1000&auto=format&fit=crop", // Placeholder image
    gallery: [
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Premium SUV for unforgettable experiences. Clean cars, full tank, smooth ride every time. Perfect for exploring the city or taking a long road trip with the family.",
    features: {
      seats: 5,
      transmission: "Automatic",
      fuel: "Great on Gas",
      ac: true,
      type: "Spacious & Comfortable"
    },
    bookingLink: "https://turo.com/"
  },
  {
    id: "2",
    slug: "toyota-camry",
    brand: "Toyota",
    name: "Camry",
    edition: "SE",
    pricePerDay: 45,
    pricePerWeek: 280,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Reliable and elegant sedan. Excellent fuel economy and comfortable ride for business or leisure.",
    features: {
      seats: 5,
      transmission: "Automatic",
      fuel: "Excellent",
      ac: true,
      type: "Sedan"
    },
    bookingLink: "https://wa.me/17869359125"
  },
  {
    id: "3",
    slug: "ford-mustang",
    brand: "Ford",
    name: "Mustang",
    edition: "GT",
    pricePerDay: 95,
    pricePerWeek: 600,
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Experience the thrill of a classic American muscle car. Powerful V8 engine and head-turning style.",
    features: {
      seats: 4,
      transmission: "Automatic",
      fuel: "Premium",
      ac: true,
      type: "Sports Car"
    },
    bookingLink: "https://turo.com/"
  },
  {
    id: "4",
    slug: "chevrolet-tahoe",
    brand: "Chevrolet",
    name: "Tahoe",
    edition: "LT",
    pricePerDay: 120,
    pricePerWeek: 750,
    image: "https://images.unsplash.com/photo-1563720225384-986167c13280?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1563720225384-986167c13280?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Full-size SUV perfect for large groups or families. Exceptional comfort and plenty of cargo space.",
    features: {
      seats: 7,
      transmission: "Automatic",
      fuel: "Regular",
      ac: true,
      type: "Full-size SUV"
    },
    bookingLink: "https://wa.me/17869359125"
  },
  {
    id: "5",
    slug: "honda-civic",
    brand: "Honda",
    name: "Civic",
    edition: "Sport",
    pricePerDay: 40,
    pricePerWeek: 250,
    image: "https://images.unsplash.com/photo-1605816988069-b11383b50717?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1605816988069-b11383b50717?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Sporty, efficient, and reliable. The perfect compact car for zipping around the city with great MPG.",
    features: {
      seats: 5,
      transmission: "Automatic",
      fuel: "Great on Gas",
      ac: true,
      type: "Compact"
    },
    bookingLink: "https://turo.com/"
  }
];
