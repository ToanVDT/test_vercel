import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingSection from './components/BookingSection';
import PopularEvents from './components/PopularEvents';
import Footer from './components/Footer';
import Notification from './components/Notification';
import BookingModal from './components/BookingModal';
import { NotificationState, ModalState, BookingFormData } from './types';
import './App.css';

const App: React.FC = () => {
  const [notification, setNotification] = useState<NotificationState>({
    show: false,
    message: '',
    type: 'info'
  });

  const [modal, setModal] = useState<ModalState>({
    show: false,
    eventTitle: ''
  });

  const [formData, setFormData] = useState<BookingFormData>({
    eventType: '',
    location: '',
    date: '',
    guests: ''
  });

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, show: false }));
    }, 5000);
  };

  const handleBookingSubmit = (data: BookingFormData) => {
    setFormData(data);
    showNotification('Search completed! Check the results below.', 'success');
  };

  const handleEventClick = (eventTitle: string) => {
    setModal({ show: true, eventTitle });
  };

  const closeModal = () => {
    setModal({ show: false, eventTitle: '' });
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <Hero />
        <BookingSection onSubmit={handleBookingSubmit} />
        <PopularEvents onEventClick={handleEventClick} />
      </main>
      <Footer />
      
      {notification.show && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(prev => ({ ...prev, show: false }))}
        />
      )}
      
      {modal.show && (
        <BookingModal
          eventTitle={modal.eventTitle}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default App;
