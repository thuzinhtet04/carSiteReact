
import React, { useState, useMemo } from 'react';
import { useCars } from '../context/CarContext';
import { CarCard } from '../components/CarCard';
import { Check, X, Filter, ChevronDown, ChevronUp } from 'lucide-react';

export const NewCarsPage: React.FC = () => {
  const { cars } = useCars();
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedBodyType, setSelectedBodyType] = useState<string | null>(null);
  const [isFiltersVisible, setIsFiltersVisible] = useState(true);

  // 1. Get Base New Cars
  const newCars = useMemo(() => cars.filter(c => c.status === 'New'), [cars]);

  // 2. Determine Available Filter Options
  const brands = useMemo(() => Array.from(new Set(newCars.map(c => c.make))).sort(), [newCars]);
  
  // Body Types derived from selection context
  const availableBodyTypes = useMemo(() => {
      let filtered = newCars;
      if (selectedBrand) {
          filtered = filtered.filter(c => c.make === selectedBrand);
      }
      return Array.from(new Set(filtered.map(c => c.bodyType))).sort();
  }, [newCars, selectedBrand]);

  // 3. Filter displayed results
  const displayedCars = useMemo(() => {
      return newCars.filter(c => {
          if (selectedBrand && c.make !== selectedBrand) return false;
          if (selectedBodyType && c.bodyType !== selectedBodyType) return false;
          return true;
      });
  }, [newCars, selectedBrand, selectedBodyType]);

  const handleBrandSelect = (brand: string) => {
      if (selectedBrand === brand) {
          setSelectedBrand(null); 
      } else {
          setSelectedBrand(brand);
          setSelectedBodyType(null); // Reset body type if brand changes
      }
  };

  const handleBodySelect = (type: string) => {
      if (selectedBodyType === type) {
          setSelectedBodyType(null);
      } else {
          setSelectedBodyType(type);
      }
  };

  const clearFilters = () => {
      setSelectedBrand(null);
      setSelectedBodyType(null);
  };

  return (
    <div className="min-h-screen bg-white">
        {/* Hero Header */}
        <div className="bg-black text-white py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-extrabold mb-4 tracking-tight">Shop New Vehicles</h1>
                <p className="text-gray-400 text-lg max-w-2xl">
                    Browse our inventory of brand new {new Date().getFullYear()} models. Select a make and body style below to get started.
                </p>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* Filter Panel - Side by Side Layout */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm mb-10">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-white">
                    <div className="flex items-center gap-2">
                        <Filter size={20} className="text-indigo-600" />
                        <h2 className="font-bold text-gray-900">Filter Inventory</h2>
                        {(selectedBrand || selectedBodyType) && (
                             <span className="ml-2 px-2 py-0.5 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-full">
                                 Active
                             </span>
                        )}
                    </div>
                    <div className="flex items-center gap-4">
                        {(selectedBrand || selectedBodyType) && (
                            <button onClick={clearFilters} className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline">
                                Reset Filters
                            </button>
                        )}
                        <button 
                            onClick={() => setIsFiltersVisible(!isFiltersVisible)} 
                            className="text-gray-400 hover:text-gray-600"
                        >
                            {isFiltersVisible ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                    </div>
                </div>

                {isFiltersVisible && (
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Left Column: Brands */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center justify-between">
                                <span>Select Make</span>
                                {selectedBrand && <span className="text-indigo-600 text-xs normal-case">{selectedBrand}</span>}
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                                {brands.map(brand => (
                                    <button
                                        key={brand}
                                        onClick={() => handleBrandSelect(brand)}
                                        className={`
                                            flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all border
                                            ${selectedBrand === brand 
                                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-200' 
                                                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
                                        `}
                                    >
                                        <span className="truncate">{brand}</span>
                                        {selectedBrand === brand && <Check size={14} />}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Right Column: Body Types */}
                        <div className={`transition-opacity duration-200 ${brands.length === 0 ? 'opacity-50' : 'opacity-100'}`}>
                             <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center justify-between">
                                <span>Select Body Style</span>
                                {selectedBodyType && <span className="text-indigo-600 text-xs normal-case">{selectedBodyType}</span>}
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                                {availableBodyTypes.map(type => (
                                    <button
                                        key={type}
                                        onClick={() => handleBodySelect(type)}
                                        className={`
                                            flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all border
                                            ${selectedBodyType === type 
                                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-200' 
                                                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
                                        `}
                                    >
                                        <span className="truncate">{type}</span>
                                        {selectedBodyType === type && <Check size={14} />}
                                    </button>
                                ))}
                                {availableBodyTypes.length === 0 && (
                                    <div className="col-span-full text-center py-8 text-gray-400 text-sm bg-white rounded-lg border border-dashed border-gray-200">
                                        No body styles available for this selection.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Results Area */}
            <div>
                <div className="mb-6 flex items-end justify-between border-b border-gray-100 pb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {selectedBrand ? selectedBrand : 'All'} {selectedBodyType ? selectedBodyType : 'Vehicles'}
                        </h2>
                        <p className="text-gray-500 text-sm mt-1">
                            {displayedCars.length} results found
                        </p>
                    </div>
                </div>

                {displayedCars.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {displayedCars.map(car => (
                            <CarCard key={car.id} car={car} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                             <Filter className="text-gray-400" size={24} />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No vehicles found</h3>
                        <p className="text-gray-500 mt-2 mb-6">Try adjusting your filters to find what you're looking for.</p>
                        <button onClick={clearFilters} className="px-6 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors">
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};
