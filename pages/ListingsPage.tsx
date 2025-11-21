import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { useCars } from '../context/CarContext';
import { Car, FilterState, SortOption } from '../types';
import { Sidebar } from '../components/Sidebar';
import { CarCard } from '../components/CarCard';

export const ListingsPage: React.FC = () => {
  const { cars: initialCarsData } = useCars();
  const location = useLocation();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  // Parse initial query params
  const queryParams = new URLSearchParams(location.search);
  const initialStatus = (queryParams.get('status') as "New" | "Used") || 'All';
  const initialSearch = queryParams.get('search') || '';
  
  // Helpers for array params
  const getArrayParam = (key: string) => {
      const val = queryParams.get(key);
      return val ? [val] : [];
  };

  const [filters, setFilters] = useState<FilterState>({
    status: initialStatus,
    make: getArrayParam('make'),
    model: [],
    bodyType: getArrayParam('bodyType'),
    fuelType: getArrayParam('fuelType'),
    drivetrain: [],
    exteriorColor: [],
    minPrice: Number(queryParams.get('minPrice')) || 0,
    maxPrice: Number(queryParams.get('maxPrice')) || 100000,
    maxMileage: 150000,
    minYear: 2010,
    maxYear: 2025,
    searchQuery: initialSearch
  });

  // Update filters if URL search param changes (deep linking support)
  useEffect(() => {
      const params = new URLSearchParams(location.search);
      
      setFilters(prev => ({
          ...prev,
          status: (params.get('status') as any) || 'All',
          searchQuery: params.get('search') || '',
          fuelType: params.get('fuelType') ? [params.get('fuelType')!] : [],
          bodyType: params.get('bodyType') ? [params.get('bodyType')!] : [],
          make: params.get('make') ? [params.get('make')!] : [],
          maxPrice: params.get('maxPrice') ? Number(params.get('maxPrice')) : 100000
      }));
      
      const sort = params.get('sort');
      if (sort) setSortOption(sort as SortOption);

  }, [location.search]);

  // Derived Data for Filters
  const availableMakes = useMemo(() => {
    return Array.from(new Set(initialCarsData.map(c => c.make))).sort();
  }, [initialCarsData]);

  const availableModels = useMemo(() => {
    let cars = initialCarsData;
    if (filters.make.length > 0) {
      cars = cars.filter(c => filters.make.includes(c.make));
    }
    return Array.from(new Set(cars.map(c => c.model))).sort();
  }, [filters.make, initialCarsData]);

  // Filtering Logic
  const filteredCars = useMemo(() => {
    return initialCarsData.filter(car => {
      // Search Query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const match = car.make.toLowerCase().includes(query) || 
                      car.model.toLowerCase().includes(query) ||
                      car.year.toString().includes(query) ||
                      car.bodyType.toLowerCase().includes(query);
        if (!match) return false;
      }

      // Status
      if (filters.status !== 'All' && car.status !== filters.status) return false;

      // Arrays (Make, Model, Body, Fuel, Drivetrain, Color)
      if (filters.make.length > 0 && !filters.make.includes(car.make)) return false;
      if (filters.model.length > 0 && !filters.model.includes(car.model)) return false;
      if (filters.bodyType.length > 0 && !filters.bodyType.includes(car.bodyType)) return false;
      if (filters.fuelType.length > 0 && !filters.fuelType.includes(car.fuelType)) return false;
      if (filters.drivetrain.length > 0 && !filters.drivetrain.includes(car.drivetrain)) return false;
      if (filters.exteriorColor.length > 0 && !filters.exteriorColor.includes(car.exteriorColor)) return false;

      // Ranges
      if (car.price < filters.minPrice || car.price > filters.maxPrice) return false;
      if (car.year < filters.minYear || car.year > filters.maxYear) return false;

      // Mileage (Only applies if showing Used or All)
      if (filters.status !== 'New' && car.status === 'Used' && car.mileage > filters.maxMileage) return false;

      return true;
    });
  }, [filters, initialCarsData]);

  // Sorting Logic
  const sortedCars = useMemo(() => {
    const cars = [...filteredCars];
    switch (sortOption) {
      case 'priceAsc':
        return cars.sort((a, b) => a.price - b.price);
      case 'priceDesc':
        return cars.sort((a, b) => b.price - a.price);
      case 'mileageAsc':
        return cars.sort((a, b) => a.mileage - b.mileage);
      case 'newest':
        return cars.sort((a, b) => b.year - a.year);
      default:
        return cars.sort((a, b) => b.dealerRating - a.dealerRating); // Featured/Default
    }
  }, [filteredCars, sortOption]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Filter Toggle & Sort Header */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200 shadow-sm md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center text-gray-700 font-medium"
          >
            <Filter size={18} className="mr-2" />
            Filters {filteredCars.length > 0 && `(${filteredCars.length})`}
          </button>
          <div className="relative">
             <select 
                className="appearance-none bg-transparent font-medium text-gray-700 pr-6 focus:outline-none text-sm"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
             >
                 <option value="featured">Featured</option>
                 <option value="newest">Newest</option>
                 <option value="priceAsc">Price: Low to High</option>
                 <option value="priceDesc">Price: High to Low</option>
                 <option value="mileageAsc">Lowest Mileage</option>
             </select>
             <ChevronDown size={14} className="absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-500" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar (Desktop) */}
          <div className="hidden md:block w-64 flex-shrink-0">
             <Sidebar 
                filters={filters} 
                setFilters={setFilters} 
                availableMakes={availableMakes}
                availableModels={availableModels}
                className="sticky top-24" 
             />
          </div>

          {/* Mobile Sidebar Overlay */}
          {isMobileFilterOpen && (
              <div className="fixed inset-0 z-50 flex md:hidden">
                  <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileFilterOpen(false)}></div>
                  <div className="relative w-4/5 max-w-xs bg-white h-full shadow-xl flex flex-col">
                      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                          <h2 className="text-lg font-bold">Filters</h2>
                          <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 text-gray-500"><span className="text-2xl">&times;</span></button>
                      </div>
                      <div className="flex-1 overflow-y-auto p-0">
                        <Sidebar 
                            filters={filters} 
                            setFilters={setFilters} 
                            availableMakes={availableMakes}
                            availableModels={availableModels}
                            onCloseMobile={() => setIsMobileFilterOpen(false)}
                            className="border-none shadow-none rounded-none"
                        />
                      </div>
                      <div className="p-4 border-t border-gray-200 bg-gray-50">
                          <button 
                            onClick={() => setIsMobileFilterOpen(false)}
                            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold shadow-md"
                          >
                              See {filteredCars.length} Results
                          </button>
                      </div>
                  </div>
              </div>
          )}

          {/* Main Content */}
          <div className="flex-1">
             {/* Desktop Header: Count & Sort */}
             <div className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {filters.status === 'All' ? 'Shop All Cars' : `${filters.status} Cars`} 
                    </h1>
                    {filters.fuelType.length > 0 && <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded mt-1 mr-2">{filters.fuelType.join(', ')}</span>}
                    {filters.bodyType.length > 0 && <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mt-1 mr-2">{filters.bodyType.join(', ')}</span>}
                    <p className="text-sm text-gray-500 mt-1">Showing {filteredCars.length} results in your area</p>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="text-gray-500 text-sm">Sort by:</span>
                    <div className="relative">
                        <select 
                            className="appearance-none bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value as SortOption)}
                        >
                            <option value="featured">Recommended</option>
                            <option value="newest">Newest Year</option>
                            <option value="priceAsc">Price: Low to High</option>
                            <option value="priceDesc">Price: High to Low</option>
                            <option value="mileageAsc">Mileage: Low to High</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-500" />
                    </div>
                </div>
             </div>

             {/* Car Grid */}
             {sortedCars.length > 0 ? (
                 <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {sortedCars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                 </div>
             ) : (
                 <div className="text-center py-20 bg-white rounded-xl border border-gray-200 border-dashed">
                    <SlidersHorizontal className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No matches found</h3>
                    <p className="text-gray-500 mt-2">Try adjusting your filters or search query to find what you're looking for.</p>
                    <button 
                        onClick={() => setFilters({
                            status: 'All',
                            make: [],
                            model: [],
                            bodyType: [],
                            fuelType: [],
                            drivetrain: [],
                            exteriorColor: [],
                            minPrice: 0,
                            maxPrice: 100000,
                            maxMileage: 150000,
                            minYear: 2010,
                            maxYear: 2025,
                            searchQuery: ''
                        })}
                        className="mt-6 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-md font-medium hover:bg-indigo-100"
                    >
                        Clear all filters
                    </button>
                 </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};