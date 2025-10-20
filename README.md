# SafariVista Adventures 🦁

A modern, full-featured safari tour booking website built with React and Tailwind CSS. This project showcases a complete tourism management system with both public-facing customer features and a comprehensive admin dashboard for content management.

## 🌟 Features

### Public Website
- **Modern Landing Page** - Hero section with stunning safari imagery and call-to-action
- **Tour Catalog** - Browse available safari tours with detailed information
- **Tour Details** - Individual tour pages with galleries, itineraries, and pricing
- **Blog System** - Safari tips, wildlife information, and travel guides
- **Contact Form** - Integrated with EmailJS for direct communication
- **Responsive Design** - Optimized for all devices and screen sizes

### Admin Dashboard
- **Secure Authentication** - Protected admin access with session management
- **Tour Management** - Full CRUD operations for safari tours
  - Dual image upload system (URL and file upload)
  - Rich tour descriptions with itinerary management
  - Pricing and availability settings
- **Blog Management** - Complete content management system
  - Rich text editor with formatting toolbar
  - SEO optimization with meta tags
  - Category and tag management
  - Publishing workflow
- **Booking Management** - Advanced reservation system
  - Real-time booking status tracking
  - Customer information management
  - Payment progress visualization
  - Bulk operations and CSV export
  - Advanced search and filtering
- **Analytics Dashboard** - Business insights and statistics
- **Gallery Management** - Media organization and upload
- **Message Center** - Customer inquiry management
- **Settings Panel** - System configuration and preferences

## 🚀 Technology Stack

### Frontend
- **React 18** - Modern JavaScript library for building user interfaces
- **React Router DOM** - Client-side routing with protected routes
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Lucide React** - Beautiful and consistent icon library

### Integrations
- **EmailJS** - Contact form email integration without backend
- **Local Storage** - Session management and data persistence

### Development Tools
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting for consistent code quality
- **PostCSS** - CSS processing with Tailwind CSS

## 📋 Prerequisites

Before running this project, make sure you have the following installed:
- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd safarivista-adventures
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up EmailJS (optional for contact form)**
   - Create an account at [EmailJS](https://www.emailjs.com/)
   - Create an email service and template
   - Update the EmailJS configuration in `src/pages/Contact.jsx`

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to view the website

## 🔐 Admin Access

The admin dashboard is protected and requires authentication:

- **URL**: `/admin/login`
- **Username**: `safariadmin`
- **Password**: `SafariVista2025!`

After logging in, you'll have access to the complete admin dashboard with all management features.

## � Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── AdminLayout.jsx  # Admin dashboard layout
│   ├── BlogForm.jsx     # Blog post creation/editing
│   ├── Footer.jsx       # Website footer
│   ├── Navbar.jsx       # Navigation bar
│   └── TourForm.jsx     # Tour creation/editing
├── pages/               # Page components
│   ├── admin/           # Admin dashboard pages
│   │   ├── AdminBlog.jsx
│   │   ├── AdminBookings.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminGallery.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── AdminMessages.jsx
│   │   ├── AdminSettings.jsx
│   │   └── AdminTours.jsx
│   ├── Blog.jsx         # Public blog listing
│   ├── BlogPost.jsx     # Individual blog post
│   ├── Contact.jsx      # Contact form
│   ├── Home.jsx         # Landing page
│   ├── NotFound.jsx     # 404 error page
│   ├── TourDetail.jsx   # Tour details page
│   └── Tours.jsx        # Tour catalog
├── App.jsx              # Main app component with routing
├── index.css           # Global styles and Tailwind imports
└── main.jsx            # Application entry point
```

## 🎨 Key Components

### Admin Dashboard Features
- **Responsive Design** - Works perfectly on desktop and mobile devices
- **Real-time Statistics** - Live booking counts and revenue tracking
- **Advanced Filtering** - Search and filter across all data sets
- **Bulk Operations** - Manage multiple items simultaneously
- **Export Functionality** - Download data as CSV files
- **Rich Text Editing** - Full-featured content editor for blogs

### Security Features
- **Protected Routes** - Admin pages require authentication
- **Session Management** - Automatic logout after 8 hours
- **Input Validation** - Form validation and error handling

## 🌐 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deployment Options
This project can be deployed to:
- **Vercel** - Recommended for React applications
- **Netlify** - Great for static site hosting
- **GitHub Pages** - Free hosting for public repositories
- **AWS S3 + CloudFront** - Scalable cloud hosting

## 📸 Screenshots

### Public Website
- Modern landing page with hero section
- Tour catalog with filtering options
- Detailed tour pages with galleries
- Responsive blog system
- Contact form integration

### Admin Dashboard
- Clean and intuitive dashboard interface
- Comprehensive tour management
- Advanced booking system with analytics
- Rich text blog editor
- Media gallery management

## � Features Showcase

### Public Features
- **Homepage**: Hero section, featured tours, testimonials, and blog preview
- **Tours Page**: Complete tour catalog with search and filtering
- **Tour Details**: Individual tour pages with gallery, itinerary, and booking
- **Blog**: SEO-optimized blog posts with categories and tags
- **Contact**: EmailJS-powered contact form with validation

### Admin Features
- **Dashboard**: Statistics overview with quick action buttons
- **Tours**: CRUD operations with dual image upload system
- **Blog**: Rich text editor with SEO tools and publishing workflow
- **Bookings**: Advanced booking management with status tracking
- **Gallery**: Media library with upload and organization tools
- **Messages**: Customer inquiry management system
- **Settings**: System configuration and user preferences

## 🤝 Contributing

This is a portfolio project, but contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

Created as a portfolio project to demonstrate:
- Modern React development skills
- Component-based architecture
- State management and routing
- UI/UX design principles
- Admin dashboard development
- Responsive web design
- Integration with third-party services

## 🔮 Future Enhancements

- **Payment Integration** - Stripe or PayPal for online bookings
- **Real-time Chat** - Customer support integration
- **Mobile App** - React Native version
- **API Integration** - Backend with database
- **Multi-language Support** - Internationalization
- **Advanced Analytics** - Charts and reporting
- **Email Automation** - Booking confirmations and reminders
- **Calendar Integration** - Tour scheduling and availability

---

**SafariVista Adventures** - Experience the wild side of Africa! 🌍
