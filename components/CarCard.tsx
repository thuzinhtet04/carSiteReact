import React from 'react';
import { Link } from 'react-router-dom';
import { Car } from '../types';
import { Star, MapPin, Fuel, Gauge } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

export const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <Link to={`/car/${car.id}`} className="block relative h-48 overflow-hidden">
        <img
          src={car.imageURL}
          alt={`${car.year} ${car.make} ${car.model}`}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
            <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-sm ${car.status === 'New' ? 'bg-indigo-600 text-white' : 'bg-white/90 text-gray-900'}`}>
                {car.status}
            </span>
            {car.fuelType === 'Electric' && (
                <span className="px-2 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-sm bg-green-500 text-white">
                    EV
                </span>
            )}
        </div>
      </Link>

      <div className="p-4 flex-1 flex flex-col">
        <div className="mb-2">
          <Link to={`/car/${car.id}`} className="block hover:text-indigo-600 transition-colors">
            <h3 className="text-lg font-bold text-gray-900 leading-tight">
                {car.year} {car.make} {car.model}
            </h3>
          </Link>
          <p className="text-sm text-gray-500 mt-1">{car.bodyType} • {car.drivetrain}</p>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
             <div className="flex items-center bg-gray-50 px-2 py-1 rounded">
                <Gauge size={12} className="mr-1" />
                {car.mileage.toLocaleString()} mi
             </div>
             <div className="flex items-center bg-gray-50 px-2 py-1 rounded">
                <Fuel size={12} className="mr-1" />
                {car.fuelType}
             </div>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">TruePrice</p>
            <p className="text-xl font-bold text-gray-900">${car.price.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end text-yellow-500 mb-1">
                <span className="text-sm font-bold text-gray-800 mr-1">{car.dealerRating}</span>
                <Star size={14} fill="currentColor" />
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-gray-500 text-sm">
           <MapPin size={14} className="mr-1" />
           <span className="truncate">{car.location.city}, {car.location.state}</span>
        </div>
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-100">
          <Link to={`/car/${car.id}`} className="block w-full text-center py-2 px-4 bg-white border border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-600 hover:text-white transition-colors shadow-sm">
              Check Availability
          </Link>
      </div>
    </div>
  );
};
