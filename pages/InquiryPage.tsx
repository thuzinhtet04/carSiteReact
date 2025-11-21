
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCars } from '../context/CarContext';
import { ChevronLeft, Send, CheckCircle } from 'lucide-react';

export const InquiryPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars, addInquiry } = useCars();
  const [submitted, setSubmitted] = useState(false);

  const car = cars.find(c => c.id === Number(id));

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: 'I am interested in this vehicle. Is it still available?'
  });

  useEffect(() => {
      if (!car && !submitted) {
          navigate('/shop');
      }
  }, [car, navigate, submitted]);

  if (!car) return null;

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      addInquiry({
          carId: car.id,
          carName: `${car.year} ${car.make} ${car.model}`,
          userName: formData.name,
          userEmail: formData.email,
          userPhone: formData.phone,
          message: formData.message
      });
      setSubmitted(true);
  };

  if (submitted) {
      return (
          <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
              <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="text-green-600 w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Inquiry Sent!</h2>
                  <p className="text-gray-600 mb-6">
                      The dealer has received your message about the <strong>{car.year} {car.make} {car.model}</strong>. They will contact you shortly.
                  </p>
                  <button 
                    onClick={() => navigate('/shop')}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 w-full"
                  >
                      Continue Shopping
                  </button>
              </div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
            <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-900 mb-6">
                <ChevronLeft size={20} /> Back to Vehicle
            </button>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                {/* Car Summary Sidebar */}
                <div className="bg-gray-900 text-white p-8 md:w-1/3">
                    <h2 className="text-xl font-bold mb-6">Vehicle Details</h2>
                    <img src={car.imageURL} alt={car.model} className="w-full h-40 object-cover rounded-lg mb-4" />
                    <div className="space-y-2">
                        <h3 className="text-lg font-bold">{car.year} {car.make} {car.model}</h3>
                        <p className="text-indigo-400 font-bold text-xl">${car.price.toLocaleString()}</p>
                        <p className="text-gray-400 text-sm">{car.mileage.toLocaleString()} miles</p>
                        <p className="text-gray-400 text-sm">{car.location.city}, {car.location.state}</p>
                    </div>
                </div>

                {/* Form */}
                <div className="p-8 md:w-2/3">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Contact Dealer</h1>
                    <p className="text-gray-500 mb-6">Fill out the form below to check availability or ask questions.</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input 
                                    type="tel" 
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                                    value={formData.phone}
                                    onChange={e => setFormData({...formData, phone: e.target.value})}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input 
                                type="email" 
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                                value={formData.email}
                                onChange={e => setFormData({...formData, email: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                            <textarea 
                                rows={4}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                                value={formData.message}
                                onChange={e => setFormData({...formData, message: e.target.value})}
                            ></textarea>
                        </div>

                        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 flex items-center justify-center gap-2">
                            <Send size={18} /> Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  );
};
