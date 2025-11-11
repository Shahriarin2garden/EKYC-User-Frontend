# EKYC User Frontend - Development Guide

## 🎯 Project Overview

This is a standalone React application for the user-facing KYC submission form. It features:

- Clean, modern UI with Tailwind CSS
- Real-time form validation
- AI-powered summary generation
- Responsive design for all devices

## 📦 Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Backend API
Edit `src/services/api.js` and update the API URL:
```javascript
const API_URL = 'http://localhost:5000/api';
```

### 3. Start Development Server
```bash
npm start
```

The app will run on `http://localhost:3000`

## 🏗️ Project Architecture

```
src/
├── pages/
│   └── KycForm.js       # Main KYC submission form
├── services/
│   └── api.js           # API configuration and endpoints
├── App.js               # Root component with navigation
├── index.js             # Application entry point
└── index.css            # Tailwind CSS imports
```

## 🎨 Styling

This project uses **Tailwind CSS** for styling with custom animations:

- `animate-fade-in` - Smooth fade-in effect
- `animate-slide-in` - Slide-in from bottom
- `animate-shake` - Shake effect for errors

## 🔌 API Integration

### Endpoint Used
- `POST /api/kyc/submit` - Submit KYC form data

### Request Format
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "address": "123 Main St",
  "nid": "NID-123456",
  "occupation": "Software Engineer"
}
```

### Response Format
```json
{
  "success": true,
  "message": "KYC submitted successfully",
  "summary": "AI-generated summary text..."
}
```

## 🧪 Form Validation

The form includes real-time validation for:

- **Name**: Minimum 2 characters (required)
- **Email**: Valid email format (required)
- **NID**: Minimum 5 characters if provided
- **Address**: Optional
- **Occupation**: Optional

## 🚀 Building for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` directory.

## 📝 Code Structure

### KycForm Component
- State management for form data
- Real-time validation
- API integration
- Loading states
- Success/error messaging

### API Service
- Axios-based HTTP client
- Centralized API configuration
- Easy endpoint management

## 🎯 Features Demonstrated

1. **Modern React Patterns**
   - Functional components
   - React Hooks (useState)
   - Event handling

2. **Form Management**
   - Controlled components
   - Real-time validation
   - Error handling

3. **User Experience**
   - Loading states
   - Success/error feedback
   - Smooth animations
   - Auto-clear messages

4. **Responsive Design**
   - Mobile-first approach
   - Tailwind's responsive utilities
   - Flexible grid layouts

## 🔧 Customization

### Change Colors
Edit `tailwind.config.js` to customize the color scheme.

### Modify Animations
Update animation keyframes in `tailwind.config.js`.

### Add Form Fields
1. Add field to state in `KycForm.js`
2. Add validation rule
3. Add input element in JSX

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🐛 Troubleshooting

### API Connection Issues
- Ensure backend server is running
- Check CORS configuration
- Verify API_URL in `api.js`

### Build Errors
- Delete `node_modules` and reinstall
- Clear npm cache: `npm cache clean --force`

### Styling Not Working
- Ensure Tailwind is properly configured
- Check PostCSS configuration
- Restart development server

## 📊 Performance Tips

1. Use production build for deployment
2. Enable gzip compression on server
3. Use CDN for static assets
4. Implement lazy loading for future features

---

**Version**: 1.0.0  
**Last Updated**: November 2025
