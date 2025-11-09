import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { useNotificationStore } from '../store/notificationStore';
import { useAuthStore } from '../store/authStore';
import { format } from 'date-fns';

export default function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuthStore();
  const { notifications, markAsRead, getUnreadCount } = useNotificationStore();

  if (!user) return null;

  const userNotifications = notifications.filter(n => n.userId === user.id);
  const unreadCount = getUnreadCount(user.id);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:text-purple-600 transition-colors"
      >
        <Bell className="h-6 w-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-black">Notifications</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {userNotifications.length > 0 ? (
              userNotifications.map(notification => (
                <div
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                    !notification.read ? 'bg-purple-50' : ''
                  }`}
                >
                  <p className="text-sm text-black">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {format(new Date(notification.createdAt), 'MMM dd, yyyy HH:mm')}
                  </p>
                </div>
              ))
            ) : (
              <p className="p-4 text-center text-gray-500">No notifications</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}