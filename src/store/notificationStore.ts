import { create } from 'zustand';
import { Notification, NotificationType } from '../types';
import { INITIAL_NOTIFICATIONS } from '../data/mockData';

interface NotificationState {
  notifications: Notification[];
  
  addNotification: (userId: string, title: string, message: string, type: NotificationType) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: (userId: string) => void;
  clearNotifications: (userId: string) => void;
}

const getStoredNotifications = (): Notification[] => {
  const stored = localStorage.getItem('portal_notifications');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  }
  localStorage.setItem('portal_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
  return INITIAL_NOTIFICATIONS;
};

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: getStoredNotifications(),

  addNotification: (userId, title, message, type) => {
    const notifications = get().notifications;
    const newNotification: Notification = {
      id: `not-${Date.now()}`,
      userId,
      title,
      message,
      type,
      read: false,
      createdAt: new Date().toISOString()
    };
    const updatedNotifications = [newNotification, ...notifications];
    localStorage.setItem('portal_notifications', JSON.stringify(updatedNotifications));
    set({ notifications: updatedNotifications });
  },

  markAsRead: (notificationId) => {
    const notifications = get().notifications;
    const updatedNotifications = notifications.map((n) => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('portal_notifications', JSON.stringify(updatedNotifications));
    set({ notifications: updatedNotifications });
  },

  markAllAsRead: (userId) => {
    const notifications = get().notifications;
    const updatedNotifications = notifications.map((n) => 
      n.userId === userId ? { ...n, read: true } : n
    );
    localStorage.setItem('portal_notifications', JSON.stringify(updatedNotifications));
    set({ notifications: updatedNotifications });
  },

  clearNotifications: (userId) => {
    const notifications = get().notifications;
    const updatedNotifications = notifications.filter((n) => n.userId !== userId);
    localStorage.setItem('portal_notifications', JSON.stringify(updatedNotifications));
    set({ notifications: updatedNotifications });
  }
}));
