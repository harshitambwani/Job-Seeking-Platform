# 🚀 JobHunt MERN App Deployment Guide

## 📋 Prerequisites
- GitHub account
- MongoDB Atlas account (free)
- Cloudinary account (free)
- Vercel/Netlify account (free)

## 🗄️ Step 1: Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for free account
   - Create a new cluster (free tier)

2. **Configure Database**
   - Create a database user with password
   - Get your connection string
   - Add your IP to whitelist (or 0.0.0.0/0 for all IPs)

3. **Connection String Format**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/jobhunt?retryWrites=true&w=majority
   ```

## ☁️ Step 2: Cloudinary Setup

1. **Create Cloudinary Account**
   - Go to [Cloudinary](https://cloudinary.com/)
   - Sign up for free account

2. **Get Credentials**
   - Cloud Name
   - API Key
   - API Secret

## 🔧 Step 3: Backend Deployment

### Option A: Render (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Deploy on Render**
   - Go to [Render](https://render.com/)
   - Connect your GitHub repo
   - Create new Web Service
   - Select your backend folder
   - Set environment variables:
     ```
     MONGODB_URI=your_mongodb_atlas_connection_string
     JWT_SECRET_KEY=your_secure_jwt_secret
     CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
     CLOUDINARY_API_KEY=your_cloudinary_api_key
     CLOUDINARY_API_SECRET=your_cloudinary_api_secret
     NODE_ENV=production
     FRONTEND_URL=https://your-frontend-url.vercel.app
     ```

### Option B: Railway

1. **Deploy on Railway**
   - Go to [Railway](https://railway.app/)
   - Connect GitHub repo
   - Add environment variables (same as above)

## 🎨 Step 4: Frontend Deployment

### Option A: Vercel (Recommended)

1. **Update API URLs**
   - In your frontend code, replace all `http://localhost:4000` with your backend URL
   - Example: `https://your-backend.onrender.com`

2. **Deploy on Vercel**
   - Go to [Vercel](https://vercel.com/)
   - Import your GitHub repo
   - Select frontend folder
   - Deploy

### Option B: Netlify

1. **Deploy on Netlify**
   - Go to [Netlify](https://netlify.com/)
   - Import GitHub repo
   - Set build command: `npm run build`
   - Set publish directory: `dist`

## 🔄 Step 5: Update Frontend API URLs

Before deploying frontend, update all API calls:

```javascript
// Replace all instances of:
"http://localhost:4000/api/v1/"

// With your backend URL:
"https://your-backend.onrender.com/api/v1/"
```

## 🌐 Step 6: CORS Configuration

Update your backend CORS settings in `app.js`:

```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || "https://your-frontend-url.vercel.app",
  credentials: true
}));
```

## 🔐 Step 7: Environment Variables

### Backend (.env file)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jobhunt
JWT_SECRET_KEY=your_super_secure_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
NODE_ENV=production
FRONTEND_URL=https://your-frontend-url.vercel.app
```

## 📱 Step 8: Test Your Deployment

1. **Test Backend**
   - Visit your backend URL
   - Should see server running message

2. **Test Frontend**
   - Visit your frontend URL
   - Test registration, login, job posting

3. **Test File Upload**
   - Try uploading a resume
   - Check if Cloudinary integration works

## 🚨 Common Issues & Solutions

### CORS Errors
- Ensure FRONTEND_URL is set correctly
- Check CORS configuration in backend

### Database Connection Issues
- Verify MongoDB Atlas connection string
- Check IP whitelist settings

### File Upload Issues
- Verify Cloudinary credentials
- Check file size limits

### Build Errors
- Ensure all dependencies are in package.json
- Check Node.js version compatibility

## 🔗 Final URLs

After deployment, you'll have:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.onrender.com`

## 📞 Support

If you encounter issues:
1. Check deployment logs
2. Verify environment variables
3. Test locally first
4. Check service status pages

## 🎉 Congratulations!

Your JobHunt app is now live and accessible to users worldwide! 