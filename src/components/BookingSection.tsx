import React, { useState, useEffect } from 'react';
import { BookingFormData, FormErrors, EventType } from '../types';

interface BookingSectionProps {
  onSubmit: (data: BookingFormData) => void;
}

const BookingSection: React.FC<BookingSectionProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    eventType: '',
    location: '',
    date: '',
    guests: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Set default date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setFormData(prev => ({
      ...prev,
      date: tomorrow.toISOString().split('T')[0]
    }));
  }, []);

  const validateField = (name: keyof BookingFormData, value: string): string => {
    switch (name) {
      case 'eventType':
        return !value ? 'Event type is required' : '';
      case 'location':
        if (!value) return 'Location is required';
        if (value.length < 2) return 'Location must be at least 2 characters';
        return '';
      case 'date':
        if (!value) return 'Date is required';
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) return 'Please select a future date';
        return '';
      case 'guests':
        return !value ? 'Number of guests is required' : '';
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const error = validateField(name as keyof BookingFormData, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const getLocationPlaceholder = (eventType: string): string => {
    const placeholders: Record<string, string> = {
      'concert': 'Enter city or venue name',
      'theater': 'Enter theater or city',
      'sports': 'Enter stadium or city',
      'conference': 'Enter convention center or city',
      'workshop': 'Enter venue or city'
    };
    return placeholders[eventType] || 'Enter city or venue';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: FormErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key as keyof BookingFormData, formData[key as keyof BookingFormData]);
      if (error) {
        newErrors[key as keyof FormErrors] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmit(formData);
    }, 2000);
  };

  return (
    <section className="booking-section">
      <div className="container">
        <div className="booking-card">
          <h2>Find Your Perfect Event</h2>
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="eventType">Event Type</label>
              <select
                id="eventType"
                name="eventType"
                value={formData.eventType}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={errors.eventType ? 'error' : ''}
                required
              >
                <option value="">Select Event Type</option>
                <option value="concert">Concert</option>
                <option value="theater">Theater</option>
                <option value="sports">Sports</option>
                <option value="conference">Conference</option>
                <option value="workshop">Workshop</option>
              </select>
              {errors.eventType && <div className="field-error">{errors.eventType}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                onBlur={handleBlur}
                placeholder={getLocationPlaceholder(formData.eventType)}
                className={errors.location ? 'error' : ''}
                required
              />
              {errors.location && <div className="field-error">{errors.location}</div>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={errors.date ? 'error' : ''}
                  required
                />
                {errors.date && <div className="field-error">{errors.date}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="guests">Number of Guests</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={errors.guests ? 'error' : ''}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Guests</option>
                </select>
                {errors.guests && <div className="field-error">{errors.guests}</div>}
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Searching...
                </>
              ) : (
                <>
                  <i className="fas fa-search"></i>
                  Search Events
                </>
              )}
            </button>
          </form>
        </div>

        <div className="features">
          <div className="feature-card">
            <i className="fas fa-shield-alt"></i>
            <h3>Secure Booking</h3>
            <p>Your payment and personal information are protected with industry-standard security.</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-clock"></i>
            <h3>Instant Confirmation</h3>
            <p>Get your tickets instantly after booking with immediate email confirmation.</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-mobile-alt"></i>
            <h3>Mobile Friendly</h3>
            <p>Book tickets on any device with our responsive and user-friendly interface.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
