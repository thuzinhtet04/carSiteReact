import React, { useState } from 'react';
import { FilterState } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  availableMakes: string[];
  availableModels: string[];
  className?: string;
  onCloseMobile?: () => void;
}

// Helper for collapsible sections
const FilterSection: React.FC<{ title: string; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, children, defaultOpen = true }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="border-b border-gray-200 py-4">
            <button 
                className="flex items-center justify-between w-full text-left mb-2 group" 
                onClick={() => setIsOpen(!isOpen)}
            >
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide group-hover:text-indigo-600 transition-colors">{title}</h3>
                {isOpen ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
            </button>
            {isOpen && <div className="mt-2 animate-fadeIn">{children}</div>}
        </div>
    );
};

export const Sidebar: React.FC<SidebarProps> = ({
  filters,
  setFilters,
  availableMakes,
  availableModels,
  className = '',
  onCloseMobile
}) => {

  const handleMultiSelectChange = (field: keyof FilterState, value: string) => {
    setFilters(prev => {
        const currentList = prev[field] as string[];
        const newList = currentList.includes(value)
            ? currentList.filter(item => item !== value)
            : [...currentList, value];
        
        // Special handling to reset models if makes change (optional, but good UX)
        if (field === 'make') {
            return { ...prev, make: newList, model: [] };
        }
        return { ...prev, [field]: newList };
    });
  };

  const clearAll = () => {
    setFilters({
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
    });
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <aside className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 overflow-y-auto h-full ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">Filters</h2>
        <button onClick={clearAll} className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
          Clear All
        </button>
      </div>

      {/* Status (Condition) */}
      <FilterSection title="Condition">
        <div className="space-y-2">
          {['New', 'Used', 'All'].map((status) => (
            <label key={status} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded -ml-1">
              <input
                type="radio"
                name="status"
                checked={filters.status === status}
                onChange={() => setFilters(prev => ({ ...prev, status: status as any }))}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
              />
              <span className="ml-2 text-gray-700 text-sm">{status}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="flex items-center gap-2 mb-4">
            <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
                placeholder="Min"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
            <span className="text-gray-400">-</span>
            <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                placeholder="Max"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
        <input
            type="range"
            min="0"
            max="100000"
            step="1000"
            value={filters.maxPrice}
            onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
      </FilterSection>

      {/* Make */}
      <FilterSection title="Make">
        <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-hide">
          {availableMakes.map(make => (
             <label key={make} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded -ml-1">
             <input
               type="checkbox"
               checked={filters.make.includes(make)}
               onChange={() => handleMultiSelectChange('make', make)}
               className="h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
             />
             <span className="ml-2 text-gray-700 text-sm">{make}</span>
           </label>
          ))}
        </div>
      </FilterSection>

      {/* Model */}
      {filters.make.length > 0 && (
        <FilterSection title="Model">
            <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-hide">
                {availableModels.map(model => (
                    <label key={model} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded -ml-1">
                    <input
                        type="checkbox"
                        checked={filters.model.includes(model)}
                        onChange={() => handleMultiSelectChange('model', model)}
                        className="h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                    />
                    <span className="ml-2 text-gray-700 text-sm">{model}</span>
                    </label>
                ))}
            </div>
        </FilterSection>
      )}

      {/* Body Style */}
      <FilterSection title="Body Style">
          <div className="space-y-1">
              {['SUV', 'Truck', 'Sedan', 'Coupe', 'Van'].map(type => (
                   <label key={type} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded -ml-1">
                   <input
                       type="checkbox"
                       checked={filters.bodyType.includes(type)}
                       onChange={() => handleMultiSelectChange('bodyType', type)}
                       className="h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                   />
                   <span className="ml-2 text-gray-700 text-sm">{type}</span>
                   </label>
              ))}
          </div>
      </FilterSection>

      {/* Fuel Type */}
      <FilterSection title="Fuel Type">
          <div className="space-y-1">
              {['Gas', 'Electric', 'Hybrid', 'Diesel'].map(fuel => (
                   <label key={fuel} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded -ml-1">
                   <input
                       type="checkbox"
                       checked={filters.fuelType.includes(fuel)}
                       onChange={() => handleMultiSelectChange('fuelType', fuel)}
                       className="h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                   />
                   <span className="ml-2 text-gray-700 text-sm">{fuel}</span>
                   </label>
              ))}
          </div>
      </FilterSection>

      {/* Drivetrain */}
      <FilterSection title="Drivetrain">
          <div className="space-y-1">
              {['AWD', 'FWD', 'RWD', '4WD'].map(dt => (
                   <label key={dt} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded -ml-1">
                   <input
                       type="checkbox"
                       checked={filters.drivetrain.includes(dt)}
                       onChange={() => handleMultiSelectChange('drivetrain', dt)}
                       className="h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                   />
                   <span className="ml-2 text-gray-700 text-sm">{dt}</span>
                   </label>
              ))}
          </div>
      </FilterSection>

      {/* Color */}
      <FilterSection title="Exterior Color" defaultOpen={false}>
           <div className="grid grid-cols-2 gap-2">
               {['White', 'Black', 'Gray', 'Silver', 'Red', 'Blue', 'Green'].map(color => (
                   <label key={color} className="flex items-center cursor-pointer hover:bg-gray-50 p-1 rounded">
                       <div className={`w-4 h-4 rounded-full border border-gray-300 shadow-sm mr-2`} style={{ backgroundColor: color.toLowerCase() }}></div>
                       <input
                           type="checkbox"
                           checked={filters.exteriorColor.includes(color)}
                           onChange={() => handleMultiSelectChange('exteriorColor', color)}
                           className="hidden"
                       />
                       <span className={`text-sm ${filters.exteriorColor.includes(color) ? 'font-bold text-indigo-600' : 'text-gray-700'}`}>{color}</span>
                   </label>
               ))}
           </div>
      </FilterSection>

      {/* Year Range */}
      <FilterSection title="Year" defaultOpen={false}>
           <div className="flex items-center gap-2">
                <select 
                    value={filters.minYear}
                    onChange={(e) => setFilters(prev => ({ ...prev, minYear: Number(e.target.value) }))}
                    className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                >
                    {[2010, 2015, 2018, 2020, 2022, 2024].map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <span className="text-gray-400">to</span>
                <select 
                    value={filters.maxYear}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxYear: Number(e.target.value) }))}
                    className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                >
                    {[2025, 2024, 2023, 2022, 2021, 2020].map(y => <option key={y} value={y}>{y}</option>)}
                </select>
           </div>
      </FilterSection>
      
      {/* Mileage */}
      {filters.status !== 'New' && (
          <FilterSection title="Max Mileage">
            <input
                type="range"
                min="0"
                max="150000"
                step="5000"
                value={filters.maxMileage}
                onChange={(e) => setFilters(prev => ({ ...prev, maxMileage: Number(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
             <div className="text-xs text-gray-500 mt-1 text-right">{filters.maxMileage.toLocaleString()} miles</div>
          </FilterSection>
      )}
    </aside>
  );
};
