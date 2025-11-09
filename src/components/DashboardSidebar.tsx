import React from 'react';
import { Calendar, Ticket, Settings, Users, FileText, LayoutDashboard, History, Building } from 'lucide-react';
import { Link, useLocation} from 'react-router-dom';

const adminMenuItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/admin/database' },
  { icon: Calendar, label: 'Calendar', path: '/admin/calendar' },
  { icon: Users, label: 'Workers', path: '/admin/workers' },
  { icon: Building, label: 'Task History', path: '/admin/task-history' },
  { icon: Settings, label: 'Settings', path: '/admin/settings' },
];

const staffMenuItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/staff/dashboard' },
  { icon: Calendar, label: 'Schedule', path: '/staff/schedule' },
  { icon: Ticket, label: 'Requests', path: '/staff/requests' },
  { icon: Settings, label: 'Settings', path: '/staff/settings' },
];

const userMenuItems = [
  { icon: Calendar, label: 'Schedule Task', path: '/dashboard/schedule' },
  { icon: Ticket, label: 'Submit Ticket', path: '/dashboard/tickets' },
  { icon: FileText, label: 'Ticket History', path: '/dashboard/ticket-history' },
  { icon: Users, label: 'Manage Workers', path: '/dashboard/manage' },
  { icon: History, label: 'Worker Request History', path: '/dashboard/worker-history' },
  { icon: Building, label: 'Task History', path: '/dashboard/task-history' },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
];

export default function DashboardSidebar() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isStaff = location.pathname.startsWith('/staff');
  
  const menuItems = isAdmin ? adminMenuItems : isStaff ? staffMenuItems : userMenuItems;

  return (
    <div className="w-64 bg-white shadow-lg rounded-lg p-4 h-[calc(100vh-8rem)]">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                isActive 
                  ? 'bg-purple-100 text-purple-900'
                  : 'text-gray-600 hover:bg-purple-50 hover:text-purple-900'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}