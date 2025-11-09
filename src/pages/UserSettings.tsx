import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

export default function UserSettings() {
  const { user, updateUser } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notifications: true,
    theme: 'light'
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        notifications: user.notifications !== undefined ? user.notifications : true,
        theme: user.theme || 'light'
      });
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updatedUser = {
      ...user,
      ...formData
    };

    updateUser(updatedUser);
    toast.success('Profile updated successfully');
  };

  if (!user) {
    return <div>Please log in to access settings</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Settings</h2>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        <div>
          <label className="block text-sm font-medium text-black mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:border-purple-500 text-black"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:border-purple-500 text-black"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-2">
            Phone Number
          </label>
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
            className="w-full p-2 border border-gray-300 rounded-lg focus:border-purple-500 text-black"
            required
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="notifications"
            checked={formData.notifications}
            onChange={(e) => setFormData({ ...formData, notifications: e.target.checked })}
            className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
          />
          <label htmlFor="notifications" className="text-sm text-black">
            Enable email notifications
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-2">
            Theme Preference
          </label>
          <select
            value={formData.theme}
            onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:border-purple-500 text-black"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}