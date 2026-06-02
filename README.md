# The Language Mentors Website

> Premium educational consulting and test preparation institute website built with Next.js 15, featuring a complete JSON-driven content management system.

![The Language Mentors](https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=400&fit=crop)

## 🎯 Overview

A production-ready, fully responsive website for "The Language Mentors" - an educational consulting and test preparation institute. The website features:

- ✅ **JSON-Driven Content**: All content managed through a single JSON file
- 🎨 **Dark Mode**: System-aware theme switching with manual toggle
- 📱 **Fully Responsive**: Mobile-first design with Tailwind CSS
- ⚡ **High Performance**: Optimized for speed and SEO
- 🌐 **Google Reviews**: Integration-ready (disabled by default)
- 💬 **WhatsApp Integration**: Floating chat button
- 🎭 **Smooth Animations**: Framer Motion for elegant transitions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui components
- **Theme**: next-themes (dark mode support)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: JavaScript (JSX)

## 📁 Project Structure

```
/app
├── app/
│   ├── layout.js          # Root layout with metadata & providers
│   ├── page.js            # Main homepage
│   ├── globals.css        # Global styles & Tailwind config
│   └── providers.jsx      # Theme provider wrapper
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── WhatsAppButton.jsx
│   │   ├── GoogleReviews.jsx
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── CoursesSection.jsx
│   │   │   ├── ServicesSection.jsx
│   │   │   ├── FacultySection.jsx
│   │   │   ├── TestimonialsSection.jsx
│   │   │   ├── FAQSection.jsx
│   │   │   ├── ContactSection.jsx
│   │   │   └── StatsSection.jsx
│   │   └── ui/
│   │       └── theme-toggle.jsx
│   ├── data/
│   │   └── site-content.json   # ⭐ ALL WEBSITE CONTENT HERE
│   └── lib/
│       ├── content.js          # Content loader utilities
│       └── googleReviews.js    # Google Reviews API integration
├── components/ui/        # shadcn/ui components
└── package.json
```

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install
# or
yarn install

# Run development server
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📝 Content Management Guide

### ⭐ IMPORTANT: Editing Website Content

**ALL website content is located in a single file:**

```
/src/data/site-content.json
```

This is the ONLY file you need to edit to update:
- Hero section text and CTAs
- About section information
- Courses list and details
- Services offered
- Faculty members
- Testimonials
- FAQ items
- Contact information
- Footer content
- Social media links

### Example: Updating Hero Text

```json
{
  "hero": {
    "title": "Your New Title Here",
    "subtitle": "Your new subtitle",
    "ctaPrimary": "New Button Text",
    "ctaSecondary": "Another Button"
  }
}
```

### Example: Adding a New Course

```json
{
  "courses": [
    {
      "id": "new-course",
      "title": "New Course Name",
      "description": "Course description here",
      "duration": "4 weeks",
      "level": "Beginner",
      "format": "Online",
      "features": [
        "Feature 1",
        "Feature 2"
      ],
      "icon": "book-open"
    }
  ]
}
```

### Example: Updating Contact Information

```json
{
  "contact": {
    "email": "your@email.com",
    "phone": "+91 12345 67890",
    "whatsapp": "+911234567890",
    "address": "Your address here"
  }
}
```

### Example: Adding Faculty Members

```json
{
  "faculty": [
    {
      "name": "John Doe",
      "role": "Senior Trainer",
      "image": "https://your-image-url.com/photo.jpg",
      "bio": "Brief biography",
      "expertise": ["IELTS", "TOEFL"],
      "qualifications": "PhD in Education"
    }
  ]
}
```

## 🎨 Dark Mode

### Features
- ✅ Automatic system theme detection
- 🔘 Manual toggle button in navbar
- 💾 Persistent user preference (localStorage)
- 🎨 Smooth transitions between themes

### Usage
Click the sun/moon icon in the navigation bar to toggle between light and dark modes.

## 👍 Google Reviews Integration

### Current Status
🔴 **Disabled by default** - Currently showing mock reviews

### How to Enable Real Google Reviews

#### Step 1: Get Google Places API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Places API**
4. Go to "Credentials" and create an **API Key**
5. Restrict the key to "Places API" for security

#### Step 2: Find Your Place ID

1. Visit [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder)
2. Search for your business
3. Copy the Place ID

#### Step 3: Configure Environment Variables

Create a file `.env.local` in the root directory:

```bash
# Google Reviews Configuration
NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=your_api_key_here
NEXT_PUBLIC_GOOGLE_PLACE_ID=your_place_id_here
NEXT_PUBLIC_GOOGLE_REVIEWS_ENABLED=true
```

#### Step 4: Restart Development Server

```bash
npm run dev
```

✅ Real Google reviews will now be displayed!

### Fallback Behavior

The Google Reviews component is designed to:
- Use **mock data** when API is disabled (default)
- **Never crash** if API fails
- Show a notice when displaying sample reviews
- Automatically fall back to mock data on API errors

## 💬 WhatsApp Integration

### Features
- Floating button (bottom-right corner)
- Animated entrance
- Mobile-optimized
- Pre-filled message

### Configuration

Edit the WhatsApp number in `/src/data/site-content.json`:

```json
{
  "contact": {
    "whatsapp": "+919876543210"
  }
}
```

Format: Include country code without spaces or special characters.

## 📦 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import repository in Vercel
3. Configure environment variables (if using Google Reviews)
4. Deploy!

### Deploy to Netlify

```bash
# Build command
npm run build

# Publish directory
out/
```

### Deploy to Other Platforms

The website is a standard Next.js application and can be deployed to any platform that supports Node.js:

- AWS Amplify
- Digital Ocean
- Railway
- Render

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting (if configured)
npm run lint
```

## 🎭 Features Overview

### ✅ Completed Features

- [x] Responsive design (mobile, tablet, desktop)
- [x] Dark mode with system detection
- [x] JSON-driven content system
- [x] Hero section with animations
- [x] Statistics section
- [x] About section with mission/vision
- [x] Courses grid with details
- [x] Services section
- [x] Faculty showcase
- [x] Testimonials carousel
- [x] FAQ accordion
- [x] Contact form (frontend only)
- [x] Google Reviews integration (configurable)
- [x] WhatsApp floating button
- [x] SEO optimization
- [x] Structured data (JSON-LD)
- [x] Smooth scrolling
- [x] Framer Motion animations
- [x] Social media links

### 💡 Future Enhancements (Optional)

- [ ] Contact form backend integration
- [ ] Newsletter subscription backend
- [ ] Blog section
- [ ] Multi-language support
- [ ] Student portal login
- [ ] Online payment integration
- [ ] Live chat support
- [ ] Course booking system

## 👨‍💻 Development Notes

### Component Architecture

All components are:
- **Prop-driven**: No hardcoded content
- **Reusable**: Can be used in other projects
- **Well-documented**: JSDoc comments included
- **Accessible**: ARIA labels where needed

### Styling Approach

- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Pre-built accessible components
- **CSS Variables**: Theme customization via HSL colors
- **Dark Mode**: CSS class-based switching

### Performance Optimizations

- Next.js App Router for optimal performance
- Image optimization via Next.js Image component
- Code splitting by default
- Lazy loading for sections
- Minimal JavaScript bundle

## 🐛 Troubleshooting

### Issue: Content not updating

**Solution**: Clear Next.js cache and rebuild

```bash
rm -rf .next
npm run dev
```

### Issue: Dark mode not working

**Solution**: Check if ThemeProvider is properly set up in `app/layout.js`

### Issue: Google Reviews not showing

**Solution**: 
1. Check `.env.local` file exists and has correct values
2. Verify `NEXT_PUBLIC_GOOGLE_REVIEWS_ENABLED=true`
3. Check browser console for API errors
4. Verify API key has Places API enabled

### Issue: WhatsApp button not working

**Solution**: Verify phone number format in `site-content.json` (e.g., `+919876543210`)

## 📝 License

This project is created for "The Language Mentors" educational institute.

## 🚀 Getting Help

For questions or issues:
1. Check this README first
2. Review `/src/data/site-content.json` structure
3. Check browser console for errors
4. Review component documentation (JSDoc comments)

---

**Built with ❤️ using Next.js 15, Tailwind CSS, and shadcn/ui**
