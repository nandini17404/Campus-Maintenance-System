import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-purple-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2">
              <a href="mailto:guptanandini17404@gmail.com" className="flex items-center space-x-2 hover:text-purple-200">
                <Mail className="h-5 w-5" />
                <span>guptanandini17404@gmail.com</span>
              </a>
              <p className="flex items-center space-x-2">
                <Phone className="h-5 w-5" />
                <span>+1 (555) 123-4567</span>
              </p>
              <p className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Campus Location</span>
              </p>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/schedule" className="hover:text-purple-200">Schedule Task</a></li>
              <li><a href="/tickets" className="hover:text-purple-200">Submit Ticket</a></li>
              <li><a href="/faq" className="hover:text-purple-200">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Working Hours</h3>
            <ul className="space-y-2">
              <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
              <li>Saturday: 9:00 AM - 2:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-purple-800 text-center">
          <p>&copy; {new Date().getFullYear()} Campus Maintenance System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}