# EKYC User Frontend

## 🚀 AI-Powered KYC Submission System

A modern, user-friendly web application for submitting Know Your Customer (KYC) information with real-time AI-powered summary generation.

### ✨ Features

- **Modern UI/UX**: Beautiful gradient design with Tailwind CSS
- **Real-time Validation**: Instant feedback on form inputs
- **AI Integration**: Automatic summary generation using GPT
- **Responsive Design**: Works seamlessly on all devices
- **Smooth Animations**: Enhanced user experience with transitions
- **Form State Management**: Smart form handling with validation

### 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API server running (for full functionality)

### 🛠️ Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd EKYC-User-Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure API endpoint:
   - Open `src/services/api.js`
   - Update the `API_URL` to point to your backend server

4. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

### 📁 Project Structure

```
EKYC-User-Frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── pages/
│   │   └── KycForm.js      # Main KYC form component
│   ├── services/
│   │   └── api.js          # API service layer
│   ├── App.js              # Root component
│   ├── index.js            # Application entry point
│   └── index.css           # Global styles (Tailwind)
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

### 🎨 Technologies Used

- **React** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **PostCSS** - CSS processing

### 🔧 Configuration

#### API Endpoint
Update the API URL in `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

### 📝 Form Fields

The KYC form collects the following information:

- **Full Name*** (Required) - Minimum 2 characters
- **Email Address*** (Required) - Valid email format
- **Address** (Optional) - Residential address
- **National ID** (Optional) - Government-issued ID
- **Occupation** (Optional) - Current occupation

### 🚀 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### 🌐 Deployment

The build folder can be deployed to any static hosting service:
- Vercel
- Netlify
- AWS S3
- GitHub Pages
- Firebase Hosting

### 🔒 Security Features

- Input validation and sanitization
- Email format verification
- Real-time error handling
- Secure API communication

### 🤝 Contributing

This is a demonstration project for supervisory review.

### 📄 License

This project is part of an internship/project demonstration.

### 👤 Author

Developed as part of EKYC system demonstration.

### 📞 Support

For questions or issues, please contact your supervisor or project lead.

---

**Note**: This is the user-facing portion of the EKYC system. The admin dashboard is maintained separately.
