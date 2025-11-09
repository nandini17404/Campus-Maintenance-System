import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [userType, setUserType] = useState('user');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate login validation
    const userData = {
      id: '1',
      email: formData.email,
      name: userType === 'admin' ? 'Admin User' : userType === 'staff' ? 'Staff Member' : 'Regular User',
      role: userType
    };

    login(userData);
    toast.success(`Logged in successfully as ${userType}`);
    
    if (userType === 'admin') {
      navigate('/admin');
    } else if (userType === 'staff') {
      navigate('/staff');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
      <div className="text-center mb-8">
        <LogIn className="h-12 w-12 mx-auto mb-4 text-purple-600" />
        <h2 className="text-3xl font-bold text-black">Welcome Back</h2>
        <p className="text-gray-600">Please sign in to continue</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-2 text-black">Email Address</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-2 rounded bg-white border border-purple-200 focus:outline-none focus:border-purple-500 text-black"
            required
          />
        </div>

        <div>
          <label className="block mb-2 text-black">Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full p-2 rounded bg-white border border-purple-200 focus:outline-none focus:border-purple-500 text-black"
            required
          />
        </div>

        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2 text-black">
            <input
              type="radio"
              checked={userType === 'user'}
              onChange={() => setUserType('user')}
              className="text-purple-600"
            />
            <span>User</span>
          </label>
          <label className="flex items-center space-x-2 text-black">
            <input
              type="radio"
              checked={userType === 'staff'}
              onChange={() => setUserType('staff')}
              className="text-purple-600"
            />
            <span>Staff</span>
          </label>
          <label className="flex items-center space-x-2 text-black">
            <input
              type="radio"
              checked={userType === 'admin'}
              onChange={() => setUserType('admin')}
              className="text-purple-600"
            />
            <span>Admin</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Sign In
        </button>
      </form>

      <p className="mt-6 text-center text-black">
        Don't have an account?{' '}
        <Link to="/signup" className="text-purple-600 hover:text-purple-700">
          Sign up
        </Link>
      </p>
    </div>
  );
}