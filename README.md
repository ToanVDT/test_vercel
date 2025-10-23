# Ticket Booking App - React TypeScript

A modern, responsive ticket booking application built with React and TypeScript, featuring beautiful UI and interactive functionality.

## 🚀 Features

- **React 18** with TypeScript for type safety
- **Modern UI Design** with gradient backgrounds and smooth animations
- **Responsive Design** that works on all devices
- **Form Validation** with real-time error handling
- **Interactive Components** with hover effects and animations
- **Modal System** for event booking details
- **Notification System** for user feedback
- **Component-based Architecture** for maintainability

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── BookingSection.tsx  # Main booking form
│   ├── PopularEvents.tsx   # Events showcase
│   ├── Footer.tsx     # Footer section
│   ├── Notification.tsx    # Toast notifications
│   └── BookingModal.tsx   # Event booking modal
├── types/              # TypeScript type definitions
│   └── index.ts       # All interfaces and types
├── App.tsx            # Main application component
├── App.css            # Global styles
├── index.tsx          # Application entry point
└── index.css          # Base styles
```

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better development experience
- **CSS3** - Modern styling with flexbox and grid
- **Font Awesome** - Icons for better UX
- **Responsive Design** - Mobile-first approach

## 🎯 Key Components

### BookingSection
- Real-time form validation
- Smart placeholders based on event type
- Loading states during submission
- Error handling with user-friendly messages

### PopularEvents
- Interactive event cards
- Click handlers for booking modals
- Responsive grid layout

### Notification System
- Toast notifications for user feedback
- Auto-dismiss functionality
- Different notification types (success, error, info)

### Modal System
- Event booking modals
- Keyboard navigation (ESC to close)
- Click outside to close
- Smooth animations

## 🎨 Design Features

- **Gradient Backgrounds** - Beautiful color transitions
- **Smooth Animations** - Hover effects and transitions
- **Modern Typography** - Clean, readable fonts
- **Responsive Grid** - Flexible layouts for all screen sizes
- **Interactive Elements** - Engaging user interactions

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Run tests:**
   ```bash
   npm test
   ```

## 📱 Usage

1. **Fill out the booking form:**
   - Select event type (Concert, Theater, Sports, etc.)
   - Enter location with smart placeholders
   - Choose date with future date validation
   - Select number of guests

2. **Submit the form:**
   - Real-time validation ensures all fields are correct
   - Loading state shows during submission
   - Success notification appears on completion

3. **Browse events:**
   - Click on popular event cards
   - Modal opens with booking details
   - Interactive hover effects

## 🔧 TypeScript Features

### Type Safety
- All components are fully typed
- Interface definitions for data structures
- Type-safe event handlers and props

### Interfaces
```typescript
interface BookingFormData {
  eventType: string;
  location: string;
  date: string;
  guests: string;
}

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  price: number;
  type: string;
  icon: string;
}
```

## 🎨 Styling

- **CSS Modules** approach with global styles
- **Responsive Design** with mobile-first approach
- **Modern CSS** with flexbox and grid layouts
- **Smooth Animations** with CSS transitions
- **Gradient Backgrounds** for visual appeal

## 📱 Responsive Design

- **Mobile-first** approach
- **Flexible grid layouts** that adapt to screen size
- **Touch-friendly** interface elements
- **Optimized typography** for readability

## 🔍 Form Validation

- **Real-time validation** as users type
- **Field-specific error messages**
- **Visual feedback** with error states
- **Smart placeholders** based on selections

## 🎭 Interactive Features

- **Smooth scrolling** navigation
- **Hover effects** on interactive elements
- **Loading states** during form submission
- **Modal interactions** with keyboard support
- **Notification system** for user feedback

## 🚀 Performance

- **React 18** with concurrent features
- **Optimized re-renders** with proper state management
- **Lazy loading** potential for future enhancements
- **Efficient CSS** with minimal redundancy

## 🧪 Testing

The project is set up with React Testing Library and Jest for comprehensive testing:

```bash
npm test          # Run tests
npm run test:coverage  # Run tests with coverage
```

## 📦 Build & Deployment

```bash
npm run build     # Create production build
npm run eject     # Eject from Create React App (not recommended)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Demo

Open the application in your browser to see the booking system in action. All features are fully functional and demonstrate modern React TypeScript development practices.
