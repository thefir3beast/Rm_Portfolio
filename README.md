# Rohit Menon - Portfolio Website

A modern, professional portfolio website showcasing the work and achievements of Rohit Menon, an ML Engineer specializing in production LLM systems and computer vision.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive across all devices (mobile, tablet, desktop)
- **Smooth Scrolling**: Seamless navigation between sections
- **Interactive**: Hover effects, typing animations, and particle backgrounds
- **Performance**: Optimized with Next.js Image component and lazy loading
- **SEO**: Comprehensive meta tags and Open Graph support
- **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Typewriter**: React Simple Typewriter
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
portfolio-v2/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── Navigation.tsx      # Fixed navigation bar
│   ├── Hero.tsx            # Landing section with typing animation
│   ├── About.tsx           # About section with skills
│   ├── Experience.tsx      # Work experience timeline
│   ├── Projects.tsx        # Featured projects grid
│   ├── Research.tsx        # Publications and education
│   ├── Contact.tsx         # Contact form and methods
│   └── Footer.tsx          # Footer with social links
├── public/
│   └── resume.pdf          # Resume PDF (placeholder)
└── README.md
```

## 🎨 Design System

### Colors
- **Primary Blue**: #0066FF
- **Secondary Cyan**: #00D9FF
- **Dark Background**: #0A0E27
- **Dark Gray**: #1A1D2E

### Typography
- **Headings**: Outfit (Google Fonts)
- **Body**: Inter (Google Fonts)
- **Code**: JetBrains Mono (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-v2
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📋 Setup Checklist

### Required Assets

Before deploying, you'll need to add:

1. **Resume PDF**: Replace `public/resume.pdf` with your actual resume
2. **Profile Photo**: Add profile photo to the About section
3. **Project Images**: Add screenshots/images for projects in `public/projects/`
   - recvue.jpg
   - unicorn.jpg
   - eagleye.jpg
   - schicatt.jpg
   - nl2sql.jpg

### Content Updates

1. **Update Contact Info**:
   - Email: Update in Contact.tsx and Navigation.tsx
   - LinkedIn: Update profile URL
   - GitHub: Update username and URLs
   - Status: Update if needed

2. **Form Integration**:
   - Set up Formspree account at https://formspree.io/
   - Add form action to Contact.tsx component
   - Or integrate with your preferred form service

3. **Social Links**:
   - Update all social media links in Footer.tsx
   - Add Twitter/X if you have one

4. **Deployment**:
   - Update site URL in `app/layout.tsx` metadata
   - Configure custom domain if applicable

## 🎯 Customization

### Updating Content

All content is in the respective component files:
- `components/Hero.tsx` - Landing section text
- `components/About.tsx` - About section content
- `components/Experience.tsx` - Work experience
- `components/Projects.tsx` - Projects list
- `components/Research.tsx` - Publications
- `components/Contact.tsx` - Contact information

### Changing Colors

Colors are defined in:
1. `app/globals.css` - CSS variables
2. `tailwind.config.ts` - Tailwind color extensions

Update both files for consistent theming.

### Adding Sections

To add new sections:
1. Create component in `components/`
2. Import and add to `app/page.tsx`
3. Update navigation in `components/Navigation.tsx`

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

Or use CLI:
```bash
npm install -g vercel
vercel
```

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Digital Ocean

## 📊 Performance Optimization

- Images optimized with Next.js Image component
- Lazy loading for below-fold content
- Code splitting automatic with Next.js
- Font optimization with next/font
- Target: Lighthouse score >90

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Visible focus indicators
- Color contrast compliance (WCAG AA)
- Alt text for images

## 📝 License

This project is open source and available for personal use.

## 🤝 Credits

- Design inspired by modern tech portfolios
- Built with Next.js and Tailwind CSS
- Icons from Lucide React
- Animations with Framer Motion

## 📧 Contact

Rohit Menon
- Email: rohitmenon99@gmail.com
- LinkedIn: [linkedin.com/in/rohitmenon7](https://linkedin.com/in/rohitmenon7)
- Location: Bay Area, California

---

Built with ❤️ using Next.js, React, and Tailwind CSS
