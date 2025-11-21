
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Car, User, Inquiry } from '../types';
import { INITIAL_CARS_DATA } from '../constants';

// Mock Initial Users
const INITIAL_USERS: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'User', status: 'Active', lastLogin: '2024-03-10', password: 'password' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Admin', status: 'Active', lastLogin: '2024-03-11', password: 'admin' },
    { id: 3, name: 'Bad Actor', email: 'troll@example.com', role: 'User', status: 'Banned', lastLogin: '2023-12-01', password: 'password' },
];

// Mock Initial Inquiries
const INITIAL_INQUIRIES: Inquiry[] = [
    { id: 101, carId: 1, carName: '2024 Toyota Camry', userName: 'Alice Wonderland', userEmail: 'alice@test.com', userPhone: '555-0199', message: 'Is this still available?', date: '2024-03-12', status: 'New' },
];

interface CarContextType {
  cars: Car[];
  users: User[];
  inquiries: Inquiry[];
  currentUser: User | null;
  addCar: (car: Omit<Car, 'id'>) => void;
  updateCar: (id: number, car: Partial<Car>) => void;
  deleteCar: (id: number) => void;
  // User Actions
  updateUserStatus: (id: number, status: User['status']) => void;
  resetUserPassword: (id: number) => void;
  login: (email: string, role?: User['role']) => void;
  signup: (name: string, email: string, role?: User['role']) => void;
  logout: () => void;
  // Inquiry Actions
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'date' | 'status'>) => void;
}

const CarContext = createContext<CarContextType | undefined>(undefined);

export const CarProvider = ({ children }: { children: ReactNode }) => {
  const [cars, setCars] = useState<Car[]>(INITIAL_CARS_DATA);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [inquiries, setInquiries] = useState<Inquiry[]>(INITIAL_INQUIRIES);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const addCar = (carData: Omit<Car, 'id'>) => {
    const newId = cars.length > 0 ? Math.max(...cars.map(c => c.id)) + 1 : 1;
    const newCar = { ...carData, id: newId };
    setCars([...cars, newCar]);
  };

  const updateCar = (id: number, updates: Partial<Car>) => {
    setCars(cars.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCar = (id: number) => {
    setCars(cars.filter(c => c.id !== id));
  };

  // User Management
  const updateUserStatus = (id: number, status: User['status']) => {
      setUsers(users.map(u => u.id === id ? { ...u, status } : u));
  };

  const resetUserPassword = (id: number) => {
      // In a real app, this would send an email.
      // Here we update status to visually show it happened in Admin Panel
      setUsers(users.map(u => u.id === id ? { ...u, status: 'Reset Pending' } : u));
  };

  // Auth
  const login = (email: string, role: User['role'] = 'User') => {
      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
          setCurrentUser(existingUser);
      } else {
          // Simulate Guest Login
          const guestUser: User = {
              id: 999,
              name: 'Guest User',
              email: email,
              role: 'Guest',
              status: 'Active',
              lastLogin: new Date().toISOString()
          };
          setCurrentUser(guestUser);
      }
  };

  const signup = (name: string, email: string, role: User['role'] = 'User') => {
      const newUser: User = {
          id: users.length + 1,
          name,
          email,
          role,
          status: 'Active',
          lastLogin: new Date().toISOString()
      };
      setUsers([...users, newUser]);
      setCurrentUser(newUser);
  };

  const logout = () => {
      setCurrentUser(null);
  };

  // Inquiry Management
  const addInquiry = (inquiryData: Omit<Inquiry, 'id' | 'date' | 'status'>) => {
      const newId = inquiries.length > 0 ? Math.max(...inquiries.map(i => i.id)) + 1 : 101;
      const newInquiry: Inquiry = {
          ...inquiryData,
          id: newId,
          date: new Date().toISOString().split('T')[0],
          status: 'New'
      };
      setInquiries([newInquiry, ...inquiries]);
  };

  return (
    <CarContext.Provider value={{ 
        cars, addCar, updateCar, deleteCar,
        users, updateUserStatus, resetUserPassword,
        inquiries, addInquiry,
        currentUser, login, signup, logout
    }}>
      {children}
    </CarContext.Provider>
  );
};

export const useCars = () => {
  const context = useContext(CarContext);
  if (!context) throw new Error('useCars must be used within a CarProvider');
  return context;
};
