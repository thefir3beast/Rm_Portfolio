# Portfolio Setup Instructions

## Quick Start

1. **Install dependencies** (if not already done):
```bash
npm install
```

2. **Run development server**:
```bash
npm run dev
```

3. **Open browser**:
Go to http://localhost:3000

## Before Deployment Checklist

### Required Assets to Add

1. **Resume PDF**
   - Path: `public/resume.pdf`
   - Replace the placeholder with your actual resume
   - Ensure it's named exactly `resume.pdf`

2. **Project Images**
   - Create folder: `public/projects/`
   - Add images:
     - `recvue.jpg` - RecVue AI Assistant project
     - `unicorn.jpg` - Unicorn research project
     - `eagleye.jpg` - Eagle Eye Networks project
     - `schicatt.jpg` - ScHiCAtt research project
     - `nl2sql.jpg` - NL to SQL project

3. **Profile Photo** (Optional but recommended)
   - Add to About section in `components/About.tsx`
   - Replace placeholder image

### Required Content Updates

1. **Update GitHub Username**
   - File: `components/Contact.tsx` (line ~125)
   - File: `components/Footer.tsx` (line ~50)
   - Replace `yourusername` with actual GitHub username

2. **Social Media Links**
   - Update LinkedIn URL if needed
   - Add Twitter/X if you have one
   - All in `components/Footer.tsx` and `components/Contact.tsx`

3. **Site URL**
   - File: `app/layout.tsx` (line 38)
   - Replace `https://yoursite.com` with your actual domain

4. **Contact Form Integration**
   - Option 1: Use Formspree (https://formspree.io/)
     - Sign up for free account
     - Add form action to `components/Contact.tsx`
   - Option 2: Use another form service
   - Option 3: Set up custom backend API

### Optional Customizations

1. **Change Color Scheme**
   - Primary colors in `app/globals.css` (lines 8-11)
   - Tailwind config in `tailwind.config.ts`

2. **Update Typewriter Phrases**
   - File: `components/Hero.tsx` (line 9)
   - Modify the `words` array

3. **Add More Projects**
   - File: `components/Projects.tsx`
   - Add to the `projects` array

4. **Update Experience Dates**
   - File: `components/Experience.tsx`
   - Modify dates as needed

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

Or use CLI:
```bash
npm install -g vercel
vercel
```

### Environment Variables

If using environment variables (API keys, etc.):
1. Add to `.env.local` for local development
2. Add to Vercel project settings for production

## Testing

### Before Going Live

- [ ] Test all navigation links
- [ ] Test contact form
- [ ] Test resume download
- [ ] Check mobile responsiveness
- [ ] Test on different browsers
- [ ] Verify all images load
- [ ] Check loading performance
- [ ] Test accessibility (keyboard navigation)

### Performance Checklist

- [ ] Images optimized and compressed
- [ ] No console errors
- [ ] Fast page load (< 3s)
- [ ] Mobile-friendly
- [ ] SEO meta tags complete

## Common Issues

### Build Errors
- Run `npm run build` to check for errors
- Fix any TypeScript or lint errors
- Ensure all dependencies are installed

### Images Not Loading
- Check image paths in components
- Ensure images exist in `public/` folder
- Use Next.js Image component for optimization

### Styling Issues
- Run `npm run dev` to see changes
- Check Tailwind classes are correct
- Verify `tailwind.config.ts` is set up

## Support

For issues or questions:
- Check README.md for more details
- Review Next.js documentation
- Check Tailwind CSS documentation

---

Good luck with your portfolio! 🚀

