# Ayush Gupta — Portfolio Website

A premium, modern personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React.js** + **TypeScript**
- **Vite** — fast build tooling
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — animations & transitions
- **EmailJS** — contact form email delivery
- **React Icons** — icon library
- **GitHub API** — live profile integration

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Configuration

1. Copy `.env.example` to `.env` and add your EmailJS credentials:
   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

2. Update `src/config/site.ts` with your personal details:
   - Email, phone, location
   - Social media links
   - GitHub username

3. Add your resume PDF to `public/resume.pdf`

4. Replace placeholder project URLs, certificate links, and images with your own

## Features

- Dark/Light mode toggle
- Glassmorphism navigation with scroll spy
- Animated hero with typing effect
- Skills with proficiency bars & category tabs
- Project cards with tilt effect & filters
- Internship timeline
- Certification gallery with modal viewer
- GitHub API integration
- Testimonial carousel
- Blog section
- EmailJS contact form with validation
- Particle background & cursor glow
- Scroll to top button
- Loading screen
- SEO & Open Graph meta tags
- PWA support
- Fully responsive design

## Project Structure

```
src/
├── components/
│   ├── effects/       # Particle, gradient, cursor effects
│   ├── layout/        # Navbar, Footer, utilities
│   ├── sections/      # Page sections
│   └── ui/            # Reusable UI components
├── config/            # Site configuration
├── context/           # Theme context
├── data/              # Static content data
├── hooks/             # Custom React hooks
└── utils/             # Helper functions
```

## License

© 2026 Ayush Gupta. All Rights Reserved.
