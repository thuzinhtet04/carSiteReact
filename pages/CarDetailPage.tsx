
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Edit2, Image as ImageIcon, Heart, ArrowRight, ChevronRight, ChevronLeft, ShieldCheck, Info, BarChart3, DollarSign } from 'lucide-react';
import { useCars } from '../context/CarContext';

export const CarDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars } = useCars();
  
  const car = cars.find(c => c.id === Number(id));
  
  useEffect(() => {
    if (!car) {
       // Redirect or handle 404 (optional)
    }
    window.scrollTo(0, 0);
  }, [car, id]);

  if (!car) {
      return <div className="min-h-screen flex items-center justify-center text-xl font-medium text-gray-500">Car not found</div>;
  }

  // Mock data for visual fidelity to the screenshot
  const msrp = Math.round(car.price * 1.03); // Mock MSRP slightly higher
  const avgOffer = Math.round(car.price * 0.98); // Mock Avg Offer slightly lower
  
  // Find similar cars (same body type, excluding current)
  const similarCars = cars
    .filter(c => c.bodyType === car.bodyType && c.id !== car.id)
    .slice(0, 4);

  // Mock inventory matches for the middle section
  const inventoryMatches = [
      { ...car, id: 'match-1', price: car.price, dealer: 'Santa Monica Benz', distance: '10 mi away' },
      { ...car, id: 'match-2', price: Math.round(car.price * 1.05), dealer: 'Beverly Hills Auto', distance: '11 mi away' },
      { ...car, id: 'match-3', price: Math.round(car.price * 0.95), dealer: 'Downtown Motors', distance: '34 mi away' },
      { ...car, id: 'match-4', price: Math.round(car.price * 1.01), dealer: 'Westside Cars', distance: '10 mi away' },
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      
      {/* Top Sub-nav (Trim, Styles, etc) */}
      <div className="border-b border-gray-200 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex space-x-8 text-sm font-medium text-gray-500 h-12 items-center">
                  <span className="hover:text-black cursor-pointer">Trim</span>
                  <span className="hover:text-black cursor-pointer">Styles</span>
                  <span className="hover:text-black cursor-pointer">Exterior</span>
                  <span className="hover:text-black cursor-pointer">Interior</span>
                  <span className="hover:text-black cursor-pointer">Options</span>
                  <span className="text-indigo-600 border-b-2 border-indigo-600 h-full flex items-center cursor-pointer">Review</span>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-8 gap-8">
            {/* Left Column: Preferences */}
            <div className="w-full lg:w-1/2">
                <div className="mb-6">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                        Your {car.year} {car.make} {car.model} Preferences
                    </h1>
                    <div className="flex items-center text-gray-500 text-sm">
                        <span>Near {car.location.city}, {car.location.state}</span>
                        <MapPin size={14} className="mx-1" />
                        <span className="mx-2">|</span>
                        <span className="text-indigo-600 underline cursor-pointer">Change Vehicle</span>
                    </div>
                </div>

                {/* Configuration Table */}
                <div className="border-t border-gray-100">
                    <div className="py-4 flex justify-between items-center border-b border-gray-100 group">
                        <div className="flex-1">
                            <span className="text-sm font-bold text-gray-900 block mb-1">Style</span>
                            <span className="text-sm text-gray-600">{car.features[0] || 'Standard Trim'} {car.drivetrain}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="font-medium">${msrp.toLocaleString()}</span>
                            <button className="text-xs text-gray-400 underline group-hover:text-indigo-600">Edit</button>
                        </div>
                    </div>
                    <div className="py-4 flex justify-between items-center border-b border-gray-100 group">
                        <div className="flex-1">
                            <span className="text-sm font-bold text-gray-900 block mb-1">Exterior</span>
                            <span className="flex items-center text-sm text-gray-600">
                                <span className="w-3 h-3 rounded-full border border-gray-300 mr-2" style={{ backgroundColor: car.exteriorColor.toLowerCase() }}></span>
                                {car.exteriorColor}
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="text-xs text-gray-400 underline group-hover:text-indigo-600">Edit</button>
                        </div>
                    </div>
                    <div className="py-4 flex justify-between items-center border-b border-gray-100 group">
                        <div className="flex-1">
                            <span className="text-sm font-bold text-gray-900 block mb-1">Interior</span>
                            <span className="flex items-center text-sm text-gray-600">
                                <span className="w-3 h-3 rounded-full bg-black mr-2"></span>
                                Black Leather
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                             <button className="text-xs text-gray-400 underline group-hover:text-indigo-600">Edit</button>
                        </div>
                    </div>
                    <div className="py-4 flex justify-between items-center border-b border-gray-100 group">
                        <div className="flex-1">
                            <span className="text-sm font-bold text-gray-900 block mb-1">Options</span>
                            <span className="text-sm text-gray-600">No options selected</span>
                        </div>
                        <div className="flex items-center gap-4">
                             <button className="text-xs text-gray-400 underline group-hover:text-indigo-600">Edit</button>
                        </div>
                    </div>
                    <div className="py-4 flex justify-between items-center border-b border-gray-100">
                        <div className="flex-1">
                            <span className="text-sm font-bold text-gray-900 block mb-1">Incentives</span>
                            <span className="text-sm text-gray-600">No applicable incentives</span>
                        </div>
                    </div>
                </div>

                {/* Price Summary */}
                <div className="mt-8 bg-gray-50 rounded-xl p-6">
                     <div className="flex justify-between items-end mb-2">
                         <div>
                             <p className="text-sm text-gray-500 font-medium mb-1">Avg. Offer Made to Others</p>
                             <div className="flex items-center gap-2">
                                <p className="text-3xl font-extrabold text-gray-900">${avgOffer.toLocaleString()}</p>
                                <BarChart3 className="text-green-500" size={20} />
                             </div>
                         </div>
                         <div className="text-right">
                             <p className="text-xs text-gray-500 mb-1">MSRP as Built</p>
                             <p className="text-sm font-bold text-gray-900 line-through decoration-gray-400">${msrp.toLocaleString()}</p>
                         </div>
                         <div className="text-right pl-6">
                              <p className="text-xs text-gray-500 mb-1">Price You'll Pay</p>
                              <a href="#" className="text-sm font-bold text-gray-900 underline">See Personalized Offer</a>
                         </div>
                     </div>
                     <p className="text-xs text-gray-500 mt-4">Continue to get the actual price you'll pay for the car you want.</p>
                     <button 
                        onClick={() => navigate(`/car/${car.id}/inquiry`)}
                        className="mt-4 w-full bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-gray-800 transition-colors"
                     >
                         Check Availability
                     </button>
                </div>
            </div>

            {/* Right Column: Hero Image */}
            <div className="w-full lg:w-1/2 relative">
                <div className="absolute top-0 right-0 flex gap-2 z-10">
                    <button className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 text-gray-600">
                        <ImageIcon size={20} />
                    </button>
                    <button className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 text-gray-600">
                        <Heart size={20} />
                    </button>
                </div>
                <img 
                    src={car.imageURL} 
                    alt={car.model} 
                    className="w-full h-auto object-cover rounded-lg transform hover:scale-105 transition-transform duration-700"
                />
            </div>
        </div>

        {/* Matches Section */}
        <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8 text-gray-900">Top {car.make} {car.model} Matches Near You</h2>
            
            {/* Tabs */}
            <div className="flex justify-center mb-8">
                <div className="inline-flex bg-gray-100 p-1 rounded-full">
                    <button className="px-6 py-2 bg-black text-white rounded-full text-sm font-medium shadow-sm">Best Matches</button>
                    <button className="px-6 py-2 text-gray-600 hover:text-gray-900 rounded-full text-sm font-medium">New Arrivals</button>
                    <button className="px-6 py-2 text-gray-600 hover:text-gray-900 rounded-full text-sm font-medium">Closest</button>
                </div>
            </div>

            {/* Inventory Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                 {/* Navigation Arrows (Visual Only) */}
                 <button className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-lg text-gray-400 hover:text-gray-900 hidden md:block">
                     <ChevronLeft size={24} />
                 </button>
                 <button className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-lg text-gray-400 hover:text-gray-900 hidden md:block">
                     <ChevronRight size={24} />
                 </button>

                 {inventoryMatches.map((match, idx) => (
                     <div key={idx} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                         <div className="relative h-40 bg-gray-100">
                             <img src={match.imageURL} className="w-full h-full object-cover" alt={match.model} />
                             <div className="absolute top-2 left-2 bg-white/90 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">Dealer Discount Available</div>
                             <div className="absolute top-2 right-2 text-gray-500 hover:text-red-500 cursor-pointer"><Heart size={16} /></div>
                             <div className="absolute bottom-2 right-2 bg-white rounded-full p-1 shadow-sm"><Info size={14} className="text-gray-400" /></div>
                         </div>
                         <div className="p-4 flex-1 flex flex-col">
                             <p className="text-xs font-bold text-gray-900 mb-1">{match.year} {match.make} {match.model}</p>
                             <p className="text-xs text-gray-500 mb-3">{match.features[0] || 'Base'} {match.drivetrain}</p>
                             
                             <div className="mt-auto">
                                 <div className="flex items-baseline gap-1 mb-1">
                                    <span className="text-lg font-bold text-gray-900">${match.price.toLocaleString()}</span>
                                    <span className="text-[10px] text-gray-500 uppercase">MSRP</span>
                                 </div>
                                 <p className="text-[10px] text-gray-400 mb-3">{match.distance}</p>
                                 <button 
                                    onClick={() => navigate(`/car/${car.id}/inquiry`)}
                                    className="w-full bg-black text-white text-sm font-bold py-2 rounded hover:bg-gray-800 transition-colors"
                                >
                                     Get your offer
                                 </button>
                             </div>
                         </div>
                     </div>
                 ))}
            </div>
            
            <div className="text-center mt-8">
                <button 
                    onClick={() => navigate(`/shop?make=${car.make}&model=${car.model}`)}
                    className="px-8 py-3 border border-gray-300 rounded-full text-sm font-bold text-gray-700 hover:border-gray-800 transition-colors"
                >
                    View All Inventory
                </button>
            </div>
        </div>

        {/* How It Works Section */}
        <div className="mt-24 mb-16">
            <h2 className="text-2xl font-bold text-center mb-12">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                 <div className="flex flex-col items-center">
                     <div className="mb-6 p-4">
                         <img src="https://cdn-icons-png.flaticon.com/512/1067/1067566.png" alt="Market" className="w-24 h-24 object-contain" />
                     </div>
                     <h3 className="text-lg font-bold mb-2">Understand the market</h3>
                     <p className="text-gray-600 text-sm max-w-xs">Our Price Graph helps you recognize a fair price for the vehicle you want.</p>
                 </div>
                 <div className="flex flex-col items-center">
                     <div className="mb-6 p-4">
                         <img src="https://cdn-icons-png.flaticon.com/512/2331/2331966.png" alt="Price" className="w-24 h-24 object-contain" />
                     </div>
                     <h3 className="text-lg font-bold mb-2">Get the actual price you'll pay</h3>
                     <p className="text-gray-600 text-sm max-w-xs">Receive an upfront offer before you go to the dealership.</p>
                 </div>
                 <div className="flex flex-col items-center">
                     <div className="mb-6 p-4">
                         <img src="https://cdn-icons-png.flaticon.com/512/751/751663.png" alt="Deal" className="w-24 h-24 object-contain" />
                     </div>
                     <h3 className="text-lg font-bold mb-2">Build the deal that fits your needs</h3>
                     <p className="text-gray-600 text-sm max-w-xs">Easily customize payments and value your trade-in.</p>
                 </div>
            </div>
        </div>

        {/* Price Graph Section (Simplified Visual) */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
             <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                 <div className="flex-1 space-y-2">
                     <div className="flex justify-between text-sm">
                         <span className="text-gray-500">MSRP</span>
                         <span className="font-bold">${msrp.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between text-sm">
                         <span className="text-gray-500">Market Average</span>
                         <span className="font-bold">${avgOffer.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between text-sm">
                         <span className="text-gray-500">Avg Savings off MSRP</span>
                         <span className="font-bold text-green-600">1.3% off</span>
                     </div>
                 </div>
                 <div className="flex-2 w-full md:w-1/2 flex items-center justify-end">
                     <button onClick={() => navigate(`/car/${car.id}/inquiry`)} className="bg-black text-white font-bold py-3 px-12 rounded-full hover:bg-gray-800">
                         Get Your Offers
                     </button>
                 </div>
             </div>
             {/* Visual Bar */}
             <div className="mt-8 h-2 bg-gray-200 rounded-full relative overflow-hidden">
                 <div className="absolute left-0 top-0 h-full w-1/3 bg-green-400"></div>
                 <div className="absolute left-1/3 top-0 h-full w-1/3 bg-yellow-400"></div>
                 <div className="absolute left-2/3 top-0 h-full w-1/3 bg-red-400"></div>
             </div>
             <div className="flex justify-between mt-2 text-xs text-gray-500">
                 <span>0 Units</span>
                 <span>0 Units</span>
                 <span>0 Units</span>
                 <span>0 Units</span>
             </div>
        </div>

        {/* Similar Models */}
        <div className="mb-16">
            <h2 className="text-2xl font-bold text-center mb-8">Similar Models</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {similarCars.map((simCar) => (
                    <div key={simCar.id} onClick={() => navigate(`/car/${simCar.id}`)} className="cursor-pointer border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all bg-white">
                        <div className="h-32 mb-4 overflow-hidden rounded">
                            <img src={simCar.imageURL} alt={simCar.model} className="w-full h-full object-cover" />
                        </div>
                        <div className="text-xs font-bold text-gray-400 uppercase mb-1">{simCar.year}</div>
                        <div className="text-lg font-bold text-gray-900 mb-1">{simCar.make} {simCar.model}</div>
                        <div className="text-sm text-gray-500 mb-3">{simCar.features[0] || 'Standard'}</div>
                        <div className="border-t border-gray-100 pt-3">
                            <div className="text-xs text-gray-500">Starting MSRP</div>
                            <div className="text-xl font-bold">${simCar.price.toLocaleString()}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col md:flex-row gap-8 items-center mb-16 bg-gray-50 p-8 rounded-2xl">
            <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4">Get an overview of the latest {car.make} {car.model}</h2>
                <p className="text-gray-600 mb-6">Learn about what's new on the {car.make} {car.model} and compare pricing, styles, and see ratings and reviews</p>
                <button className="bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-gray-800">
                    Learn More
                </button>
            </div>
            <div className="flex-1">
                <img src={car.imageURL} alt="Overview" className="rounded-xl shadow-lg w-full" />
            </div>
        </div>

        {/* Gallery */}
        <div className="mb-16">
             <h2 className="text-2xl font-bold text-center mb-8">{car.make} {car.model} Image Gallery</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <img src={car.imageURL} className="w-full h-48 object-cover rounded-lg" alt="Gallery 1" />
                 <img src={car.imageURL} className="w-full h-48 object-cover rounded-lg scale-x-[-1]" alt="Gallery 2" /> {/* Mirrored for variety */}
                 <img src={car.imageURL} className="w-full h-48 object-cover rounded-lg filter contrast-125" alt="Gallery 3" />
             </div>
             <div className="text-center mt-8">
                 <button className="px-8 py-3 border border-gray-300 rounded-full text-sm font-bold text-gray-700 hover:border-gray-800 transition-colors">
                     See All Photos
                 </button>
             </div>
        </div>

      </div>
    </div>
  );
};
