
export interface Car {
  id: number;
  status: "New" | "Used";
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  exteriorColor: string;
  location: {
    city: string;
    state: string;
  };
  imageURL: string;
  dealerRating: number;
  bodyType: string;
  fuelType: string;
  drivetrain: string;
  transmission: string;
  features: string[];
  previousOwners?: number; // Specific to Used cars
}

export interface FilterState {
  status: "New" | "Used" | "All";
  make: string[];
  model: string[];
  bodyType: string[];
  fuelType: string[];
  drivetrain: string[];
  exteriorColor: string[];
  minPrice: number;
  maxPrice: number;
  minYear: number;
  maxYear: number;
  maxMileage: number;
  searchQuery: string;
}

export type SortOption = "featured" | "priceAsc" | "priceDesc" | "mileageAsc" | "newest";

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'User' | 'Admin' | 'Guest';
  status: 'Active' | 'Banned' | 'Suspended' | 'Reset Pending';
  lastLogin: string;
  password?: string; // Mock password for demo
}

export interface Inquiry {
  id: number;
  carId: number;
  carName: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  message: string;
  date: string;
  status: 'New' | 'Replied' | 'Closed';
}
