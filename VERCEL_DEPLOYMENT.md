# Deploying Your Job Portal to Vercel

## Prerequisites

1. A GitHub, GitLab, or Bitbucket account
2. Your project pushed to a repository
3. A Vercel account (sign up at [vercel.com](https://vercel.com))
4. Your MongoDB Atlas connection string

## Step-by-Step Deployment Guide

### 1. Prepare Your Project

- Ensure your project is working correctly locally
- Make sure all environment variables are properly set up in `.env.local`
- Commit all changes to your repository

### 2. Connect to Vercel

1. Log in to [Vercel](https://vercel.com)
2. Click on "New Project"
3. Import your repository from GitHub, GitLab, or Bitbucket
4. Select the repository containing your job portal

### 3. Configure Project Settings

1. Vercel will automatically detect Next.js
2. Configure the following settings:
   - **Framework Preset**: Next.js (should be auto-detected)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)

### 4. Set Up Environment Variables

Add the following environment variables in the Vercel dashboard:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

> **Important**: Never commit your actual environment variables to your repository. Use Vercel's environment variables feature to securely store them.

### 5. Deploy

1. Click "Deploy"
2. Wait for the build and deployment to complete
3. Once deployed, Vercel will provide you with a URL to access your application

### 6. Verify Deployment

1. Visit your deployment URL
2. Test the job listing functionality
3. Test the admin panel by logging in with your admin credentials
4. Verify that job expiration works correctly

### 7. Set Up a Custom Domain (Optional)

1. In your Vercel project dashboard, go to "Settings" > "Domains"
2. Add your custom domain
3. Follow the instructions to configure DNS settings

### 8. Set Up Continuous Deployment

Vercel automatically sets up continuous deployment. Any changes pushed to your main branch will trigger a new deployment.

## Troubleshooting

### MongoDB Connection Issues

- Ensure your MongoDB Atlas cluster is accessible from anywhere (Network Access settings)
- Verify that your connection string is correct
- Check if your MongoDB Atlas user has the correct permissions

### Build Failures

- Check the build logs in Vercel for specific errors
- Ensure all dependencies are correctly listed in `package.json`
- Verify that your Next.js configuration is compatible with Vercel

### Environment Variable Issues

- Double-check that all required environment variables are set in Vercel
- Ensure the variable names match exactly with what your application expects

## Optimizing Your Vercel Deployment

- Enable Vercel Analytics to monitor performance
- Set up Vercel Edge Functions for improved global performance
- Configure Vercel's Image Optimization for better image loading performance

For more detailed information, refer to the [Vercel Documentation](https://vercel.com/docs) and [Next.js Deployment Documentation](https://nextjs.org/docs/deployment).