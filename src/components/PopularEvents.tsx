import React from 'react';
import { Event } from '../types';

interface PopularEventsProps {
  onEventClick: (eventTitle: string) => void;
}

const PopularEvents: React.FC<PopularEventsProps> = ({ onEventClick }) => {
  const events: Event[] = [
    {
      id: '1',
      title: 'Summer Music Festival',
      date: 'July 15, 2024',
      location: 'Central Park, New York',
      price: 89,
      type: 'concert',
      icon: 'fas fa-music'
    },
    {
      id: '2',
      title: 'Broadway Show',
      date: 'August 20, 2024',
      location: 'Times Square, NYC',
      price: 125,
      type: 'theater',
      icon: 'fas fa-theater-masks'
    },
    {
      id: '3',
      title: 'Championship Game',
      date: 'September 10, 2024',
      location: 'Stadium Arena',
      price: 75,
      type: 'sports',
      icon: 'fas fa-futbol'
    }
  ];

  const handleEventClick = (event: Event) => {
    onEventClick(event.title);
  };

  return (
    <section className="popular-events">
      <div className="container">
        <h2>Popular Events</h2>
        <div className="events-grid">
          {events.map(event => (
            <div
              key={event.id}
              className="event-card"
              onClick={() => handleEventClick(event)}
            >
              <div className="event-image">
                <i className={event.icon}></i>
              </div>
              <div className="event-info">
                <h3>{event.title}</h3>
                <p className="event-date">{event.date}</p>
                <p className="event-location">{event.location}</p>
                <div className="event-price">${event.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularEvents;
