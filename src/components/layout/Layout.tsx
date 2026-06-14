import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import NotificationToast from '../common/NotificationToast';
import { useState, useCallback } from 'react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import type { Notification } from '../../types';

export default function Layout({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS.slice(0, 3));

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-surface-950">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto bg-grid-pattern bg-grid p-6">
          {children}
        </div>
      </main>
      <NotificationToast notifications={notifications} onDismiss={dismissNotification} />
    </div>
  );
}
