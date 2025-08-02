import { createContext, useState } from 'react';

export const EventContext = createContext();

export function EventProvider({ children }) {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Tech Conference',
      date: '2023-12-15',
      time: '09:00 - 17:00',
      points: 50,
      registered: false
    }
    // Tambahkan event lainnya sesuai kebutuhan
  ]);

  return (
    <EventContext.Provider value={{ events, setEvents }}>
      {children}
    </EventContext.Provider>
  );
}