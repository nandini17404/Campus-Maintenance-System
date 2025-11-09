import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

export default function SignUp() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    // Create user data
    const userData = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: 'user',
    };

    // Store user data and log them in
    login(userData);
    toast.success('Account created successfully!');
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-lg shadow-lg text-black">
      <div className="text-center mb-8">
        <UserPlus className="h-12 w-12 mx-auto mb-4" />
        <h2 className="text-3xl font-bold">Create Account</h2>
        <p className="text-purple-600">Sign up to get started</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-2">Full Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-2 rounded bg-white/20 border border-purple-600 focus:outline-none focus:border-purple-700"
            required
          />
        </div>

        <div>
          <label className="block mb-2">Email Address</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-2 rounded bg-white/20 border border-purple-600 focus:outline-none focus:border-purple-700"
            required
          />
        </div>

        <div>
          <label className="block mb-2">Phone Number</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '');
              if (value.length <= 10) {
                setFormData({ ...formData, phone: value });
              }
            }}
            pattern="[0-9]{10}"
            maxLength={10}
            className="w-full p-2 rounded bg-white/20 border border-purple-600 focus:outline-none focus:border-purple-700"
            required
          />
        </div>

        <div>
          <label className="block mb-2">Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full p-2 rounded bg-white/20 border border-purple-600 focus:outline-none focus:border-purple-700"
            required
          />
        </div>

        <div>
          <label className="block mb-2">Confirm Password</label>
          <input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="w-full p-2 rounded bg-white/20 border border-purple-600 focus:outline-none focus:border-purple-700"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-black font-bold py-2 px-4 rounded transition-colors"
        >
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-purple-600 hover:text-purple-700">
          Sign in
        </Link>
      </p>
    </div>
  );
}