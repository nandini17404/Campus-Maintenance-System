import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useContactStore } from '../store/contactStore';
import { useAuthStore } from '../store/authStore';

export default function ContactUs() {
  const { user } = useAuthStore();
  const { addContact } = useContactStore();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.phone.length !== 10 || !/^\d+$/.test(formData.phone)) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    const contactData = {
      id: Date.now().toString(),
      ...formData,
      status: 'pending',
      createdAt: new Date(),
      userId: user?.id || 'anonymous'
    };

    addContact(contactData);
    toast.success('Message sent successfully!');
    
    // Reset form
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      message: '',
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-lg text-black slide-in">
      <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="flex items-start space-x-4 hover:transform hover:translate-x-2 transition-transform">
            <Mail className="h-6 w-6 mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Email</h3>
              <a href="mailto:support@campus.com" className="text-purple-700 hover:text-purple-700">
                support@campus.com
              </a>
            </div>
          </div>

          <div className="flex items-start space-x-4 hover:transform hover:translate-x-2 transition-transform">
            <Phone className="h-6 w-6 mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Phone</h3>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 hover:transform hover:translate-x-2 transition-transform">
            <MapPin className="h-6 w-6 mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Address</h3>
              <p>123 Campus Street</p>
              <p>University District</p>
              <p>City, State 12345</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-2 rounded bg-white/20 border border-purple-700 focus:outline-none focus:border-purple-700"
              required
            />
          </div>

          <div>
            <label className="block mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-2 rounded bg-white/20 border border-purple-700 focus:outline-none focus:border-purple-700"
              required
            />
          </div>

          <div>
            <label className="block mb-2">Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full p-2 rounded bg-white/20 border border-purple-700 focus:outline-none focus:border-purple-700"
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </div>

          <div>
            <label className="block mb-2">Message</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full p-2 rounded bg-white/20 border border-purple-700 focus:outline-none focus:border-purple-700"
              rows={4}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-black font-bold py-2 px-4 rounded transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}