import React, { useState } from 'react';
import { CheckCircle, ChevronRight, ChevronLeft, Car, ClipboardList, User, DollarSign } from 'lucide-react';

export const SellPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
      vin: '',
      year: '',
      make: '',
      model: '',
      mileage: '',
      color: '',
      features: {
          backupCamera: false,
          navigation: false,
          leatherSeats: false,
          sunroof: false
      },
      name: '',
      email: '',
      phone: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleNext = (e: React.FormEvent) => {
      e.preventDefault();
      setStep(prev => prev + 1);
  };

  const handleBack = () => {
      setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Mock submission
      setTimeout(() => {
          setSubmitted(true);
      }, 1000);
  };

  const handleChange = (field: string, value: any) => {
      setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFeatureChange = (feature: string) => {
      setFormData(prev => ({
          ...prev,
          features: {
              ...prev.features,
              [feature]: !prev.features[feature as keyof typeof prev.features]
          }
      }));
  };

  if (submitted) {
      return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl text-center">
                  <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100">
                      <DollarSign className="h-10 w-10 text-green-600" />
                  </div>
                  <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Offer Generated!</h2>
                  <p className="text-sm text-gray-500">
                      Based on the details provided for your <strong>{formData.year} {formData.make} {formData.model}</strong>, we have prepared a cash offer.
                  </p>
                  <div className="py-6 bg-green-50 rounded-lg border border-green-100 my-6">
                      <p className="text-green-800 font-medium text-sm uppercase">Estimated Offer</p>
                      <p className="text-4xl font-bold text-green-700 mt-1">$18,500 - $21,200</p>
                  </div>
                  <p className="text-gray-600 mb-6">
                      An email has been sent to <strong>{formData.email}</strong> with next steps.
                  </p>
                  <button onClick={() => window.location.reload()} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none">
                      Start Another Appraisal
                  </button>
              </div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-10">
           <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">Sell Your Car Fast</h1>
           <div className="relative flex items-center justify-between w-full max-w-xl mx-auto">
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
              <div className={`absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-indigo-600 -z-10 transition-all duration-500 ease-in-out`} style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
              
              <div className={`flex flex-col items-center ${step >= 1 ? 'text-indigo-600' : 'text-gray-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'bg-white border-indigo-600' : 'bg-white border-gray-300'}`}>
                      <Car size={20} />
                  </div>
                  <span className="text-xs font-medium mt-2">Vehicle</span>
              </div>
              <div className={`flex flex-col items-center ${step >= 2 ? 'text-indigo-600' : 'text-gray-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'bg-white border-indigo-600' : 'bg-white border-gray-300'}`}>
                      <ClipboardList size={20} />
                  </div>
                  <span className="text-xs font-medium mt-2">Details</span>
              </div>
              <div className={`flex flex-col items-center ${step >= 3 ? 'text-indigo-600' : 'text-gray-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${step >= 3 ? 'bg-white border-indigo-600' : 'bg-white border-gray-300'}`}>
                      <User size={20} />
                  </div>
                  <span className="text-xs font-medium mt-2">Contact</span>
              </div>
           </div>
        </div>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
            {step === 1 && (
                <form onSubmit={handleNext} className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Vehicle Information</h2>
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">VIN (Optional)</label>
                            <input 
                                type="text" 
                                value={formData.vin}
                                onChange={(e) => handleChange('vin', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border"
                                placeholder="17-digit VIN"
                            />
                            <p className="mt-1 text-xs text-gray-500">Found on your dashboard or insurance card.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                                <select 
                                    required
                                    value={formData.year}
                                    onChange={(e) => handleChange('year', e.target.value)}
                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border"
                                >
                                    <option value="">Select Year</option>
                                    {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Make</label>
                                <select 
                                    required
                                    value={formData.make}
                                    onChange={(e) => handleChange('make', e.target.value)}
                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border"
                                >
                                    <option value="">Select Make</option>
                                    <option value="Toyota">Toyota</option>
                                    <option value="Honda">Honda</option>
                                    <option value="Ford">Ford</option>
                                    <option value="Tesla">Tesla</option>
                                    <option value="BMW">BMW</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                                <input 
                                    type="text" 
                                    required
                                    value={formData.model}
                                    onChange={(e) => handleChange('model', e.target.value)}
                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border"
                                    placeholder="e.g. Camry"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 flex justify-end">
                        <button type="submit" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            Next Step <ChevronRight className="ml-2" size={20} />
                        </button>
                    </div>
                </form>
            )}

            {step === 2 && (
                <form onSubmit={handleNext} className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Condition & Features</h2>
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Current Mileage</label>
                            <div className="relative rounded-md shadow-sm">
                                <input 
                                    type="number" 
                                    required
                                    value={formData.mileage}
                                    onChange={(e) => handleChange('mileage', e.target.value)}
                                    className="block w-full border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border pr-12"
                                    placeholder="e.g. 45000"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-gray-500 sm:text-sm">mi</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Exterior Color</label>
                            <input 
                                type="text" 
                                required
                                value={formData.color}
                                onChange={(e) => handleChange('color', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border"
                                placeholder="e.g. Silver, Black"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">Key Features</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {Object.keys(formData.features).map((feature) => (
                                    <label key={feature} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={formData.features[feature as keyof typeof formData.features]}
                                            onChange={() => handleFeatureChange(feature)}
                                            className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                        />
                                        <span className="ml-3 text-gray-700 font-medium capitalize">
                                            {feature.replace(/([A-Z])/g, ' $1').trim()}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 flex justify-between">
                        <button type="button" onClick={handleBack} className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            <ChevronLeft className="mr-2" size={20} /> Back
                        </button>
                        <button type="submit" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            Next Step <ChevronRight className="ml-2" size={20} />
                        </button>
                    </div>
                </form>
            )}

            {step === 3 && (
                <form onSubmit={handleSubmit} className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Get Your Offer</h2>
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input 
                                type="text" 
                                required
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input 
                                type="email" 
                                required
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input 
                                type="tel" 
                                required
                                value={formData.phone}
                                onChange={(e) => handleChange('phone', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 px-4 py-3 border"
                                placeholder="(555) 123-4567"
                            />
                        </div>
                        
                        <div className="bg-indigo-50 p-4 rounded-md flex items-start">
                            <div className="flex-shrink-0">
                                <CheckCircle className="h-5 w-5 text-indigo-400" aria-hidden="true" />
                            </div>
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-indigo-800">Ready to get paid?</h3>
                                <div className="mt-2 text-sm text-indigo-700">
                                    <p>By clicking "Get Cash Offer", you agree to our terms. This is a non-binding offer estimate.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 flex justify-between">
                         <button type="button" onClick={handleBack} className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            <ChevronLeft className="mr-2" size={20} /> Back
                        </button>
                        <button type="submit" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-bold rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 shadow-md">
                            Get Cash Offer
                        </button>
                    </div>
                </form>
            )}
        </div>
      </div>
    </div>
  );
};
