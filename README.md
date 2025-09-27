# Hiry AI - Smart Job Search Platform

A comprehensive AI-powered job search and recruitment platform built with React, TypeScript, and Tailwind CSS. Features intelligent job matching, skill assessments, resume distribution, and professional networking.

## 🚀 Features

### For Job Seekers
- **AI-Powered Job Matching**: Intelligent job recommendations based on skills and preferences
- **Smart Push Technology**: Automated resume distribution to targeted recruiters
- **Skill Assessments**: Comprehensive skill testing with AI-powered analysis
- **Learning Platform**: Structured learning paths and coding challenges
- **Professional Networking**: Connect with industry professionals and companies
- **Application Tracking**: Monitor job applications and interview progress

### For Employers
- **Smart Screen**: AI-powered candidate skill assessments
- **Resume Search**: Advanced candidate search with AI matching
- **Job Posting Management**: Create and manage job postings
- **Recruitment Analytics**: Detailed hiring insights and performance metrics
- **Candidate Pipeline**: Track candidates through the hiring process

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Routing**: React Router DOM
- **Charts**: Custom D3-based chart components
- **Code Editor**: Monaco Editor (VS Code editor)
- **Maps**: React Simple Maps with TopoJSON
- **Icons**: Lucide React
- **Notifications**: React Hot Toast, SweetAlert2
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hiry-ai-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Demo Accounts

The application includes pre-configured demo accounts for testing:

**Job Seeker Account:**
- Email: `demo@jobseeker.com`
- Password: `demo123`
- Profile: Sarah Johnson (Senior Product Designer)

**Employer Account:**
- Email: `demo@employer.com`
- Password: `demo123`
- Profile: TechCorp Solutions (Technology Company)

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from project root**
   ```bash
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy: `Y`
   - Which scope: Select your account
   - Link to existing project: `N` (for new deployment)
   - Project name: `hiry-ai-platform` (or your preferred name)
   - Directory: `./` (current directory)
   - Override settings: `N`

5. **Production deployment**
   ```bash
   vercel --prod
   ```

### Alternative: Vercel GitHub Integration

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure build settings:
     - Framework Preset: `Vite`
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

3. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your app

### Environment Variables (if needed)

For production deployments, you may need to set environment variables:

```bash
# Vercel CLI
vercel env add VITE_API_URL production

# Or in Vercel dashboard
# Go to Project Settings > Environment Variables
```

### Build Configuration

The project includes optimized build settings in `vite.config.ts`:

```typescript
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

## 📁 Project Structure

```
src/
├── components/
│   ├── common/           # Shared components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── LoginPage.tsx
│   │   ├── SignupPage.tsx
│   │   ├── NetworkPage.tsx
│   │   ├── MessagesPage.tsx
│   │   └── ProfilePage.tsx
│   ├── jobseeker/        # Job seeker specific components
│   │   ├── Dashboard.tsx
│   │   ├── JobsApplicationsPage.tsx
│   │   ├── SkillsPage.tsx
│   │   ├── LearnPage.tsx
│   │   └── SmartPushPage.tsx
│   ├── employer/         # Employer specific components
│   │   ├── Dashboard.tsx
│   │   ├── ResumeSearchPage.tsx
│   │   ├── SmartScreenPage.tsx
│   │   └── PostJobPage.tsx
│   ├── charts/           # Chart components
│   ├── filters/          # Filter components
│   ├── map/              # Map components
│   ├── screening/        # Assessment components
│   ├── compose/          # Message composition
│   ├── review/           # Review components
│   └── run/              # Campaign running components
├── contexts/             # React contexts
├── lib/                  # API and utilities
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
└── styles/               # CSS files
```

## 🎨 Design System

The application uses a comprehensive design system with:

- **Color Palette**: Primary brand colors with semantic color ramps
- **Typography**: DM Sans font family with consistent sizing
- **Spacing**: 8px grid system for consistent layouts
- **Components**: Reusable UI components with hover states and animations
- **Icons**: Lucide React icon library
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### Key Design Classes

```css
/* Hero System */
.hero, .hero-card          /* Main hero containers */
.hero__title               /* Hero headings */
.hero__text                /* Hero descriptions */
.hero__actions             /* Action button containers */
.hero__stats               /* Statistics display */

/* Button System */
.btn-primary               /* Primary action buttons */
.btn-secondary             /* Secondary buttons */
.btn-ghost                 /* Minimal buttons */

/* Card System */
.card                      /* Basic cards */
.card-elevated             /* Cards with enhanced shadows */
.card-interactive          /* Clickable cards */

/* Form System */
.form-input                /* Text inputs */
.form-select               /* Select dropdowns */
.form-textarea             /* Text areas */
```

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint

# Type Checking
npx tsc --noEmit         # Check TypeScript types
```

### Code Quality

- **ESLint**: Configured with React and TypeScript rules
- **TypeScript**: Strict mode enabled with path mapping
- **Prettier**: Code formatting (configure as needed)

### Adding New Features

1. **Components**: Place in appropriate folder (common/, jobseeker/, employer/)
2. **Types**: Add to `src/types/` directory
3. **API**: Add functions to `src/lib/` directory
4. **Styles**: Use Tailwind classes or add to `src/index.css`

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Mobile Support

Fully responsive design optimized for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🔒 Security

- **Authentication**: Local storage based auth system
- **Data Validation**: Client-side form validation
- **XSS Protection**: React's built-in XSS protection
- **HTTPS**: Enforced in production deployments

## 🚀 Performance

- **Code Splitting**: Automatic with Vite
- **Tree Shaking**: Dead code elimination
- **Asset Optimization**: Image and font optimization
- **Caching**: Browser caching for static assets

## 📊 Analytics & Monitoring

The platform includes comprehensive analytics:
- User engagement tracking
- Application success rates
- Skill assessment performance
- Recruitment pipeline metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: support@hiry.ai
- Documentation: [docs.hiry.ai](https://docs.hiry.ai)
- Issues: GitHub Issues tab

## 🔄 Version History

- **v1.0.0** - Initial release with core features
- **v1.1.0** - Added Smart Push technology
- **v1.2.0** - Enhanced skill assessments with AI analysis
- **v1.3.0** - Improved mobile responsiveness and performance

---

Built with ❤️ by the Hiry AI team