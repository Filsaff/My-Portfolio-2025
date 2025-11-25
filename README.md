# M. Filsaf Aelang Abilt - Portfolio Website

A modern, professional portfolio website built with Next.js, React, TypeScript, and Tailwind CSS featuring smooth animations, email contact form, and comprehensive project showcase.

## Features

- **Responsive Design**: Mobile-first approach with smooth responsiveness
- **Smooth Animations**: Custom animations for an engaging experience
- **Dark/Light Mode**: Theme support with semantic design tokens
- **Contact Form**: Email functionality with form validation
- **Project Showcase**: Gallery with links to GitHub and PlayStore
- **Achievements**: Gallery for awards, certifications, and recognition
- **Professional Navigation**: Sticky navigation with smooth scrolling
- **SEO Optimized**: Meta tags and semantic HTML

## Tech Stack

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Email**: Resend/Nodemailer (configurable)
- **Animation**: CSS + React transitions

## Getting Started

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourname/portfolio
cd portfolio
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables (see Configuration section)

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Configuration

### Email Setup

The portfolio includes a contact form that needs to be configured with an email service. Choose one:

#### Option 1: Using Resend (Recommended)

1. Sign up at [Resend.com](https://resend.com)
2. Get your API key
3. Install Resend:
\`\`\`bash
npm install resend
\`\`\`
4. Add to `.env.local`:
\`\`\`
RESEND_API_KEY=your_api_key_here
\`\`\`
5. Uncomment the Resend code in `app/api/send-email/route.ts`

#### Option 2: Using Nodemailer

1. Install Nodemailer:
\`\`\`bash
npm install nodemailer
\`\`\`
2. Add to `.env.local`:
\`\`\`
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
\`\`\`
3. Uncomment the Nodemailer code in `app/api/send-email/route.ts`

#### Option 3: Using SendGrid

1. Sign up at [SendGrid](https://sendgrid.com)
2. Get your API key
3. Add to `.env.local`:
\`\`\`
SENDGRID_API_KEY=your_api_key_here
\`\`\`

### Customization

1. **Update Profile Info**:
   - `components/sections/hero-section.tsx` - Update intro text
   - `components/footer.tsx` - Update social links
   - `components/sections/about-section.tsx` - Update experience

2. **Add Education**:
   - Edit `components/sections/education-section.tsx` - `educationData` array

3. **Add Skills**:
   - Edit `components/sections/skills-section.tsx` - `skillsData` array

4. **Add Achievements**:
   - Edit `components/sections/achievements-section.tsx` - `achievementsData` array
   - Replace placeholder images with your actual achievement photos

5. **Add Projects**:
   - Edit `components/sections/projects-section.tsx` - `projectsData` array
   - Update GitHub links, live URLs, and PlayStore links

6. **Change Colors**:
   - Edit `app/globals.css` - Modify CSS variables in `:root` and `.dark` sections

## Project Structure

\`\`\`
portfolio/
├── app/
│   ├── api/
│   │   └── send-email/
│   │       └── route.ts          # Email API endpoint
│   ├── page.tsx                   # Main page
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
├── components/
│   ├── navigation.tsx             # Navigation bar
│   ├── footer.tsx                 # Footer
│   ├── scroll-to-top.tsx          # Scroll to top button
│   ├── cursor-glow.tsx            # Cursor glow effect
│   ├── sections/
│   │   ├── hero-section.tsx       # Hero section
│   │   ├── about-section.tsx      # About section
│   │   ├── education-section.tsx  # Education timeline
│   │   ├── skills-section.tsx     # Skills showcase
│   │   ├── achievements-section.tsx # Achievements gallery
│   │   ├── projects-section.tsx   # Projects showcase
│   │   └── contact-section.tsx    # Contact form
│   └── ui/                        # Shadcn UI components
├── public/                        # Static assets
└── lib/
    └── utils.ts                   # Utility functions
\`\`\`

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [Vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Add environment variables
6. Click "Deploy"

### Deploy to Other Platforms

The portfolio can be deployed to any platform that supports Next.js:
- Netlify
- GitHub Pages
- AWS Amplify
- Railway
- Render

## Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting for lazy loading
- CSS-in-JS for critical styles
- Font optimization with next/font
- Intersection Observer for lazy animations
- Semantic design tokens for efficient styling

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on GitHub or contact directly through the contact form on the website.

---

Built with ❤️ by M. Filsaf Aelang Abilt
