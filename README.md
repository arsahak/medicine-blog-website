# MedEx - Medicine Information Website

A comprehensive medicine information and pharmaceutical news website inspired by MedEx.com.bd, built with Next.js 15, React 19, and Tailwind CSS.

## Features

### 🏥 **Medicine Database**

- Complete medicine information with brand names, generics, and manufacturers
- Detailed medicine cards with pricing, dosage forms, and indications
- Interactive medicine detail modals
- Search and filter functionality

### 📰 **News & Articles**

- Latest pharmaceutical news and articles
- Featured news section
- Bengali language support for local content
- Categorized news by topics

### 💼 **Pharma Jobs**

- Job listings from pharmaceutical companies
- Detailed job descriptions with requirements
- Deadline tracking and application buttons
- Company information and locations

### 🎥 **Featured Videos**

- Educational pharmaceutical videos
- Video thumbnails with play buttons
- View counts and upload dates

### 📅 **International Health Days**

- Calendar of important health awareness days
- Descriptions and significance of each day
- Organized by months

### 💬 **User Feedback System**

- Comprehensive feedback form
- Professional and specialty selection
- Organization information collection
- Form validation and submission

## Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Heroicons (SVG)
- **Fonts**: Geist Sans & Geist Mono
- **Development**: ESLint, TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd main-website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
main-website/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── component/             # React components
│   ├── layout/           # Layout components
│   │   ├── Navbar.tsx    # Navigation bar
│   │   └── Footer.tsx    # Footer with feedback form
│   ├── home/             # Home page components
│   │   ├── AnnouncementBanner.tsx
│   │   ├── HeroSection.tsx
│   │   ├── SearchFilter.tsx
│   │   ├── MedicineCard.tsx
│   │   ├── MedicineModal.tsx
│   │   ├── NewsSection.tsx
│   │   ├── JobsSection.tsx
│   │   ├── VideosSection.tsx
│   │   └── HealthDaysSection.tsx
│   └── common/           # Shared components
│       └── LoadingSpinner.tsx
├── data/                 # Demo data
│   └── demo-data.json    # Sample data for all sections
└── public/               # Static assets
```

## Demo Data

The website currently uses demo JSON data located in `data/demo-data.json`. This includes:

- **Medicines**: 5 sample medicines with complete information
- **News**: 4 news articles (mix of featured and regular)
- **Jobs**: 4 pharmaceutical job listings
- **Videos**: 2 featured videos
- **Health Days**: 8 international health awareness days
- **Categories**: Medicine, indication, and drug class categories

## API Integration Ready

The website is structured to easily integrate with APIs:

1. **Data Structure**: All components expect standardized data structures
2. **Loading States**: LoadingSpinner component ready for async operations
3. **Error Handling**: Components can be extended with error boundaries
4. **State Management**: Ready for Redux, Zustand, or Context API integration

### Example API Integration

Replace the demo data import in `app/page.tsx`:

```typescript
// Instead of: import demoData from '../data/demo-data.json';

// Use API calls:
const fetchMedicines = async () => {
  const response = await fetch("/api/medicines");
  return response.json();
};
```

## Features in Detail

### 🔍 **Search & Filter**

- Real-time search across medicines
- Filter by brand, generic, or indication
- Dropdown filter selection
- Responsive design

### 💊 **Medicine Cards**

- Complete medicine information display
- Interactive "View Details" button
- Modal popup with detailed information
- Add to cart functionality (ready for integration)

### 📱 **Responsive Design**

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Accessible design patterns

### 🎨 **Modern UI/UX**

- Clean, professional design
- Consistent color scheme
- Smooth animations and transitions
- Intuitive navigation

## Customization

### Colors

The website uses a blue color scheme. To customize:

1. Update Tailwind config or CSS variables
2. Modify component color classes
3. Update the MedEx brand colors

### Content

- Update `data/demo-data.json` for sample content
- Modify component text and labels
- Add your own branding and copy

### Styling

- All styling uses Tailwind CSS classes
- Custom CSS in `app/globals.css`
- Component-specific styles inline

## Future Enhancements

### Planned Features

- [ ] User authentication system
- [ ] Medicine comparison tool
- [ ] Price tracking and alerts
- [ ] Pharmacy locator
- [ ] Medicine interaction checker
- [ ] Mobile app integration
- [ ] Multi-language support
- [ ] Admin dashboard
- [ ] Analytics integration

### API Endpoints Needed

- `/api/medicines` - Medicine CRUD operations
- `/api/news` - News article management
- `/api/jobs` - Job posting management
- `/api/feedback` - User feedback submission
- `/api/search` - Search functionality
- `/api/pharmacies` - Pharmacy locations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact:

- Email: info@medex.com.bd
- Website: https://medex.com.bd

---

**Built with ❤️ for the healthcare community in Bangladesh**
