import React, { useEffect } from 'react';

interface BookingModalProps {
  eventTitle: string;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ eventTitle, onClose }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay show" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h3>Book: {eventTitle}</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <p>This is a demo booking system. In a real application, this would redirect to a detailed booking page.</p>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={onClose}>Close</button>
            <button className="btn-primary">Continue Booking</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
