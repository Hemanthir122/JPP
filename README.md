# JobPortal - Complete Job Posting Platform

A modern, full-stack job portal built with Next.js, MongoDB Atlas, and deployed on Vercel. Features automatic job expiration, responsive design, and comprehensive admin panel.

## 🚀 Features

- **Job Listings**: Browse jobs by category (Full-time, Internship, Walk-in, Referral)
- **Advanced Search**: Search by keywords, company, and location
- **Admin Panel**: Secure job posting and management system
- **Auto-Expiration**: Jobs automatically delete after 30 days
- **Responsive Design**: Optimized for all devices
- **SEO Optimized**: Proper meta tags and structured data
- **Modern UI**: Clean, professional design with animations

## 🛠️ Tech Stack

- **Frontend**: Next.js 13 (Pages Router), React 18, Tailwind CSS
- **Backend**: Next.js API Routes, MongoDB Atlas, Mongoose
- **Authentication**: NextAuth.js (Ready for implementation)
- **Forms**: React Hook Form + Zod validation
- **Deployment**: Vercel (optimized configuration)
- **Icons**: Lucide React
- **Dates**: date-fns

## 📁 Project Structure

```
├── components/           # Reusable UI components
│   ├── Header.js        # Navigation header
│   ├── Footer.js        # Site footer
│   ├── JobCard.js       # Job listing card
│   ├── JobForm.js       # Job posting form
│   └── SearchBar.js     # Job search component
├── lib/                 # Utility functions
│   └── dbConnect.js     # MongoDB connection
├── models/              # Database models
│   └── Job.js          # Job schema
├── pages/              # Next.js pages
│   ├── api/            # API routes
│   ├── jobs/[id].js    # Job detail pages
│   ├── admin.js        # Admin panel
│   ├── about.js        # About page
│   ├── contact.js      # Contact page
│   ├── privacy-policy.js
│   └── terms-and-conditions.js
└── styles/             # Global styles
```

## 🚀 Quick Start

1. **Clone and Install**
   ```bash
   git clone <your-repo-url>
   cd project
   npm install
   ```

2. **Environment Setup**
   Create `.env.local`:
   ```env
   MONGODB_URI=your_mongodb_atlas_connection_string
   NEXTAUTH_SECRET=your_secret_key
   NEXTAUTH_URL=http://localhost:3000
   ```

3. **MongoDB Atlas Setup**
   - Create a MongoDB Atlas account
   - Create a new cluster
   - Get your connection string
   - Add it to `.env.local`

4. **Run Development Server**
   ```bash
   npm run dev
   ```

5. **Visit Application**
   - Main site: http://localhost:3000
   - Admin panel: http://localhost:3000/admin

## 🌐 Deploying to Vercel

This project is configured for seamless deployment on Vercel. Follow these steps to deploy:

1. **Push your code to GitHub**
   - Create a new repository on GitHub
   - Push your code to the repository

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com) and sign up/login
   - Click "New Project" and import your GitHub repository
   - Vercel will automatically detect Next.js

3. **Configure Environment Variables**
   - In the Vercel dashboard, go to your project settings
   - Add the following environment variables:
     - `MONGODB_URI`: Your MongoDB connection string
     - `JWT_SECRET`: Secret key for JWT authentication
     - `ADMIN_EMAIL`: Admin email for login
     - `ADMIN_PASSWORD`: Admin password for login

4. **Deploy**
   - Click "Deploy" and wait for the build to complete
   - Your job portal will be live at your Vercel URL!

5. **Custom Domain (Optional)**
   - In the Vercel dashboard, go to "Domains"
   - Add and configure your custom domain

## 🎯 Key Features

### Job Management
- **Automatic Expiration**: Jobs auto-delete after 30 days using MongoDB TTL
- **CRUD Operations**: Full create, read, update, delete functionality
- **Validation**: Comprehensive form validation with Zod
- **Search & Filter**: Advanced search by keywords, location, and job type

### User Experience
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **SEO Optimized**: Proper meta tags, structured data, and sitemap ready
- **Performance**: Optimized images, lazy loading, and efficient queries
- **Accessibility**: WCAG compliant with proper ARIA labels

### Admin Panel
- **Secure Access**: Ready for authentication integration
- **Job Management**: Add, edit, delete, and view all jobs
- **Analytics Ready**: Built for future analytics integration

## 🚀 Deployment on Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard

3. **Environment Variables in Vercel**
   ```
   MONGODB_URI=your_mongodb_atlas_url
   NEXTAUTH_SECRET=your_secret
   NEXTAUTH_URL=https://your-app.vercel.app
   ```

4. **Deploy**
   - Vercel automatically deploys on git push
   - Your app will be live at `https://your-app.vercel.app`

## 📝 Usage Guide

### For Employers
1. Visit `/admin` to access the admin panel
2. Fill out the job posting form
3. Jobs are automatically published and expire in 30 days
4. Manage existing jobs through the admin interface

### For Job Seekers
1. Browse jobs on the homepage
2. Use search and filters to find relevant positions
3. Click on job cards to view full details
4. Apply directly through employer links

## 🔧 Customization

### Adding Authentication
The project is ready for NextAuth.js integration:
```javascript
// pages/api/auth/[...nextauth].js
import NextAuth from 'next-auth'
// Configure your providers
```

### Extending the Job Schema
```javascript
// models/Job.js
const JobSchema = new mongoose.Schema({
  // Add new fields
  skills: [String],
  experienceLevel: String,
  // ... existing fields
})
```

### Custom Styling
- Modify `tailwind.config.ts` for theme customization
- Update components in `/components` for UI changes
- Global styles in `app/globals.css`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For support and questions:
- Email: support@jobportal.com
- Documentation: [Link to docs]
- Issues: GitHub Issues tab

---

Built with ❤️ for the job seeking community