import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Tag, DollarSign, Car } from 'lucide-react';
import { useCars } from '../context/CarContext';

export const LandingPage: React.FC = () => {
  const { cars } = useCars();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Extract unique makes from dynamic data
  const uniqueMakes = Array.from(new Set(cars.map(c => c.make)));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to shop with query param
    if (searchTerm.trim()) {
        navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
        navigate('/shop');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920&auto=format&fit=crop" 
            alt="Car background" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-90"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Find your next car with confidence.
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl">
            Transparent pricing. Real photos. No hidden fees. Join millions of happy drivers today.
          </p>

          {/* Search Box */}
          <div className="w-full max-w-3xl bg-white rounded-lg shadow-xl p-2 md:p-4">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2">
                <div className="flex-grow relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="text-gray-400" size={20} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search Make, Model, or Type (e.g. Toyota, SUV)"
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-lg text-gray-900"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        list="makes-list"
                    />
                    <datalist id="makes-list">
                        {uniqueMakes.map(make => <option key={make} value={make} />)}
                    </datalist>
                </div>
                <button 
                    type="submit"
                    className="w-full md:w-auto px-8 py-3 bg-indigo-600 text-white font-bold rounded-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 text-lg"
                >
                    Search Cars
                </button>
            </form>
          </div>

          {/* Quick Links */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl">
             <button onClick={() => navigate('/shop?status=New')} className="flex items-center justify-center gap-3 p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/20 transition-all group">
                <div className="p-2 bg-blue-500 rounded-full text-white group-hover:scale-110 transition-transform">
                    <Car size={24} />
                </div>
                <span className="font-semibold text-lg">Shop New</span>
             </button>
             <button onClick={() => navigate('/shop?status=Used')} className="flex items-center justify-center gap-3 p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/20 transition-all group">
                <div className="p-2 bg-green-500 rounded-full text-white group-hover:scale-110 transition-transform">
                    <Tag size={24} />
                </div>
                <span className="font-semibold text-lg">Shop Used</span>
             </button>
             <button onClick={() => navigate('/sell')} className="flex items-center justify-center gap-3 p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/20 transition-all group">
                <div className="p-2 bg-orange-500 rounded-full text-white group-hover:scale-110 transition-transform">
                    <DollarSign size={24} />
                </div>
                <span className="font-semibold text-lg">Sell My Car</span>
             </button>
          </div>
        </div>
      </div>
      
      {/* Value Props Section */}
      <div className="bg-white py-16">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900">Why TrueAuto?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-6">
                    <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Price" className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <h3 className="text-xl font-semibold mb-2">TruePrice</h3>
                    <p className="text-gray-600">Get a clear price upfront. No surprises or hidden fees when you arrive at the dealership.</p>
                </div>
                <div className="p-6">
                    <img src="https://cdn-icons-png.flaticon.com/512/2910/2910791.png" alt="Selection" className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <h3 className="text-xl font-semibold mb-2">Vast Selection</h3>
                    <p className="text-gray-600">Search thousands of new and used cars from top dealers in your area.</p>
                </div>
                <div className="p-6">
                    <img src="https://cdn-icons-png.flaticon.com/512/1067/1067566.png" alt="Sell" className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <h3 className="text-xl font-semibold mb-2">Sell or Trade</h3>
                    <p className="text-gray-600">Get a real cash offer for your car in minutes, not days. It's fast and easy.</p>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};