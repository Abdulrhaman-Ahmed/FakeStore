import React from 'react';
import { useAppContext } from '../Context/Context';

export default function ConnectionStatus() {
  const { isOnline } = useAppContext();

  if (isOnline) {
    return null;
  }

  return (
    <div className="offline-notification bg-warning text-dark p-2 text-center">
      <i className="fas fa-wifi-slash me-2"></i>
      You are offline. Some features may not work properly.
    </div>
  );
}
