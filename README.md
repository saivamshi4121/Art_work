# Client Art Gallery

A modern art gallery website with a separate admin backend system for managing artworks and artists.

## 🎨 Features

### Frontend (Public Gallery)
- **Home Page**: Featured artworks and gallery introduction
- **Gallery**: Browse and filter artworks by category, artist, and status
- **Artists**: View artist profiles and their works
- **About**: Gallery information and story
- **Contact**: Contact form and location details
- **Responsive Design**: Mobile-friendly interface

### Backend (Admin System)
- **Authentication**: Secure JWT-based admin login
- **Dashboard**: Analytics and statistics overview
- **Artwork Management**: CRUD operations for artworks
- **Artist Management**: CRUD operations for artists
- **File Upload**: Image upload support
- **RESTful API**: Clean API endpoints

## 🏗️ Architecture

```
client-art/
├── src/                    # Frontend React app
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   ├── assets/            # Images and styles
│   └── utils/             # Utility functions
├── backend/               # Backend Node.js API
│   ├── routes/            # API route handlers
│   ├── middleware/        # Authentication & upload middleware
│   ├── uploads/           # File upload directory
│   └── config/            # Configuration files
└── public/                # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
# Copy config.env.example to config.env and update values
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend API will run on `http://localhost:5000`

## 🔐 Admin Access

### Default Credentials
- **Username**: `admin`
- **Password**: `password`

### Admin Routes
- `/admin/login` - Admin login page
- `/admin/dashboard` - Dashboard with statistics
- `/admin/artworks` - Artwork management (coming soon)
- `/admin/artists` - Artist management (coming soon)
- `/admin/settings` - Settings (coming soon)

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout

### Artworks
- `GET /api/artworks` - Get all artworks (public)
- `GET /api/artworks/:id` - Get single artwork (public)
- `POST /api/artworks` - Create artwork (admin only)
- `PUT /api/artworks/:id` - Update artwork (admin only)
- `DELETE /api/artworks/:id` - Delete artwork (admin only)

### Artists
- `GET /api/artists` - Get all artists (public)
- `GET /api/artists/:id` - Get single artist (public)
- `POST /api/artists` - Create artist (admin only)
- `PUT /api/artists/:id` - Update artist (admin only)
- `DELETE /api/artists/:id` - Delete artist (admin only)

### Admin Dashboard
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/activity` - Get recent activity
- `GET /api/admin/monthly-stats` - Get monthly statistics
- `GET /api/admin/quick-stats` - Get quick statistics

## 🛠️ Technologies Used

### Frontend
- **React** - UI library
- **Ant Design** - Component library
- **React Router** - Routing
- **@ant-design/plots** - Charts and visualizations

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **JWT** - Authentication
- **Multer** - File upload handling
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

### Frontend Structure
```
src/
├── components/           # Reusable UI components
│   ├── Header.js        # Navigation header
│   ├── Footer.js        # Site footer
│   ├── AdminLayout.js   # Admin panel layout
│   └── ...
├── pages/               # Page components
│   ├── Home.js          # Home page
│   ├── Gallery.js       # Artwork gallery
│   ├── ArtistList.js    # Artists listing
│   ├── AdminLogin.js    # Admin login
│   ├── AdminDashboard.js # Admin dashboard
│   └── ...
├── assets/              # Static assets
│   ├── styles/          # CSS and theme files
│   └── images/          # Image assets
└── utils/               # Utility functions
```

### Backend Structure
```
backend/
├── routes/              # API route handlers
│   ├── auth.js          # Authentication routes
│   ├── artworks.js      # Artwork routes
│   ├── artists.js       # Artist routes
│   └── admin.js         # Admin routes
├── middleware/          # Custom middleware
│   ├── auth.js          # Authentication middleware
│   └── upload.js        # File upload middleware
├── uploads/             # File upload directory
├── config/              # Configuration files
└── server.js            # Main server file
```

## 🔧 Development

### Running Both Frontend and Backend

1. **Terminal 1** - Start the backend:
```bash
cd backend
npm run dev
```

2. **Terminal 2** - Start the frontend:
```bash
npm start
```

### Environment Variables

Create a `config.env` file in the backend directory:
```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

## 🚀 Deployment

### Frontend Deployment
The React app can be deployed to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

### Backend Deployment
The Node.js API can be deployed to:
- Heroku
- AWS EC2
- DigitalOcean
- Railway

## 🔒 Security Considerations

- Change default admin credentials in production
- Use environment variables for sensitive data
- Implement rate limiting
- Add input validation
- Use HTTPS in production
- Regular security updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team

---

**Note**: This is a development version. For production use, implement proper database integration, security measures, and error handling.
